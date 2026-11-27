-- ============================================================
-- TallySage 存储过程
-- 数据库：Microsoft SQL Server 2019
-- 说明：
--   1. 本文件实现：提交测评、自动算分、判定主要体质、匹配调养方案。
--   2. 计分规则为课程作业简化版：每道题属于一种体质类型，
--      按题目得分汇总，总分最高的体质类型作为主要体质。
--   3. 执行方式：
--      sqlcmd -S localhost -E -d tallysage -i 02_procedures.sql
--      或在 SSMS 中打开本文件后执行。
-- ============================================================

SET ANSI_NULLS ON;
GO
SET QUOTED_IDENTIFIER ON;
GO

-- ============================================================
-- 答题输入表类型
-- 用于一次性把本次测评的所有题目和得分传给存储过程
-- ============================================================
IF TYPE_ID(N'dbo.AnswerInput') IS NULL
BEGIN
    EXEC(N'
        CREATE TYPE dbo.AnswerInput AS TABLE
        (
            QuestionID INT NOT NULL PRIMARY KEY,
            Score INT NOT NULL
        );
    ');
END
GO

-- ============================================================
-- 1. 提交测评
-- 功能：
--   - 创建一条 assessment 记录
--   - 写入本次测评的所有 answer 记录
--   - 计算总分
--   - 按体质类型汇总得分，取最高分作为主要体质
--   - 匹配该体质下启用的调养方案
--   - 返回测评结果和各项体质得分
-- 示例：
--   DECLARE @a dbo.AnswerInput;
--   INSERT INTO @a (QuestionID, Score) VALUES (1, 4), (2, 5), (3, 3);
--   EXEC dbo.usp_SubmitAssessment @UserID = 1, @Answers = @a;
-- ============================================================
CREATE OR ALTER PROCEDURE dbo.usp_SubmitAssessment
    @UserID INT,
    @Answers dbo.AnswerInput READONLY
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    DECLARE @AssessmentID INT;
    DECLARE @PrimaryTypeID INT;
    DECLARE @PlanID INT;
    DECLARE @TotalScore INT;

    -- 基本校验
    IF NOT EXISTS (SELECT 1 FROM dbo.users WHERE UserID = @UserID)
    BEGIN
        THROW 50001, N'用户不存在，无法提交测评。', 1;
    END

    IF NOT EXISTS (SELECT 1 FROM @Answers)
    BEGIN
        THROW 50002, N'答题记录不能为空。', 1;
    END

    IF EXISTS (SELECT 1 FROM @Answers WHERE Score NOT BETWEEN 1 AND 5)
    BEGIN
        THROW 50003, N'题目得分必须在 1 到 5 之间。', 1;
    END

    IF EXISTS (
        SELECT 1
        FROM @Answers AS a
        LEFT JOIN dbo.question AS q
            ON q.QuestionID = a.QuestionID
           AND q.IsActive = 1
        WHERE q.QuestionID IS NULL
    )
    BEGIN
        THROW 50004, N'答题中包含不存在或已停用的题目。', 1;
    END

    BEGIN TRY
        BEGIN TRANSACTION;

        -- 创建测评记录
        INSERT INTO dbo.assessment (UserID)
        VALUES (@UserID);

        SET @AssessmentID = CONVERT(INT, SCOPE_IDENTITY());

        -- 写入答题明细
        INSERT INTO dbo.answer (AssessmentID, QuestionID, Score)
        SELECT @AssessmentID, a.QuestionID, a.Score
        FROM @Answers AS a;

        -- 总分
        SELECT @TotalScore = SUM(Score)
        FROM dbo.answer
        WHERE AssessmentID = @AssessmentID;

        -- 按体质类型汇总，取最高分作为主要体质
        -- 如果最高分相同，按 TypeID 从小到大取第一个，保证结果稳定
        SELECT TOP (1)
            @PrimaryTypeID = q.TypeID
        FROM dbo.answer AS a
        JOIN dbo.question AS q
            ON q.QuestionID = a.QuestionID
        WHERE a.AssessmentID = @AssessmentID
        GROUP BY q.TypeID
        ORDER BY SUM(a.Score) DESC, q.TypeID ASC;

        -- 匹配该体质下启用的调养方案，取最新的一套
        SELECT TOP (1)
            @PlanID = cp.PlanID
        FROM dbo.care_plan AS cp
        WHERE cp.TypeID = @PrimaryTypeID
          AND cp.IsActive = 1
        ORDER BY cp.PlanID DESC;

        -- 回写测评结果
        UPDATE dbo.assessment
        SET PrimaryTypeID = @PrimaryTypeID,
            PlanID = @PlanID,
            TotalScore = @TotalScore
        WHERE AssessmentID = @AssessmentID;

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
        BEGIN
            ROLLBACK TRANSACTION;
        END;
        THROW;
    END CATCH;

    -- 返回测评摘要
    SELECT
        a.AssessmentID,
        a.UserID,
        u.UserName,
        a.PrimaryTypeID,
        ct.TypeName AS PrimaryTypeName,
        a.PlanID,
        cp.PlanName,
        a.TotalScore,
        a.AssessedAt
    FROM dbo.assessment AS a
    JOIN dbo.users AS u
        ON u.UserID = a.UserID
    LEFT JOIN dbo.constitution_type AS ct
        ON ct.TypeID = a.PrimaryTypeID
    LEFT JOIN dbo.care_plan AS cp
        ON cp.PlanID = a.PlanID
    WHERE a.AssessmentID = @AssessmentID;

    -- 返回各体质类型得分
    SELECT
        ct.TypeID,
        ct.TypeName,
        SUM(a.Score) AS TypeScore
    FROM dbo.answer AS a
    JOIN dbo.question AS q
        ON q.QuestionID = a.QuestionID
    JOIN dbo.constitution_type AS ct
        ON ct.TypeID = q.TypeID
    WHERE a.AssessmentID = @AssessmentID
    GROUP BY ct.TypeID, ct.TypeName
    ORDER BY TypeScore DESC, ct.TypeID ASC;
END
GO

-- ============================================================
-- 2. 查询测评结果
-- 功能：根据 AssessmentID 返回测评摘要和各体质得分
-- ============================================================
CREATE OR ALTER PROCEDURE dbo.usp_GetAssessmentResult
    @AssessmentID INT
AS
BEGIN
    SET NOCOUNT ON;

    IF NOT EXISTS (SELECT 1 FROM dbo.assessment WHERE AssessmentID = @AssessmentID)
    BEGIN
        THROW 50005, N'测评记录不存在。', 1;
    END

    SELECT
        a.AssessmentID,
        a.UserID,
        u.UserName,
        a.PrimaryTypeID,
        ct.TypeName AS PrimaryTypeName,
        a.PlanID,
        cp.PlanName,
        a.TotalScore,
        a.AssessedAt
    FROM dbo.assessment AS a
    JOIN dbo.users AS u
        ON u.UserID = a.UserID
    LEFT JOIN dbo.constitution_type AS ct
        ON ct.TypeID = a.PrimaryTypeID
    LEFT JOIN dbo.care_plan AS cp
        ON cp.PlanID = a.PlanID
    WHERE a.AssessmentID = @AssessmentID;

    SELECT
        ct.TypeID,
        ct.TypeName,
        SUM(a.Score) AS TypeScore
    FROM dbo.answer AS a
    JOIN dbo.question AS q
        ON q.QuestionID = a.QuestionID
    JOIN dbo.constitution_type AS ct
        ON ct.TypeID = q.TypeID
    WHERE a.AssessmentID = @AssessmentID
    GROUP BY ct.TypeID, ct.TypeName
    ORDER BY TypeScore DESC, ct.TypeID ASC;
END
GO

-- ============================================================
-- 3. 查询用户历史测评
-- 功能：返回某个用户的全部测评记录，按时间倒序
-- ============================================================
CREATE OR ALTER PROCEDURE dbo.usp_GetUserHistory
    @UserID INT
AS
BEGIN
    SET NOCOUNT ON;

    IF NOT EXISTS (SELECT 1 FROM dbo.users WHERE UserID = @UserID)
    BEGIN
        THROW 50006, N'用户不存在。', 1;
    END

    SELECT
        a.AssessmentID,
        a.AssessedAt,
        a.TotalScore,
        a.PrimaryTypeID,
        ct.TypeName AS PrimaryTypeName,
        a.PlanID,
        cp.PlanName,
        a.Remark
    FROM dbo.assessment AS a
    LEFT JOIN dbo.constitution_type AS ct
        ON ct.TypeID = a.PrimaryTypeID
    LEFT JOIN dbo.care_plan AS cp
        ON cp.PlanID = a.PlanID
    WHERE a.UserID = @UserID
    ORDER BY a.AssessedAt DESC, a.AssessmentID DESC;
END
GO
