-- ============================================================
-- TallySage 数据库建表脚本
-- 数据库：Microsoft SQL Server 2019
-- 说明：
--   1. 重复执行会先删除旧表，请勿在已有正式数据的环境中直接执行。
--   2. 表创建顺序按照外键依赖排列。
--   3. 执行方式：
--      sqlcmd -S localhost -E -i 01_schema.sql
--      或在 SSMS 中打开本文件后执行。
-- ============================================================

SET NOCOUNT ON;
GO

IF DB_ID(N'tallysage') IS NULL
BEGIN
    CREATE DATABASE tallysage;
END
GO

USE tallysage;
GO

-- 按外键依赖顺序删除旧表
IF OBJECT_ID(N'dbo.answer', N'U') IS NOT NULL DROP TABLE dbo.answer;
IF OBJECT_ID(N'dbo.assessment', N'U') IS NOT NULL DROP TABLE dbo.assessment;
IF OBJECT_ID(N'dbo.care_plan', N'U') IS NOT NULL DROP TABLE dbo.care_plan;
IF OBJECT_ID(N'dbo.question', N'U') IS NOT NULL DROP TABLE dbo.question;
IF OBJECT_ID(N'dbo.constitution_type', N'U') IS NOT NULL DROP TABLE dbo.constitution_type;
IF OBJECT_ID(N'dbo.users', N'U') IS NOT NULL DROP TABLE dbo.users;
GO

-- ============================================================
-- 1. 用户表
-- ============================================================
CREATE TABLE dbo.users (
    UserID INT IDENTITY(1,1) NOT NULL,
    UserName NVARCHAR(50) NOT NULL,
    PasswordHash NVARCHAR(255) NOT NULL,
    Gender CHAR(1) NOT NULL
        CONSTRAINT DF_users_Gender DEFAULT ('U'),
    BirthDate DATE NULL,
    Phone NVARCHAR(20) NULL,
    [Role] NVARCHAR(10) NOT NULL
        CONSTRAINT DF_users_Role DEFAULT ('USER'),
    CreatedAt DATETIME2(0) NOT NULL
        CONSTRAINT DF_users_CreatedAt DEFAULT (SYSDATETIME()),
    CONSTRAINT PK_users PRIMARY KEY (UserID),
    CONSTRAINT UQ_users_UserName UNIQUE (UserName),
    CONSTRAINT CK_users_Gender CHECK (Gender IN ('M', 'F', 'U')),
    CONSTRAINT CK_users_Role CHECK ([Role] IN ('USER', 'ADMIN'))
);
GO

-- ============================================================
-- 2. 体质类型表
-- ============================================================
CREATE TABLE dbo.constitution_type (
    TypeID INT IDENTITY(1,1) NOT NULL,
    TypeName NVARCHAR(50) NOT NULL,
    Description NVARCHAR(500) NULL,
    Characteristics NVARCHAR(500) NULL,
    IsActive TINYINT NOT NULL
        CONSTRAINT DF_constitution_type_IsActive DEFAULT (1),
    CONSTRAINT PK_constitution_type PRIMARY KEY (TypeID),
    CONSTRAINT UQ_constitution_type_TypeName UNIQUE (TypeName),
    CONSTRAINT CK_constitution_type_IsActive CHECK (IsActive IN (0, 1))
);
GO

-- ============================================================
-- 3. 问卷题目表
-- ============================================================
CREATE TABLE dbo.question (
    QuestionID INT IDENTITY(1,1) NOT NULL,
    TypeID INT NOT NULL,
    QuestionText NVARCHAR(500) NOT NULL,
    SortNo INT NOT NULL
        CONSTRAINT DF_question_SortNo DEFAULT (0),
    IsActive TINYINT NOT NULL
        CONSTRAINT DF_question_IsActive DEFAULT (1),
    CONSTRAINT PK_question PRIMARY KEY (QuestionID),
    CONSTRAINT FK_question_constitution_type FOREIGN KEY (TypeID)
        REFERENCES dbo.constitution_type (TypeID),
    CONSTRAINT CK_question_IsActive CHECK (IsActive IN (0, 1))
);
GO

