# TallySage E-R 与关系模型

## 1. 设计范围

TallySage 是一个中医体质自评与调养随访系统，核心流程为：

```text
用户注册/登录
    → 填写体质自评问卷
    → 系统按题目所属体质类型汇总得分
    → 判定主要体质类型
    → 匹配调养方案
    → 保存本次测评记录
    → 用户可查看历史测评与随访记录
```

系统定位为中医体质自评、健康调养科普与随访管理，不做疾病诊断，也不开具药物处方。

本设计包含 6 个实体：

| 实体 | 表名 | 说明 |
|---|---|---|
| 用户 | `users` | 普通测评用户和管理员 |
| 体质类型 | `constitution_type` | 平和质、气虚质等体质分类 |
| 问卷题目 | `question` | 自评问卷中的题目 |
| 调养方案 | `care_plan` | 不同体质对应的调养建议 |
| 测评记录 | `assessment` | 一次测评的结果，也是一次随访记录 |
| 答题记录 | `answer` | 一次测评中每道题的作答明细 |

其中：

- `assessment` 是“一次测评/一次随访”的主记录；
- `answer` 是这次测评的答题明细；
- 同一个用户可以有多次 `assessment`，因此天然支持多次随访。

---

## 2. E-R 图文字描述

### 2.1 实体及属性

#### （1）用户 `users`

| 属性 | 说明 |
|---|---|
| UserID | 用户编号，主键 |
| UserName | 用户名，唯一 |
| PasswordHash | 密码哈希 |
| Gender | 性别 |
| BirthDate | 出生日期 |
| Phone | 手机号 |
| Role | 角色：USER / ADMIN |
| CreatedAt | 注册时间 |

管理员不单独建实体，通过 `Role` 字段区分普通用户和管理员。

#### （2）体质类型 `constitution_type`

| 属性 | 说明 |
|---|---|
| TypeID | 体质类型编号，主键 |
| TypeName | 体质名称，唯一 |
| Description | 体质说明 |
| Characteristics | 主要特征 |
| IsActive | 是否启用 |

#### （3）问卷题目 `question`

| 属性 | 说明 |
|---|---|
| QuestionID | 题目编号，主键 |
| TypeID | 所属体质类型，外键 |
| QuestionText | 题目内容 |
| SortNo | 题目顺序 |
| IsActive | 是否启用 |

当前设计假设：一道题只对应一种体质类型，便于按体质类型汇总得分。

#### （4）调养方案 `care_plan`

| 属性 | 说明 |
|---|---|
| PlanID | 方案编号，主键 |
| TypeID | 对应体质类型，外键 |
| PlanName | 方案名称 |
| DietAdvice | 饮食建议 |
| ExerciseAdvice | 运动建议 |
| SleepAdvice | 作息建议 |
| EmotionAdvice | 情志调养建议 |
| Precautions | 注意事项 |
| IsActive | 是否启用 |

一种体质可以有多套调养方案，因此体质类型与调养方案是 1:N 关系。

#### （5）测评记录 `assessment`

| 属性 | 说明 |
|---|---|
| AssessmentID | 测评编号，主键 |
| UserID | 测评用户，外键 |
| PrimaryTypeID | 判定出的主要体质类型，外键，可为空 |
| PlanID | 匹配的调养方案，外键，可为空 |
| AssessedAt | 测评时间，也是随访时间 |
| TotalScore | 总分 |
| Remark | 备注 |

一条 `assessment` 记录代表一次完整测评或一次随访。

#### （6）答题记录 `answer`

| 属性 | 说明 |
|---|---|
| AnswerID | 答题记录编号，主键 |
| AssessmentID | 所属测评，外键 |
| QuestionID | 对应题目，外键 |
| Score | 该题得分，如 1～5 分 |

`answer` 是 `assessment` 和 `question` 之间的关联实体，用来消除多对多关系。

### 2.2 实体之间的联系

| 联系 | 基数 | 说明 |
|---|---|---|
| 用户 — 测评记录 | 1:N | 一个用户可进行多次测评/随访 |
| 测评记录 — 答题记录 | 1:N | 一次测评包含多条答题记录 |
| 问卷题目 — 答题记录 | 1:N | 一道题可出现在多次测评的答题记录中 |
| 体质类型 — 问卷题目 | 1:N | 一种体质类型对应多道题目 |
| 体质类型 — 调养方案 | 1:N | 一种体质类型可有多套调养方案 |
| 体质类型 — 测评记录 | 1:N | 一种体质类型可作为多次测评的主要结果 |
| 调养方案 — 测评记录 | 1:N | 一套方案可被多次测评匹配 |

