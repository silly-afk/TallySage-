-- ============================================================
-- TallySage 演示流程
-- 前提：已经执行 01_schema.sql、02_procedures.sql、03_seed.sql
-- 功能：模拟 demo 用户完成一次“气虚质”倾向的测评，
--       自动算分、判定体质、匹配调养方案，并查询历史。
-- ============================================================

SET NOCOUNT ON;
USE tallysage;
GO

DECLARE @UserID INT;
DECLARE @PrimaryTypeID INT;
DECLARE @answers dbo.AnswerInput;

SELECT @UserID = UserID
FROM dbo.users
WHERE UserName = N'demo';

IF @UserID IS NULL
BEGIN
    THROW 50010, N'未找到 demo 用户，请先执行 03_seed.sql。', 1;
END

SELECT @PrimaryTypeID = TypeID
FROM dbo.constitution_type
WHERE TypeName = N'气虚质';

-- 演示规则：
-- 气虚质题目给 5 分，其余体质题目给 2 分，
-- 因此预期主要体质为“气虚质”。
INSERT INTO @answers (QuestionID, Score)
SELECT
    QuestionID,
    CASE WHEN TypeID = @PrimaryTypeID THEN 5 ELSE 2 END
FROM dbo.question
WHERE IsActive = 1;

-- 提交测评：自动算分、判定体质、匹配调养方案
EXEC dbo.usp_SubmitAssessment
    @UserID = @UserID,
    @Answers = @answers;

-- 查询该用户历史测评
EXEC dbo.usp_GetUserHistory
    @UserID = @UserID;
GO

-- ============================================================
-- 查看所有表
-- 运行到这里，SSMS 会依次显示 6 张表的数据
-- ============================================================

-- 1. 数据库中的表名
SELECT name AS 表名
FROM sys.tables
ORDER BY name;
GO

-- 2. 用户表
SELECT * FROM dbo.users;
GO

-- 3. 体质类型表
SELECT * FROM dbo.constitution_type;
GO

-- 4. 问卷题目表
SELECT * FROM dbo.question;
GO

-- 5. 调养方案表
SELECT * FROM dbo.care_plan;
GO

-- 6. 测评记录表
SELECT * FROM dbo.assessment;
GO

-- 7. 答题记录表
SELECT * FROM dbo.answer;
GO
