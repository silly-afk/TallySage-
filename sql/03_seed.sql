-- ============================================================
-- TallySage 演示数据
-- 数据库：Microsoft SQL Server 2019
-- 警告：本脚本会清空业务数据并重新写入演示数据。
-- 仅用于课程作业演示，不要在有正式数据的环境执行。
-- ============================================================

SET NOCOUNT ON;
SET XACT_ABORT ON;

USE tallysage;
GO

BEGIN TRANSACTION;

-- 按外键依赖顺序清空数据
DELETE FROM dbo.answer;
DELETE FROM dbo.assessment;
DELETE FROM dbo.care_plan;
DELETE FROM dbo.question;
DELETE FROM dbo.constitution_type;
DELETE FROM dbo.users;

DBCC CHECKIDENT ('dbo.answer', RESEED, 1);
DBCC CHECKIDENT ('dbo.assessment', RESEED, 1);
DBCC CHECKIDENT ('dbo.care_plan', RESEED, 1);
DBCC CHECKIDENT ('dbo.question', RESEED, 1);
DBCC CHECKIDENT ('dbo.constitution_type', RESEED, 1);
DBCC CHECKIDENT ('dbo.users', RESEED, 1);

-- 演示用户
INSERT INTO dbo.users (UserName, PasswordHash, Gender, BirthDate, Phone, [Role])
VALUES
    (N'demo',  N'demo_hash',  'U', '2000-01-01', '13800000000', 'USER'),
    (N'admin', N'admin_hash', 'U', NULL,         NULL,          'ADMIN');

-- 9 种体质类型
INSERT INTO dbo.constitution_type (TypeName, Description, Characteristics)
VALUES
    (N'平和质', N'阴阳气血调和，体态适中，面色红润。', N'精力充沛，睡眠良好，适应能力较强。'),
    (N'气虚质', N'元气不足，容易疲乏、气短。',         N'容易疲劳，说话声音低，容易出汗。'),
    (N'阳虚质', N'阳气不足，畏寒怕冷。',               N'手脚发凉，喜欢热饮，精神不振。'),
    (N'阴虚质', N'阴液亏少，容易口干咽燥。',           N'手足心热，口燥咽干，容易失眠。'),
    (N'痰湿质', N'痰湿凝聚，形体偏胖。',               N'腹部肥满，容易困倦，口黏腻。'),
    (N'湿热质', N'湿热内蕴，容易面垢油光。',           N'面部油腻，容易口苦，易生痤疮。'),
    (N'血瘀质', N'血行不畅，肤色偏暗。',               N'皮肤容易出现瘀斑，面色晦暗。'),
    (N'气郁质', N'气机郁滞，情绪偏抑郁。',             N'情绪低落，容易叹气，胸胁胀满。'),
    (N'特禀质', N'先天禀赋特殊，容易过敏。',           N'容易过敏、打喷嚏，适应能力较差。');

-- 调养方案
DECLARE @plans TABLE
(
    TypeName NVARCHAR(50) NOT NULL,
    PlanName NVARCHAR(100) NOT NULL,
    DietAdvice NVARCHAR(1000) NULL,
    ExerciseAdvice NVARCHAR(1000) NULL,
    SleepAdvice NVARCHAR(1000) NULL,
    EmotionAdvice NVARCHAR(1000) NULL,
    Precautions NVARCHAR(1000) NULL
);

INSERT INTO @plans
    (TypeName, PlanName, DietAdvice, ExerciseAdvice, SleepAdvice, EmotionAdvice, Precautions)
