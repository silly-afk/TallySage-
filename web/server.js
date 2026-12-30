require('dotenv').config();

const express = require('express');
const sql = require('mssql/msnodesqlv8');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const config = {
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_NAME || 'tallysage',
  driver: 'msnodesqlv8',
  options: {
    trustedConnection: true,
    encrypt: false,
    trustServerCertificate: true,
    enableArithAbort: true,
  },
  pool: { max: 5, min: 0, idleTimeoutMillis: 30000 },
  connectionTimeout: 10000,
  requestTimeout: 30000,
};

let poolPromise;
function getPool() {
  if (!poolPromise) {
    poolPromise = sql.connect(config).catch((err) => {
      poolPromise = null;
      throw err;
    });
  }
  return poolPromise;
}

function sendError(res, err, status = 500) {
  console.error(err);
  const message = err && err.message ? err.message : '服务器内部错误';
  res.status(status).json({ error: message });
}

app.get('/api/health', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT 1 AS ok');
    res.json({
      ok: result.recordset[0].ok === 1,
      database: config.database,
      server: config.server,
    });
  } catch (err) {
    sendError(res, err);
  }
});

app.get('/api/bootstrap', async (req, res) => {
  try {
    const pool = await getPool();

    const userResult = await pool.request().query(`
      SELECT TOP (1) UserID, UserName
      FROM dbo.users
      WHERE UserName = N'demo'
    `);

    if (!userResult.recordset.length) {
      return res.status(400).json({
        error: '未找到 demo 用户，请先执行 sql/03_seed.sql。',
      });
    }

    const questionsResult = await pool.request().query(`
      SELECT
        q.QuestionID,
        q.QuestionText,
        q.SortNo,
        q.TypeID,
        ct.TypeName
      FROM dbo.question AS q
      JOIN dbo.constitution_type AS ct
        ON ct.TypeID = q.TypeID
      WHERE q.IsActive = 1
      ORDER BY q.SortNo, q.QuestionID
    `);

    const countsResult = await pool.request().query(`
      SELECT
        (SELECT COUNT(*) FROM dbo.constitution_type) AS types,
        (SELECT COUNT(*) FROM dbo.question WHERE IsActive = 1) AS questions,
        (SELECT COUNT(*) FROM dbo.care_plan WHERE IsActive = 1) AS plans
    `);

    res.json({
      user: userResult.recordset[0],
      questions: questionsResult.recordset,
      counts: countsResult.recordset[0],
    });
  } catch (err) {
    sendError(res, err);
  }
});

app.post('/api/assessments', async (req, res) => {
  try {
    const userId = Number(req.body.userId);
    const answers = req.body.answers;

    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({ error: 'userId 不合法。' });
    }
    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: '答题列表不能为空。' });
    }

    const table = new sql.Table('dbo.AnswerInput');
    table.columns.add('QuestionID', sql.Int, { nullable: false });
    table.columns.add('Score', sql.Int, { nullable: false });

    for (const item of answers) {
      const questionId = Number(item.questionId);
      const score = Number(item.score);
      if (
        !Number.isInteger(questionId) ||
        questionId <= 0 ||
        !Number.isInteger(score) ||
        score < 1 ||
        score > 5
      ) {
        return res.status(400).json({ error: '答题数据不合法。' });
      }
      table.rows.add(questionId, score);
    }

    const pool = await getPool();
    const request = pool.request();
    request.input('UserID', sql.Int, userId);
    request.input('Answers', sql.TVP('dbo.AnswerInput'), table);

    const result = await request.execute('dbo.usp_SubmitAssessment');

    const summary = (result.recordsets[0] && result.recordsets[0][0]) || null;
    const typeScores = result.recordsets[1] || [];

    res.json({ summary, typeScores });
  } catch (err) {
    const status = /不存在|不能为空|必须在|停用|重复|UNIQUE|PRIMARY KEY/i.test(
      err.message || '',
    )
      ? 400
      : 500;
    sendError(res, err, status);
  }
});

app.get('/api/users/:userId/history', async (req, res) => {
  const userId = Number(req.params.userId);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: 'userId 不合法。' });
  }

  try {
    const pool = await getPool();
    const request = pool.request();
    request.input('UserID', sql.Int, userId);
    const result = await request.execute('dbo.usp_GetUserHistory');

    res.json({ history: result.recordset || [] });
  } catch (err) {
    const status = /不存在/i.test(err.message || '') ? 400 : 500;
    sendError(res, err, status);
  }
});

app.get('/api/assessments/:assessmentId', async (req, res) => {
  const assessmentId = Number(req.params.assessmentId);
  if (!Number.isInteger(assessmentId) || assessmentId <= 0) {
    return res.status(400).json({ error: 'assessmentId 不合法。' });
  }

  try {
    const pool = await getPool();
    const request = pool.request();
    request.input('AssessmentID', sql.Int, assessmentId);
    const result = await request.execute('dbo.usp_GetAssessmentResult');

    const summary = (result.recordsets[0] && result.recordsets[0][0]) || null;
    const typeScores = result.recordsets[1] || [];

    res.json({ summary, typeScores });
  } catch (err) {
    const status = /不存在/i.test(err.message || '') ? 404 : 500;
    sendError(res, err, status);
  }
});

app.get('/api/plans/:planId', async (req, res) => {
  const planId = Number(req.params.planId);
  if (!Number.isInteger(planId) || planId <= 0) {
    return res.status(400).json({ error: 'planId 不合法。' });
  }

  try {
    const pool = await getPool();
    const request = pool.request();
    request.input('PlanID', sql.Int, planId);
    const result = await request.query(`
      SELECT
        PlanID,
        PlanName,
        DietAdvice,
        ExerciseAdvice,
        SleepAdvice,
        EmotionAdvice,
        Precautions
      FROM dbo.care_plan
      WHERE PlanID = @PlanID
        AND IsActive = 1
    `);

    res.json({ plan: result.recordset[0] || null });
  } catch (err) {
    sendError(res, err);
  }
});

app.listen(PORT, () => {
  console.log(`TallySage Web 已启动：http://localhost:${PORT}`);
  console.log(`数据库：${config.server} / ${config.database}`);
});
