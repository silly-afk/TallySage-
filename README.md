# TallySage

TallySage 是一个中医体质自评与调养随访数据库课程项目。用户通过填写体质自评问卷，由系统自动汇总得分、判定主要体质、匹配调养方案，并保存每次测评记录，支持查看历史测评和多次随访。

> 本项目仅用于中医体质自评、健康调养科普与随访管理，不做疾病诊断，不开具药物处方。

## 功能概览

- 用户信息管理
- 体质自评问卷
- 自动汇总得分
- 主要体质判定
- 调养方案匹配
- 测评结果保存
- 用户历史测评查询
- 管理员维护体质类型、题目和调养方案

## 技术栈

| 项目 | 内容 |
|---|---|
| 数据库 | Microsoft SQL Server 2019 Developer Edition |
| 管理工具 | SQL Server Management Studio 20 |
| 脚本语言 | T-SQL |
| Web 原型 | Node.js + Express + mssql（Windows 身份验证） |
| 数据库名 | `tallysage` |
| 默认实例 | `MSSQLSERVER` |

## 仓库结构

```text
TallySage/
├── README.md
├── docs/
│   ├── er-model.md          # E-R 图、关系模型、约束说明
│   ├── requirements.md      # 需求分析
│   ├── modules.md           # 功能模块图与模块说明
│   ├── report.md            # 实验报告
│   └── screenshots/         # Web 原型截图
│       ├── web-home.png
│       ├── web-quiz.png
│       └── web-result.png
├── sql/
│   ├── 01_schema.sql        # 建库、建表、约束和索引
│   ├── 02_procedures.sql    # 存储过程
│   ├── 03_seed.sql          # 演示数据
│   └── 04_demo.sql          # 完整演示流程
├── web/
│   ├── server.js            # Express 后端，调用 SQL Server 存储过程
│   ├── package.json
│   ├── .env.example
│   └── public/
│       ├── index.html       # 交互页面
│       ├── styles.css       # 页面样式
│       └── app.js           # 前端逻辑
└── web-offline/
    ├── index.html           # 可直接双击打开的离线展示页
    ├── styles.css           # 页面样式
    └── app.js               # 内嵌演示数据，浏览器本地计算
```

## 数据库设计

系统包含 6 张核心表：

| 表名 | 说明 |
|---|---|
| `users` | 用户表，包含普通用户和管理员 |
| `constitution_type` | 体质类型表，9 种体质 |
| `question` | 问卷题目表，每题对应一种体质类型 |
| `care_plan` | 调养方案表，每种体质可有多套方案 |
| `assessment` | 测评记录表，一次测评/一次随访 |
| `answer` | 答题记录表，一次测评的逐题得分 |

详细设计见 [docs/er-model.md](docs/er-model.md)。

## 核心存储过程

| 存储过程 | 作用 |
|---|---|
| `dbo.usp_SubmitAssessment` | 提交测评，自动算分、判定体质、匹配方案 |
| `dbo.usp_GetAssessmentResult` | 查询某次测评结果和各体质得分 |
| `dbo.usp_GetUserHistory` | 查询用户历史测评 |

核心计分规则：

```text
每题属于一种体质类型
→ 按 TypeID 汇总得分
→ 总分最高的体质作为主要体质
→ 同分时取 TypeID 较小者
→ 匹配该体质下启用的最新调养方案
```

## 执行顺序

在 SQL Server 2019 中按顺序执行：

```powershell
sqlcmd -S localhost -E -i sql/01_schema.sql
sqlcmd -S localhost -E -d tallysage -i sql/02_procedures.sql
sqlcmd -S localhost -E -d tallysage -i sql/03_seed.sql
sqlcmd -S localhost -E -d tallysage -i sql/04_demo.sql
```

也可以在 SSMS 中依次打开这些文件并执行。

> `03_seed.sql` 会清空业务数据并重新写入演示数据，请勿在有正式数据的环境直接执行。

## 演示

执行 `04_demo.sql` 后，会模拟 `demo` 用户完成一次气虚质倾向的测评。

查看测评结果：