### 2.3 Chen 记号画图说明

如果使用 Chen 记号绘制 E-R 图：

- 矩形：6 个实体；
- 椭圆：实体属性，主键属性加下划线；
- 菱形：上述 7 个联系；
- 连线两端标注 `1` 和 `N`。

实体矩形：

```text
用户、体质类型、问卷题目、调养方案、测评记录、答题记录
```

联系菱形：

```text
进行、包含、作答、归属、拥有、判定、匹配
```

### 2.4 Mermaid E-R 图

```mermaid
erDiagram
    USERS {
        INT UserID PK
        VARCHAR UserName
        VARCHAR PasswordHash
        CHAR Gender
        DATE BirthDate
        VARCHAR Phone
        VARCHAR Role
        DATETIME CreatedAt
    }

    CONSTITUTION_TYPE {
        INT TypeID PK
        VARCHAR TypeName
        VARCHAR Description
        VARCHAR Characteristics
        TINYINT IsActive
    }

    QUESTION {
        INT QuestionID PK
        INT TypeID FK
        VARCHAR QuestionText
        INT SortNo
        TINYINT IsActive
    }

    CARE_PLAN {
        INT PlanID PK
        INT TypeID FK
        VARCHAR PlanName
        VARCHAR DietAdvice
        VARCHAR ExerciseAdvice
        VARCHAR SleepAdvice
        VARCHAR EmotionAdvice
        VARCHAR Precautions
        TINYINT IsActive
    }

    ASSESSMENT {
        INT AssessmentID PK
        INT UserID FK
        INT PrimaryTypeID FK
        INT PlanID FK
        DATETIME AssessedAt
        INT TotalScore
        VARCHAR Remark
    }

    ANSWER {
        INT AnswerID PK
        INT AssessmentID FK
        INT QuestionID FK
        INT Score
    }

    USERS ||--o{ ASSESSMENT : "进行"
    ASSESSMENT ||--o{ ANSWER : "包含"
    QUESTION ||--o{ ANSWER : "被作答"
    CONSTITUTION_TYPE ||--o{ QUESTION : "归属"
    CONSTITUTION_TYPE ||--o{ CARE_PLAN : "拥有"
    CONSTITUTION_TYPE ||--o{ ASSESSMENT : "判定为"
    CARE_PLAN ||--o{ ASSESSMENT : "匹配"
```

> 图中按“测评完成后”的状态绘制，因此一次测评对应一个主要体质和一个调养方案。实际建表时，`PrimaryTypeID` 和 `PlanID` 在测评完成前可以为空。

---

## 3. 关系模型

### 3.1 关系模式

```text
users(
    UserID,
    UserName,
    PasswordHash,
    Gender,
    BirthDate,
    Phone,
    Role,
    CreatedAt
)
主键：UserID
唯一：UserName
```

```text
constitution_type(
    TypeID,
    TypeName,
    Description,
    Characteristics,
    IsActive
)
主键：TypeID
唯一：TypeName
```

```text
question(
    QuestionID,
    TypeID,
    QuestionText,
    SortNo,
    IsActive
)
主键：QuestionID
外键：TypeID → constitution_type(TypeID)
```

```text
care_plan(
    PlanID,
    TypeID,
    PlanName,
    DietAdvice,
    ExerciseAdvice,
    SleepAdvice,
    EmotionAdvice,
    Precautions,
    IsActive
)
主键：PlanID
外键：TypeID → constitution_type(TypeID)
```

```text
assessment(
    AssessmentID,
    UserID,
    PrimaryTypeID,
    PlanID,
    AssessedAt,
    TotalScore,
    Remark
)
主键：AssessmentID
外键：UserID → users(UserID)
外键：PrimaryTypeID → constitution_type(TypeID)
外键：PlanID → care_plan(PlanID)
```

```text
answer(
    AnswerID,
    AssessmentID,
    QuestionID,
    Score
)
主键：AnswerID
外键：AssessmentID → assessment(AssessmentID)
外键：QuestionID → question(QuestionID)
唯一约束：(AssessmentID, QuestionID)
```