VALUES
    (N'平和质', N'平和质日常调养', N'饮食均衡，粗细搭配，避免偏食。', N'每周进行中等强度运动，如快走、慢跑。', N'规律作息，尽量在 23 点前入睡。', N'保持心情舒畅，劳逸结合。', N'避免长期熬夜和过度进补。'),
    (N'气虚质', N'气虚质益气调养', N'可适量食用山药、小米、鸡肉、大枣。', N'选择散步、八段锦等温和运动。', N'保证充足睡眠，避免过度劳累。', N'减少思虑，保持情绪稳定。', N'运动不宜过猛，注意保暖。'),
    (N'阳虚质', N'阳虚质温阳调养', N'适量温补，少食生冷寒凉食物。', N'可晒太阳、慢跑，避免大汗。', N'早睡晚起，注意腰腹和足部保暖。', N'保持积极心态，避免长期情绪低落。', N'夏季避免长时间吹空调。'),
    (N'阴虚质', N'阴虚质滋阴调养', N'可食用百合、银耳、梨、芝麻。', N'选择太极、瑜伽等柔和运动。', N'避免熬夜，保证夜间休息。', N'保持情绪平和，避免急躁。', N'少食辛辣燥热食物。'),
    (N'痰湿质', N'痰湿质化湿调养', N'饮食清淡，少食甜腻和油炸食品。', N'建议快走、游泳、骑车等有氧运动。', N'规律作息，避免久坐。', N'保持心情开朗，增加社交活动。', N'控制体重，注意环境湿度。'),
    (N'湿热质', N'湿热质清热调养', N'可食用绿豆、冬瓜、薏米，少食辛辣油腻。', N'适合跑步、球类等运动。', N'避免熬夜，保持作息规律。', N'学会释放压力，避免急躁。', N'注意皮肤清洁，避免闷热环境。'),
    (N'血瘀质', N'血瘀质活血调养', N'可适量食用山楂、黑木耳、玫瑰花。', N'选择拉伸、舞蹈、快走等运动。', N'规律作息，避免久坐不动。', N'保持情绪舒畅，避免长期压抑。', N'注意保暖，避免外伤。'),
    (N'气郁质', N'气郁质疏肝调养', N'可饮用玫瑰花茶，适量食用柑橘类水果。', N'多进行户外散步、慢跑。', N'保证睡眠，避免熬夜。', N'多与家人朋友交流，培养兴趣爱好。', N'避免长期情绪压抑，必要时寻求专业帮助。'),
    (N'特禀质', N'特禀质防敏调养', N'饮食清淡均衡，避开已知过敏原。', N'选择温和运动，避免剧烈刺激。', N'保持室内清洁，勤晒被褥。', N'保持情绪稳定，减少焦虑。', N'随身携带必要药物需遵医嘱，严重过敏及时就医。');

INSERT INTO dbo.care_plan
    (TypeID, PlanName, DietAdvice, ExerciseAdvice, SleepAdvice, EmotionAdvice, Precautions)
SELECT
    ct.TypeID, p.PlanName, p.DietAdvice, p.ExerciseAdvice, p.SleepAdvice, p.EmotionAdvice, p.Precautions
FROM @plans AS p
JOIN dbo.constitution_type AS ct
    ON ct.TypeName = p.TypeName;

-- 问卷题目：每种体质 2 题，共 18 题
DECLARE @questions TABLE
(
    TypeName NVARCHAR(50) NOT NULL,
    QuestionText NVARCHAR(500) NOT NULL,
    SortNo INT NOT NULL
);

INSERT INTO @questions (TypeName, QuestionText, SortNo)
VALUES
    (N'平和质', N'您精力充沛吗？', 1),
    (N'平和质', N'您睡眠质量好吗？', 2),
    (N'气虚质', N'您容易疲乏吗？', 3),
    (N'气虚质', N'您容易气短、说话声音低吗？', 4),
    (N'阳虚质', N'您手脚发凉吗？', 5),
    (N'阳虚质', N'您比一般人怕冷吗？', 6),
    (N'阴虚质', N'您手心脚心容易发热吗？', 7),
    (N'阴虚质', N'您容易口干咽燥吗？', 8),
    (N'痰湿质', N'您腹部容易肥满松软吗？', 9),
    (N'痰湿质', N'您容易困倦、身体沉重吗？', 10),
    (N'湿热质', N'您面部容易油腻、长痘吗？', 11),
    (N'湿热质', N'您容易口苦或嘴里有异味吗？', 12),
    (N'血瘀质', N'您的皮肤容易出现瘀斑吗？', 13),
    (N'血瘀质', N'您的面色偏晦暗吗？', 14),
    (N'气郁质', N'您容易情绪低落吗？', 15),
    (N'气郁质', N'您容易叹气、胸胁胀满吗？', 16),
    (N'特禀质', N'您容易过敏吗？', 17),
    (N'特禀质', N'您容易打喷嚏、鼻塞吗？', 18);

INSERT INTO dbo.question (TypeID, QuestionText, SortNo)
SELECT ct.TypeID, q.QuestionText, q.SortNo
FROM @questions AS q
JOIN dbo.constitution_type AS ct
    ON ct.TypeName = q.TypeName;

COMMIT TRANSACTION;

-- 输出结果
SELECT (SELECT COUNT(*) FROM dbo.users) AS Users,
       (SELECT COUNT(*) FROM dbo.constitution_type) AS Types,
       (SELECT COUNT(*) FROM dbo.question) AS Questions,
       (SELECT COUNT(*) FROM dbo.care_plan) AS Plans;
GO
