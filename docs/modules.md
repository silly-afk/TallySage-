# TallySage 功能模块

## 1. 功能模块图

```mermaid
flowchart TD
    A[TallySage 中医体质自评系统] --> B[用户模块]
    A --> C[问卷作答模块]
    A --> D[体质判定与方案匹配模块]
    A --> E[管理员维护模块]

    B --> B1[用户信息]
    B --> B2[查看历史测评]
    B --> B3[查看测评结果]

    C --> C1[题目展示]
    C --> C2[逐题作答]
    C --> C3[提交答题]

    D --> D1[自动汇总得分]
    D --> D2[判定主要体质]
    D --> D3[匹配调养方案]
    D --> D4[保存测评结果]

    E --> E1[体质类型维护]
    E --> E2[问卷题目维护]
    E --> E3[调养方案维护]
    E --> E4[测评数据查看]
```

## 2. 模块说明

### 2.1 用户模块

负责保存用户基本信息和提供历史测评查询。

| 功能 | 说明 | 相关数据库对象 |
|---|---|---|
| 用户信息 | 保存用户名、性别、出生日期、手机号、角色 | `users` |
| 查看历史测评 | 按时间倒序查看用户的测评记录 | `assessment`、`usp_GetUserHistory` |
| 查看测评结果 | 查看主要体质、总分和匹配方案 | `usp_GetAssessmentResult` |

### 2.2 问卷作答模块

负责展示问卷题目、接收用户答题并提交。

| 功能 | 说明 | 相关数据库对象 |
|---|---|---|
| 题目展示 | 按 `SortNo` 查询启用题目 | `question` |
| 逐题作答 | 每道题记录 1～5 分 | `answer` |
| 提交答题 | 将本次测评的所有答案一次性提交 | `AnswerInput`、`usp_SubmitAssessment` |

### 2.3 体质判定与方案匹配模块

核心业务模块，负责自动算分、体质判定和调养方案匹配。

| 功能 | 说明 | 相关数据库对象 |
|---|---|---|
| 自动汇总得分 | 计算本次测评总分 | `answer` |
| 体质汇总 | 按题目所属 `TypeID` 汇总得分 | `answer`、`question` |
| 判定主要体质 | 取最高分体质，同分时取较小 `TypeID` | `assessment.PrimaryTypeID` |
| 匹配调养方案 | 匹配该体质下启用的最新方案 | `care_plan`、`assessment.PlanID` |
| 保存测评结果 | 回写总分、主要体质和方案 | `assessment` |

### 2.4 管理员维护模块

负责维护体质类型、题目和调养方案。

| 功能 | 说明 | 相关数据库对象 |
|---|---|---|
| 体质类型维护 | 新增、修改、启用/停用体质 | `constitution_type` |
| 问卷题目维护 | 新增、修改、启用/停用题目 | `question` |
| 调养方案维护 | 新增、修改、启用/停用方案 | `care_plan` |
| 测评数据查看 | 查看用户测评和答题明细 | `assessment`、`answer` |

> 当前用户端已通过 Web 交互原型实现；管理员维护仍通过 SSMS 和 SQL 脚本完成，后台管理页面为后续扩展。

## 3. 核心业务流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant P as usp_SubmitAssessment
    participant DB as tallysage 数据库

    U->>P: 提交 UserID + 答题列表
    P->>DB: 校验用户、题目和分值
    P->>DB: 写入 assessment
    P->>DB: 写入 answer
    P->>DB: 汇总各体质得分
    P->>DB: 判定主要体质
    P->>DB: 匹配调养方案
    P->>DB: 更新 assessment 结果
    P-->>U: 返回测评摘要和各体质得分
```

## 4. 模块与数据表对应关系

| 模块 | 主要数据表 | 主要存储过程 |
|---|---|---|
| 用户模块 | `users`、`assessment` | `usp_GetUserHistory` |
| 问卷作答模块 | `question`、`answer` | `usp_SubmitAssessment` |
| 体质判定与方案匹配模块 | `answer`、`question`、`constitution_type`、`care_plan`、`assessment` | `usp_SubmitAssessment`、`usp_GetAssessmentResult` |
| 管理员维护模块 | `constitution_type`、`question`、`care_plan` | 直接 SQL 维护 |

## 5. 当前实现范围

已实现：

- 6 张核心表及完整约束
- 自动算分、体质判定、方案匹配存储过程
- 测评结果查询
- 用户历史测评查询
- 9 种体质、18 道题、9 套方案的演示数据
- 完整测评演示脚本
- Node.js Web 交互原型：逐题作答、快速输入、结果页、调养建议、历史记录

后续可扩展：

- 登录鉴权和权限管理
- Web 管理后台
- 更完整的中医体质量表计分规则
- 视图和触发器
- 图表化展示体质得分