### 3.2 主要完整性约束

```text
users.Gender        CHECK (Gender IN ('M', 'F', 'U'))
users.Role          CHECK (Role IN ('USER', 'ADMIN'))
question.IsActive   CHECK (IsActive IN (0, 1))
care_plan.IsActive  CHECK (IsActive IN (0, 1))
answer.Score        CHECK (Score BETWEEN 1 AND 5)
answer              UNIQUE (AssessmentID, QuestionID)
```

推荐的外键删除策略：

```text
answer.AssessmentID
    ON DELETE CASCADE
```

即删除一次测评时，同时删除它的答题明细。

其他外键建议使用默认的 `RESTRICT` 或 `NO ACTION`，避免误删题目、体质类型和调养方案。

### 3.3 关系模型简写

```text
users(UserID, UserName, PasswordHash, Gender, BirthDate, Phone, Role, CreatedAt)
PK: UserID; UK: UserName

constitution_type(TypeID, TypeName, Description, Characteristics, IsActive)
PK: TypeID; UK: TypeName

question(QuestionID, TypeID, QuestionText, SortNo, IsActive)
PK: QuestionID; FK: TypeID → constitution_type(TypeID)

care_plan(PlanID, TypeID, PlanName, DietAdvice, ExerciseAdvice,
          SleepAdvice, EmotionAdvice, Precautions, IsActive)
PK: PlanID; FK: TypeID → constitution_type(TypeID)

assessment(AssessmentID, UserID, PrimaryTypeID, PlanID,
           AssessedAt, TotalScore, Remark)
PK: AssessmentID
FK: UserID → users(UserID)
FK: PrimaryTypeID → constitution_type(TypeID)
FK: PlanID → care_plan(PlanID)

answer(AnswerID, AssessmentID, QuestionID, Score)
PK: AnswerID
FK: AssessmentID → assessment(AssessmentID)
FK: QuestionID → question(QuestionID)
UK: (AssessmentID, QuestionID)
```

---

## 4. 设计说明

### 4.1 为什么用 `assessment` 和 `answer` 两张表

如果只建一张“答题记录”表，很难区分哪些答题属于同一次测评。现在：

- `assessment` 保存一次测评的结果，一次测评一行；
- `answer` 保存这次测评中每道题的得分，一次测评多行；
- 通过 `AssessmentID` 关联。

这样可以自然支持同一用户多次测评、多次随访。

### 4.2 答题记录是多对多关系的拆分

一次测评可以答多道题，一道题也可以出现在多次测评中，本质是多对多关系。`answer` 作为中间实体，把它拆成两个 1:N：

```text
assessment 1 —— N answer N —— 1 question
```

### 4.3 体质得分可以实时汇总

按题目所属体质类型汇总即可：

```sql
SELECT q.TypeID, SUM(a.Score) AS TypeScore
FROM answer AS a
JOIN question AS q ON a.QuestionID = q.QuestionID
WHERE a.AssessmentID = ?
GROUP BY q.TypeID;
```

这样不需要额外增加“体质得分表”，6 张表就能完成自动判定。

### 4.4 测评结果是历史快照

`assessment` 中保存：

- `PrimaryTypeID`：本次判定出的主要体质；
- `PlanID`：本次匹配到的调养方案；
- `AssessedAt`：测评时间；
- `TotalScore`：总分。

这样即使以后调养方案内容修改，历史测评仍然能知道当时匹配的是哪套方案。

### 4.5 范式说明

以上关系模式基本满足 3NF：

- 每个表的非主属性都依赖于主键；
- `answer` 通过 `(AssessmentID, QuestionID)` 唯一约束防止同一道题重复作答；
- `assessment` 中的 `PrimaryTypeID` 和 `PlanID` 是结果快照，不存储冗余的体质名称、方案内容。

---

## 5. 需要确认的设计假设

当前设计假设：**一道题只属于一种体质类型**，所以 `question` 表中直接放 `TypeID`。

如果问卷中存在“一道题同时影响多种体质”的情况，需要改为：

```text
question_type(
    QuestionID,
    TypeID,
    Weight
)
```

即增加一张“题目—体质类型”的关联表，支持多对多，并可以给不同体质设置不同权重。这样会变成 7 张表，但更灵活。

如果只是一套简单的 9 种体质自评问卷，当前 6 张表的结构已经够用。
