-- ============================================================
-- TallySage 数据库建表脚本
-- 数据库：MySQL 8.0+
-- 说明：
--   1. 如果已经手动创建数据库，可以删除 CREATE DATABASE 和 USE 两行。
--   2. 表创建顺序按照外键依赖排列。
--   3. 重复执行会先删除旧表，请勿在已有正式数据的环境中直接执行。
-- ============================================================

CREATE DATABASE IF NOT EXISTS tallysage
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE tallysage;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS answer;
DROP TABLE IF EXISTS assessment;
DROP TABLE IF EXISTS care_plan;
DROP TABLE IF EXISTS question;
DROP TABLE IF EXISTS constitution_type;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- 1. 用户表
-- ============================================================
CREATE TABLE users (
  UserID INT NOT NULL AUTO_INCREMENT COMMENT '用户编号',
  UserName VARCHAR(50) NOT NULL COMMENT '用户名',
  PasswordHash VARCHAR(255) NOT NULL COMMENT '密码哈希',
  Gender CHAR(1) NOT NULL DEFAULT 'U' COMMENT '性别：M男/F女/U未知',
  BirthDate DATE NULL COMMENT '出生日期',
  Phone VARCHAR(20) NULL COMMENT '手机号',
  Role VARCHAR(10) NOT NULL DEFAULT 'USER' COMMENT '角色：USER普通用户/ADMIN管理员',
  CreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '注册时间',
  PRIMARY KEY (UserID),
  UNIQUE KEY uk_users_username (UserName),
  CONSTRAINT chk_users_gender CHECK (Gender IN ('M', 'F', 'U')),
  CONSTRAINT chk_users_role CHECK (Role IN ('USER', 'ADMIN'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- ============================================================
-- 2. 体质类型表
-- ============================================================
CREATE TABLE constitution_type (
  TypeID INT NOT NULL AUTO_INCREMENT COMMENT '体质类型编号',
  TypeName VARCHAR(50) NOT NULL COMMENT '体质名称',
  Description VARCHAR(500) NULL COMMENT '体质说明',
  Characteristics VARCHAR(500) NULL COMMENT '主要特征',
  IsActive TINYINT NOT NULL DEFAULT 1 COMMENT '是否启用：1是/0否',
  PRIMARY KEY (TypeID),
  UNIQUE KEY uk_constitution_type_name (TypeName),
  CONSTRAINT chk_constitution_type_active CHECK (IsActive IN (0, 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='体质类型表';

-- ============================================================
-- 3. 问卷题目表
-- ============================================================
CREATE TABLE question (
  QuestionID INT NOT NULL AUTO_INCREMENT COMMENT '题目编号',
  TypeID INT NOT NULL COMMENT '所属体质类型',
  QuestionText VARCHAR(500) NOT NULL COMMENT '题目内容',
  SortNo INT NOT NULL DEFAULT 0 COMMENT '题目顺序',
  IsActive TINYINT NOT NULL DEFAULT 1 COMMENT '是否启用：1是/0否',
  PRIMARY KEY (QuestionID),
  KEY idx_question_type (TypeID),
  KEY idx_question_sort (SortNo),
  CONSTRAINT fk_question_type FOREIGN KEY (TypeID)
    REFERENCES constitution_type (TypeID)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_question_active CHECK (IsActive IN (0, 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='问卷题目表';

-- ============================================================
-- 4. 调养方案表
-- ============================================================
CREATE TABLE care_plan (
  PlanID INT NOT NULL AUTO_INCREMENT COMMENT '方案编号',
  TypeID INT NOT NULL COMMENT '对应体质类型',
  PlanName VARCHAR(100) NOT NULL COMMENT '方案名称',
  DietAdvice VARCHAR(1000) NULL COMMENT '饮食建议',
  ExerciseAdvice VARCHAR(1000) NULL COMMENT '运动建议',
  SleepAdvice VARCHAR(1000) NULL COMMENT '作息建议',
  EmotionAdvice VARCHAR(1000) NULL COMMENT '情志调养建议',
  Precautions VARCHAR(1000) NULL COMMENT '注意事项',
  IsActive TINYINT NOT NULL DEFAULT 1 COMMENT '是否启用：1是/0否',
  PRIMARY KEY (PlanID),
  KEY idx_care_plan_type (TypeID),
  CONSTRAINT fk_care_plan_type FOREIGN KEY (TypeID)
    REFERENCES constitution_type (TypeID)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_care_plan_active CHECK (IsActive IN (0, 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='调养方案表';

-- ============================================================
-- 5. 测评记录表
-- ============================================================
CREATE TABLE assessment (
  AssessmentID INT NOT NULL AUTO_INCREMENT COMMENT '测评编号',
  UserID INT NOT NULL COMMENT '测评用户',
  PrimaryTypeID INT NULL COMMENT '判定出的主要体质类型',
  PlanID INT NULL COMMENT '匹配的调养方案',
  AssessedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '测评时间',
  TotalScore INT NULL COMMENT '总分',
  Remark VARCHAR(500) NULL COMMENT '备注',
  PRIMARY KEY (AssessmentID),
  KEY idx_assessment_user (UserID),
  KEY idx_assessment_time (AssessedAt),
  KEY idx_assessment_type (PrimaryTypeID),
  KEY idx_assessment_plan (PlanID),
  CONSTRAINT fk_assessment_user FOREIGN KEY (UserID)
    REFERENCES users (UserID)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_assessment_type FOREIGN KEY (PrimaryTypeID)
    REFERENCES constitution_type (TypeID)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_assessment_plan FOREIGN KEY (PlanID)
    REFERENCES care_plan (PlanID)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='测评记录表';

-- ============================================================
-- 6. 答题记录表
-- ============================================================
CREATE TABLE answer (
  AnswerID INT NOT NULL AUTO_INCREMENT COMMENT '答题记录编号',
  AssessmentID INT NOT NULL COMMENT '所属测评',
  QuestionID INT NOT NULL COMMENT '对应题目',
  Score INT NOT NULL COMMENT '题目得分',
  PRIMARY KEY (AnswerID),
  UNIQUE KEY uk_answer_assessment_question (AssessmentID, QuestionID),
  KEY idx_answer_question (QuestionID),
  CONSTRAINT fk_answer_assessment FOREIGN KEY (AssessmentID)
    REFERENCES assessment (AssessmentID)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_answer_question FOREIGN KEY (QuestionID)
    REFERENCES question (QuestionID)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_answer_score CHECK (Score BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='答题记录表';