```sql
USE tallysage;
GO

EXEC dbo.usp_GetAssessmentResult @AssessmentID = 1;
GO
```

查看用户历史：

```sql
EXEC dbo.usp_GetUserHistory @UserID = 1;
GO
```

预期结果：

```text
用户：demo
主要体质：气虚质
匹配方案：气虚质益气调养
总分：42
气虚质得分：10
其他体质得分：各 4
```

重复执行 `04_demo.sql` 可以新增一条测评记录，用于演示多次随访。

脚本最后还会依次查询并显示数据库中的全部表：

```text
users
constitution_type
question
care_plan
assessment
answer
```

所以运行一次 `04_demo.sql`，既能看到测评结果，也能直接看到 6 张表的真实数据。

## Web 交互原型

`web/` 目录提供了一个可以直接点选操作的 Web 演示，后端直接调用 SQL Server 存储过程，不再只是静态 SQL 截图。

包含：

- 首页与项目说明
- 18 道题逐题作答
- 快速输入：输入 18 个 1–5 的分数，一次提交直接出结果
- 提交后展示主要体质、总分、各体质得分和调养建议
- 历史测评列表与详情查看
- 与 SQL Server 真实连接，不是前端假数据

![TallySage Web 首页](docs/screenshots/web-home.png)

![TallySage 问卷页](docs/screenshots/web-quiz.png)

![TallySage 测评结果页](docs/screenshots/web-result.png)

启动方式：

```powershell
cd web
npm install
npm start
```

然后打开：

```text
http://localhost:3000
```

说明：

- 使用 Windows 身份验证连接本机 SQL Server，不需要在代码或 `.env` 中写入 `sa` 密码。
- 需要先执行 `sql/01_schema.sql` 到 `sql/04_demo.sql`。
- 需要本机已安装 ODBC Driver 17 for SQL Server（SQL Server 安装时通常已安装）。
- 如果实例不是 `localhost`，可以复制 `web/.env.example` 为 `web/.env`，修改 `DB_SERVER` / `DB_NAME`。
- 当前 Web 原型使用演示用户 `demo`，尚未实现真实登录和权限管理。

## 离线展示网页

`web-offline/` 目录是一个可以直接双击打开的离线展示页，不需要 Node.js，也不需要连接 SQL Server。

打开方式：

```text
双击 web-offline/index.html
```

包含：

- 首页与项目说明
- 18 道题逐题作答
- 快速输入：输入 18 个分数一次提交
- 自动算分、体质判定、调养方案匹配
- 历史记录保存在浏览器 `localStorage`

说明：

- 离线页把演示数据内嵌在 `app.js` 中，使用浏览器本地计算；
- 它适合直接演示、换设备展示或发给别人看；
- 如果需要真实写入 SQL Server，请使用 `web/` 完整版。

## 文档

- [需求分析](docs/requirements.md)
- [E-R 图与关系模型](docs/er-model.md)
- [功能模块](docs/modules.md)
- [实验报告](docs/report.md)

## 当前状态

已完成：

- SQL Server 2019 数据库和 SSMS 环境
- 6 张表、主外键、唯一约束、CHECK 约束和索引
- 自动算分、体质判定、方案匹配存储过程
- 9 种体质、18 道题、9 套方案的演示数据
- 完整测评和历史查询演示
- Node.js Web 交互原型：逐题作答、结果、调养方案、历史记录
- 可直接双击打开的离线展示网页 `web-offline/index.html`
- 需求分析、功能模块、E-R、实验报告文档

后续可扩展：

- 登录鉴权和权限管理
- Web 管理后台
- 更完整的中医体质量表计分规则
- 视图和触发器
- 体质得分图表展示

## 说明

- 当前已实现 Web 交互原型，使用演示用户 `demo`，尚未实现真实登录鉴权。
- `web/` 完整版通过 Windows 身份验证连接本地 SQL Server，不在代码中保存数据库密码。
- `web-offline/` 离线展示页使用浏览器本地数据，不连接数据库，适合直接演示。
- 演示数据仅用于课程展示，不构成医疗建议。
