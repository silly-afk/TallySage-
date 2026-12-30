# TallySage

TallySage 是一个以 **SQL Server 数据库为核心** 的课程项目：中医体质自评与调养随访。

项目的核心工作包括：

- 需求分析与业务流程
- E-R 图与关系模型
- 6 张核心表、主外键、UNIQUE、CHECK 约束和索引
- 存储过程、表值参数、事务和异常处理
- 自动算分、体质判定、调养方案匹配
- 测试数据和可复现的 SQL 演示

> 本项目仅用于中医体质自评、健康调养科普与随访管理，不做疾病诊断，不开具药物处方。

## 项目定位

```text
SQL Server 数据库 + T-SQL 存储过程：项目核心
SSMS / sqlcmd 演示：数据库验证方式
Web 页面：辅助展示层，不是课程核心
```

答辩时应先讲数据库设计、约束、存储过程和测试结果，最后再用 Web 页面辅助展示。

## 汇报主线

```text
1. 需求分析与业务流程
2. E-R 图和关系模型
3. 6 张表及主外键、UNIQUE、CHECK 约束
4. 3 个存储过程与事务
5. 自动算分、体质判定、调养方案匹配
6. 测试数据与运行结果
7. SSMS 中验证 assessment / answer 落库
8. 最后展示 Web 界面（可选）
```

## 技术栈

| 项目 | 内容 |
|---|---|
| 数据库 | Microsoft SQL Server 2019 Developer Edition |
| 管理工具 | SQL Server Management Studio 20 |
| 脚本语言 | T-SQL |
| 数据库名 | `tallysage` |
| 默认实例 | `MSSQLSERVER` |
| 展示层（非核心） | Node.js + Express + 离线 HTML 展示页 |

## 仓库结构

```text
TallySage/
├── README.md
├── docs/
│   ├── er-model.md          # E-R 图、关系模型、约束说明
│   ├── requirements.md      # 需求分析
│   ├── modules.md           # 功能模块图与模块说明
│   ├── report.md            # 实验报告
│   └── screenshots/         # Web 展示层截图
├── sql/
│   ├── 01_schema.sql        # 核心：建库、建表、约束和索引
│   ├── 02_procedures.sql    # 核心：存储过程
│   ├── 03_seed.sql          # 核心：演示数据
│   └── 04_demo.sql          # 核心：完整演示流程
├── web/                     # 展示层：本机完整版 Web
└── web-offline/             # 展示层：离线网页，不连接数据库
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

主要约束：

- 主键：6 张表均使用自增主键
- 外键：保证测评、答题、题目、体质和方案之间的引用完整性
- 唯一约束：用户名唯一、体质名称唯一、同一次测评同一道题只能作答一次
- CHECK 约束：性别、角色、启用状态和题目得分范围
- 索引：用户、时间、体质类型等常用查询字段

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

核心 SQL 特性：

- 表值参数 `dbo.AnswerInput` 一次传入整套答案
- 事务保证 `assessment` 主记录和 `answer` 明细一致
- `TRY...CATCH` + `THROW` 统一处理错误
- 同分处理规则明确，结果稳定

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

## SQL 演示与验证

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

脚本最后还会依次查询并显示数据库中的全部表：

```text
users
constitution_type
question
care_plan
assessment
answer
```

测试数据规模：

```text
users               2
constitution_type   9
question            18
care_plan           9
assessment          每次测评 1 条
answer              每次测评 18 条
```

## 文档

- [需求分析](docs/requirements.md)
- [E-R 图与关系模型](docs/er-model.md)
- [功能模块](docs/modules.md)
- [实验报告](docs/report.md)

## 附：Web 展示层（非核心）

Web 页面只用于让老师和同学更直观地看到项目在做什么，**不替代数据库设计和 SQL 演示**。

### 1. 本机完整版

`web/` 通过 Express API 调用 SQL Server 存储过程，可以现场验证数据库交互：

```text
http://localhost:3000
```

启动方式：

```powershell
cd web
npm install
npm start
```

提交测评后，数据库会新增：

```text
assessment 1 条
answer     18 条
```

### 2. 公开在线展示版

公开网址：

```text
https://37swdcs9h2ghcmluph5.traesite.cn
```

该版本是**纯前端离线展示版**：

- 数据保存在浏览器 `localStorage`
- 不调用 SQL Server
- 不写入 `assessment` / `answer`
- 仅用于界面展示和快速体验

### 3. 界面截图

![TallySage Web 首页](docs/screenshots/web-home.png)

![TallySage 问卷页](docs/screenshots/web-quiz.png)

![TallySage 测评结果页](docs/screenshots/web-result.png)

## 当前状态

SQL 核心已完成：

- SQL Server 2019 数据库和 SSMS 环境
- 6 张表、主外键、唯一约束、CHECK 约束和索引
- 自动算分、体质判定、方案匹配存储过程
- 事务、表值参数和异常处理
- 9 种体质、18 道题、9 套方案的演示数据
- 完整测评、历史查询和全表查询演示
- 需求分析、功能模块、E-R、实验报告文档

展示层（附加）：

- 本机完整版 Web：可调用存储过程并写入数据库
- 离线展示网页：可双击打开，也可通过公开网址访问

后续可扩展：

- 更完整的中医体质量表计分规则
- 视图和触发器
- 登录鉴权和权限管理
- Web 管理后台（可选）

## 说明

- 课程核心是 SQL Server 数据库设计、约束、存储过程和测试。
- 本机 `web/` 完整版通过 Windows 身份验证连接本地 SQL Server，不在代码中保存数据库密码。
- 公开在线展示版只使用浏览器本地数据，不连接数据库。
- 演示数据仅用于课程展示，不构成医疗建议。