-- ============================================================
-- 4. 调养方案表
-- ============================================================
CREATE TABLE dbo.care_plan (
    PlanID INT IDENTITY(1,1) NOT NULL,
    TypeID INT NOT NULL,
    PlanName NVARCHAR(100) NOT NULL,
    DietAdvice NVARCHAR(1000) NULL,
    ExerciseAdvice NVARCHAR(1000) NULL,
    SleepAdvice NVARCHAR(1000) NULL,
    EmotionAdvice NVARCHAR(1000) NULL,
    Precautions NVARCHAR(1000) NULL,
    IsActive TINYINT NOT NULL
        CONSTRAINT DF_care_plan_IsActive DEFAULT (1),
    CONSTRAINT PK_care_plan PRIMARY KEY (PlanID),
    CONSTRAINT FK_care_plan_constitution_type FOREIGN KEY (TypeID)
        REFERENCES dbo.constitution_type (TypeID),
    CONSTRAINT CK_care_plan_IsActive CHECK (IsActive IN (0, 1))
);
GO

-- ============================================================
-- 5. 测评记录表
-- ============================================================
CREATE TABLE dbo.assessment (
    AssessmentID INT IDENTITY(1,1) NOT NULL,
    UserID INT NOT NULL,
    PrimaryTypeID INT NULL,
    PlanID INT NULL,
    AssessedAt DATETIME2(0) NOT NULL
        CONSTRAINT DF_assessment_AssessedAt DEFAULT (SYSDATETIME()),
    TotalScore INT NULL,
    Remark NVARCHAR(500) NULL,
    CONSTRAINT PK_assessment PRIMARY KEY (AssessmentID),
    CONSTRAINT FK_assessment_users FOREIGN KEY (UserID)
        REFERENCES dbo.users (UserID),
    CONSTRAINT FK_assessment_constitution_type FOREIGN KEY (PrimaryTypeID)
        REFERENCES dbo.constitution_type (TypeID),
    CONSTRAINT FK_assessment_care_plan FOREIGN KEY (PlanID)
        REFERENCES dbo.care_plan (PlanID)
);
GO

-- ============================================================
-- 6. 答题记录表
-- ============================================================
CREATE TABLE dbo.answer (
    AnswerID INT IDENTITY(1,1) NOT NULL,
    AssessmentID INT NOT NULL,
    QuestionID INT NOT NULL,
    Score INT NOT NULL,
    CONSTRAINT PK_answer PRIMARY KEY (AnswerID),
    CONSTRAINT UQ_answer_Assessment_Question UNIQUE (AssessmentID, QuestionID),
    CONSTRAINT FK_answer_assessment FOREIGN KEY (AssessmentID)
        REFERENCES dbo.assessment (AssessmentID)
        ON DELETE CASCADE,
    CONSTRAINT FK_answer_question FOREIGN KEY (QuestionID)
        REFERENCES dbo.question (QuestionID),
    CONSTRAINT CK_answer_Score CHECK (Score BETWEEN 1 AND 5)
);
GO

-- ============================================================
-- 索引
-- ============================================================
CREATE INDEX IX_question_TypeID ON dbo.question (TypeID);
CREATE INDEX IX_question_SortNo ON dbo.question (SortNo);
CREATE INDEX IX_care_plan_TypeID ON dbo.care_plan (TypeID);
CREATE INDEX IX_assessment_UserID ON dbo.assessment (UserID);
CREATE INDEX IX_assessment_AssessedAt ON dbo.assessment (AssessedAt);
CREATE INDEX IX_assessment_PrimaryTypeID ON dbo.assessment (PrimaryTypeID);
CREATE INDEX IX_assessment_PlanID ON dbo.assessment (PlanID);
CREATE INDEX IX_answer_QuestionID ON dbo.answer (QuestionID);
GO
