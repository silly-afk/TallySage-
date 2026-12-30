const DATA = {
  "types": [
    {
      "TypeID": 1,
      "TypeName": "平和质",
      "Description": "阴阳气血调和，体态适中，面色红润。",
      "Characteristics": "精力充沛，睡眠良好，适应能力较强。"
    },
    {
      "TypeID": 2,
      "TypeName": "气虚质",
      "Description": "元气不足，容易疲乏、气短。",
      "Characteristics": "容易疲劳，说话声音低，容易出汗。"
    },
    {
      "TypeID": 3,
      "TypeName": "阳虚质",
      "Description": "阳气不足，畏寒怕冷。",
      "Characteristics": "手脚发凉，喜欢热饮，精神不振。"
    },
    {
      "TypeID": 4,
      "TypeName": "阴虚质",
      "Description": "阴液亏少，容易口干咽燥。",
      "Characteristics": "手足心热，口燥咽干，容易失眠。"
    },
    {
      "TypeID": 5,
      "TypeName": "痰湿质",
      "Description": "痰湿凝聚，形体偏胖。",
      "Characteristics": "腹部肥满，容易困倦，口黏腻。"
    },
    {
      "TypeID": 6,
      "TypeName": "湿热质",
      "Description": "湿热内蕴，容易面垢油光。",
      "Characteristics": "面部油腻，容易口苦，易生痤疮。"
    },
    {
      "TypeID": 7,
      "TypeName": "血瘀质",
      "Description": "血行不畅，肤色偏暗。",
      "Characteristics": "皮肤容易出现瘀斑，面色晦暗。"
    },
    {
      "TypeID": 8,
      "TypeName": "气郁质",
      "Description": "气机郁滞，情绪偏抑郁。",
      "Characteristics": "情绪低落，容易叹气，胸胁胀满。"
    },
    {
      "TypeID": 9,
      "TypeName": "特禀质",
      "Description": "先天禀赋特殊，容易过敏。",
      "Characteristics": "容易过敏、打喷嚏，适应能力较差。"
    }
  ],
  "questions": [
    {
      "QuestionID": 1,
      "QuestionText": "您精力充沛吗？",
      "SortNo": 1,
      "TypeID": 1,
      "TypeName": "平和质"
    },
    {
      "QuestionID": 2,
      "QuestionText": "您睡眠质量好吗？",
      "SortNo": 2,
      "TypeID": 1,
      "TypeName": "平和质"
    },
    {
      "QuestionID": 3,
      "QuestionText": "您容易疲乏吗？",
      "SortNo": 3,
      "TypeID": 2,
      "TypeName": "气虚质"
    },
    {
      "QuestionID": 4,
      "QuestionText": "您容易气短、说话声音低吗？",
      "SortNo": 4,
      "TypeID": 2,
      "TypeName": "气虚质"
    },
    {
      "QuestionID": 5,
      "QuestionText": "您手脚发凉吗？",
      "SortNo": 5,
      "TypeID": 3,
      "TypeName": "阳虚质"
    },
    {
      "QuestionID": 6,
      "QuestionText": "您比一般人怕冷吗？",
      "SortNo": 6,
      "TypeID": 3,
      "TypeName": "阳虚质"
    },
    {
      "QuestionID": 7,
      "QuestionText": "您手心脚心容易发热吗？",
      "SortNo": 7,
      "TypeID": 4,
      "TypeName": "阴虚质"
    },
    {
      "QuestionID": 8,
      "QuestionText": "您容易口干咽燥吗？",
      "SortNo": 8,
      "TypeID": 4,
      "TypeName": "阴虚质"
    },
    {
      "QuestionID": 9,
      "QuestionText": "您腹部容易肥满松软吗？",
      "SortNo": 9,
      "TypeID": 5,
      "TypeName": "痰湿质"
    },
    {
      "QuestionID": 10,
      "QuestionText": "您容易困倦、身体沉重吗？",
      "SortNo": 10,
      "TypeID": 5,
      "TypeName": "痰湿质"
    },
    {
      "QuestionID": 11,
      "QuestionText": "您面部容易油腻、长痘吗？",
      "SortNo": 11,
      "TypeID": 6,
      "TypeName": "湿热质"
    },
    {
      "QuestionID": 12,
      "QuestionText": "您容易口苦或嘴里有异味吗？",
      "SortNo": 12,
      "TypeID": 6,
      "TypeName": "湿热质"
    },
    {
      "QuestionID": 13,
      "QuestionText": "您的皮肤容易出现瘀斑吗？",
      "SortNo": 13,
      "TypeID": 7,
      "TypeName": "血瘀质"
    },
    {
      "QuestionID": 14,
      "QuestionText": "您的面色偏晦暗吗？",
      "SortNo": 14,
      "TypeID": 7,
      "TypeName": "血瘀质"
    },
    {
      "QuestionID": 15,
      "QuestionText": "您容易情绪低落吗？",
      "SortNo": 15,
      "TypeID": 8,
      "TypeName": "气郁质"
    },
    {
      "QuestionID": 16,
      "QuestionText": "您容易叹气、胸胁胀满吗？",
      "SortNo": 16,
      "TypeID": 8,
      "TypeName": "气郁质"
    },
    {
      "QuestionID": 17,
      "QuestionText": "您容易过敏吗？",
      "SortNo": 17,
      "TypeID": 9,
      "TypeName": "特禀质"
    },
    {
      "QuestionID": 18,
      "QuestionText": "您容易打喷嚏、鼻塞吗？",
      "SortNo": 18,
      "TypeID": 9,
      "TypeName": "特禀质"
    }
  ],
  "plans": [
    {
      "PlanID": 1,
      "TypeID": 1,
      "PlanName": "平和质日常调养",
      "DietAdvice": "饮食均衡，粗细搭配，避免偏食。",
      "ExerciseAdvice": "每周进行中等强度运动，如快走、慢跑。",
      "SleepAdvice": "规律作息，尽量在 23 点前入睡。",
      "EmotionAdvice": "保持心情舒畅，劳逸结合。",
      "Precautions": "避免长期熬夜和过度进补。"
    },
    {
      "PlanID": 2,
      "TypeID": 2,
      "PlanName": "气虚质益气调养",
      "DietAdvice": "可适量食用山药、小米、鸡肉、大枣。",
      "ExerciseAdvice": "选择散步、八段锦等温和运动。",
      "SleepAdvice": "保证充足睡眠，避免过度劳累。",
      "EmotionAdvice": "减少思虑，保持情绪稳定。",
      "Precautions": "运动不宜过猛，注意保暖。"
    },
    {
      "PlanID": 3,
      "TypeID": 3,
      "PlanName": "阳虚质温阳调养",
      "DietAdvice": "适量温补，少食生冷寒凉食物。",
      "ExerciseAdvice": "可晒太阳、慢跑，避免大汗。",
      "SleepAdvice": "早睡晚起，注意腰腹和足部保暖。",
      "EmotionAdvice": "保持积极心态，避免长期情绪低落。",
      "Precautions": "夏季避免长时间吹空调。"
    },
    {
      "PlanID": 4,
      "TypeID": 4,
      "PlanName": "阴虚质滋阴调养",
      "DietAdvice": "可食用百合、银耳、梨、芝麻。",
      "ExerciseAdvice": "选择太极、瑜伽等柔和运动。",
      "SleepAdvice": "避免熬夜，保证夜间休息。",
      "EmotionAdvice": "保持情绪平和，避免急躁。",
      "Precautions": "少食辛辣燥热食物。"
    },
    {
      "PlanID": 5,
      "TypeID": 5,
      "PlanName": "痰湿质化湿调养",
      "DietAdvice": "饮食清淡，少食甜腻和油炸食品。",
      "ExerciseAdvice": "建议快走、游泳、骑车等有氧运动。",
      "SleepAdvice": "规律作息，避免久坐。",
      "EmotionAdvice": "保持心情开朗，增加社交活动。",
      "Precautions": "控制体重，注意环境湿度。"
    },
    {
      "PlanID": 6,
      "TypeID": 6,
      "PlanName": "湿热质清热调养",
      "DietAdvice": "可食用绿豆、冬瓜、薏米，少食辛辣油腻。",
      "ExerciseAdvice": "适合跑步、球类等运动。",
      "SleepAdvice": "避免熬夜，保持作息规律。",
      "EmotionAdvice": "学会释放压力，避免急躁。",
      "Precautions": "注意皮肤清洁，避免闷热环境。"
    },
    {
      "PlanID": 7,
      "TypeID": 7,
      "PlanName": "血瘀质活血调养",
      "DietAdvice": "可适量食用山楂、黑木耳、玫瑰花。",
      "ExerciseAdvice": "选择拉伸、舞蹈、快走等运动。",
      "SleepAdvice": "规律作息，避免久坐不动。",
      "EmotionAdvice": "保持情绪舒畅，避免长期压抑。",
      "Precautions": "注意保暖，避免外伤。"
    },
    {
      "PlanID": 8,
      "TypeID": 8,
      "PlanName": "气郁质疏肝调养",
      "DietAdvice": "可饮用玫瑰花茶，适量食用柑橘类水果。",
      "ExerciseAdvice": "多进行户外散步、慢跑。",
      "SleepAdvice": "保证睡眠，避免熬夜。",
      "EmotionAdvice": "多与家人朋友交流，培养兴趣爱好。",
      "Precautions": "避免长期情绪压抑，必要时寻求专业帮助。"
    },
    {
      "PlanID": 9,
      "TypeID": 9,
      "PlanName": "特禀质防敏调养",
      "DietAdvice": "饮食清淡均衡，避开已知过敏原。",
      "ExerciseAdvice": "选择温和运动，避免剧烈刺激。",
      "SleepAdvice": "保持室内清洁，勤晒被褥。",
      "EmotionAdvice": "保持情绪稳定，减少焦虑。",
      "Precautions": "随身携带必要药物需遵医嘱，严重过敏及时就医。"
    }
  ]
};
const HISTORY_KEY = 'tallysage_offline_history_v1';

const state = {
  user: null,
  questions: [],
  currentIndex: 0,
  answers: {},
  lastResult: null,
  history: [],
  quizStarted: false,
  loading: false,
};

const OPTION_LABELS = ['从不', '很少', '有时', '经常', '总是'];

const $ = (id) => document.getElementById(id);

async function api(url, options = {}) {
  const method = (options.method || 'GET').toUpperCase();

  if (url === '/api/bootstrap' && method === 'GET') {
    return {
      user: { UserID: 1, UserName: 'demo' },
      questions: DATA.questions,
      counts: {
        types: DATA.types.length,
        questions: DATA.questions.length,
        plans: DATA.plans.length,
      },
    };
  }

  if (url === '/api/assessments' && method === 'POST') {
    const body = JSON.parse(options.body || '{}');
    const result = calculateAssessment(Number(body.userId) || 1, body.answers || []);
    return { summary: result.summary, typeScores: result.typeScores };
  }

  const historyMatch = url.match(/^\/api\/users\/(\d+)\/history$/);
  if (historyMatch && method === 'GET') {
    const history = loadOfflineHistory().map((item) => {
      const { typeScores, ...summary } = item;
      return summary;
    });
    return { history };
  }

  const assessmentMatch = url.match(/^\/api\/assessments\/(\d+)$/);
  if (assessmentMatch && method === 'GET') {
    const id = Number(assessmentMatch[1]);
    const record = loadOfflineHistory().find((item) => item.AssessmentID === id);
    if (!record) throw new Error('测评记录不存在。');
    const { typeScores, ...summary } = record;
    return { summary, typeScores };
  }

  const planMatch = url.match(/^\/api\/plans\/(\d+)$/);
  if (planMatch && method === 'GET') {
    const id = Number(planMatch[1]);
    const plan = DATA.plans.find((item) => item.PlanID === id) || null;
    return { plan };
  }

  throw new Error('离线展示版不支持的接口：' + url);
}

function loadOfflineHistory() {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function saveOfflineHistory(history) {
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (err) {
    // localStorage 不可用时忽略，不影响当前页面展示
  }
}

function calculateAssessment(userId, answers) {
  const scoreByType = new Map(DATA.types.map((type) => [type.TypeID, 0]));
  const questionById = new Map(DATA.questions.map((question) => [question.QuestionID, question]));

  let totalScore = 0;

  answers.forEach((item) => {
    const question = questionById.get(Number(item.questionId));
    const score = Number(item.score);
    if (!question) return;
    if (!Number.isInteger(score) || score < 1 || score > 5) return;
    totalScore += score;
    scoreByType.set(question.TypeID, scoreByType.get(question.TypeID) + score);
  });

  const typeScores = DATA.types.map((type) => ({
    TypeID: type.TypeID,
    TypeName: type.TypeName,
    TypeScore: scoreByType.get(type.TypeID) || 0,
  }));

  let primary = typeScores[0];
  typeScores.forEach((item) => {
    if (item.TypeScore > primary.TypeScore) primary = item;
  });

  const plan = DATA.plans.find((item) => item.TypeID === primary.TypeID) || null;
  const history = loadOfflineHistory();
  const nextId = history.reduce((max, item) => Math.max(max, item.AssessmentID), 0) + 1;
  const now = new Date().toISOString();

  const summary = {
    AssessmentID: nextId,
    UserID: userId,
    UserName: 'demo',
    PrimaryTypeID: primary.TypeID,
    PrimaryTypeName: primary.TypeName,
    PlanID: plan ? plan.PlanID : null,
    PlanName: plan ? plan.PlanName : null,
    TotalScore: totalScore,
    AssessedAt: now,
  };

  const record = { ...summary, typeScores };
  history.unshift(record);
  saveOfflineHistory(history);

  return { summary, typeScores };
}

let toastTimer = null;

function showToast(message, type = 'info') {
  const toast = $('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle('error', type === 'error');
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function showView(name) {
  document.querySelectorAll('.view').forEach((view) => {
    view.classList.toggle('active', view.id === `view-${name}`);
  });

  const navName = name === 'result' ? 'quiz' : name;
  document.querySelectorAll('.nav a').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === navName);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function loadLatestResult() {
  try {
    const historyData = await api(`/api/users/${state.user.UserID}/history`);
    const history = historyData.history || [];
    if (!history.length) return false;

    const latest = history[0];
    const result = await api(`/api/assessments/${latest.AssessmentID}`);
    state.lastResult = result;
    return true;
  } catch (err) {
    return false;
  }
}

async function route() {
  const hash = window.location.hash.replace('#', '') || 'home';

  if (hash === 'quiz') {
    if (!state.questions.length) {
      showToast('题目尚未加载，请确认数据库已初始化。', 'error');
      showView('home');
      return;
    }
    if (!state.quizStarted) {
      startQuiz(false);
    } else {
      renderQuestion();
    }
    showView('quiz');
    return;
  }

  if (hash === 'result') {
    if (!state.lastResult) {
      const loaded = await loadLatestResult();
      if (!loaded) {
        window.location.hash = '#home';
        return;
      }
    }
    renderResult(state.lastResult);
    showView('result');
    return;
  }

  if (hash === 'quick') {
    renderQuickQuestions();
    showView('quick');
    return;
  }

  if (hash === 'history') {
    showView('history');
    loadHistory();
    return;
  }

  if (hash === 'about') {
    showView('about');
    return;
  }

  showView('home');
}

function startQuiz(updateHash = true) {
  if (!state.questions.length) {
    showToast('题目尚未加载，请确认数据库已初始化。', 'error');
    return;
  }

  state.answers = {};
  state.currentIndex = 0;
  state.quizStarted = true;
  state.lastResult = null;
  renderQuestion();
  if (updateHash) {
    window.location.hash = '#quiz';
  }
}

function renderQuestion() {
  const question = state.questions[state.currentIndex];
  if (!question) return;

  const total = state.questions.length;
  const current = state.currentIndex + 1;
  const selectedScore = state.answers[question.QuestionID];

  $('q-current').textContent = current;
  $('q-total').textContent = total;
  $('q-index-label').textContent = `第 ${current} 题`;
  $('q-type').textContent = question.TypeName;
  $('q-text').textContent = question.QuestionText;
  $('quiz-progress').style.width = `${(current / total) * 100}%`;

  const options = $('q-options');
  options.innerHTML = '';

  OPTION_LABELS.forEach((label, index) => {
    const score = index + 1;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `option${selectedScore === score ? ' selected' : ''}`;
    button.dataset.score = String(score);

    const number = document.createElement('span');
    number.className = 'num';
    number.textContent = String(score);

    const text = document.createElement('span');
    text.className = 'label';
    text.textContent = label;

    button.append(number, text);
    button.addEventListener('click', () => selectOption(question.QuestionID, score));
    options.appendChild(button);
  });

  const isLast = state.currentIndex === total - 1;
  $('quiz-prev').disabled = state.currentIndex === 0;
  $('quiz-next').textContent = isLast ? '提交测评' : '下一题 →';
  $('quiz-next').disabled = !selectedScore || state.loading;

  const hint = $('quiz-hint');
  hint.classList.remove('warn');
  hint.textContent = selectedScore
    ? `已选择「${OPTION_LABELS[selectedScore - 1]}」`
    : '请选择一个最符合你近期状态的选项';
}

function selectOption(questionId, score) {
  state.answers[questionId] = score;
  renderQuestion();
}

function goPrev() {
  if (state.currentIndex <= 0 || state.loading) return;
  state.currentIndex -= 1;
  renderQuestion();
}

function goNext() {
  if (state.loading) return;
  const question = state.questions[state.currentIndex];
  if (!question) return;

  if (!state.answers[question.QuestionID]) {
    const hint = $('quiz-hint');
    hint.classList.add('warn');
    hint.textContent = '请先选择本题答案';
    showToast('请先选择本题答案', 'error');
    return;
  }

  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
    return;
  }

  submitAssessment();
}

async function submitAssessment() {
  if (state.loading) return;

  const answers = state.questions
    .map((question) => ({
      questionId: question.QuestionID,
      score: state.answers[question.QuestionID],
    }))
    .filter((item) => Number.isInteger(item.score));

  if (answers.length !== state.questions.length) {
    showToast('还有题目未作答，请返回检查。', 'error');
    return;
  }

  state.loading = true;
  const nextButton = $('quiz-next');
  nextButton.disabled = true;
  nextButton.textContent = '正在分析...';

  try {
    const data = await api('/api/assessments', {
      method: 'POST',
      body: JSON.stringify({
        userId: state.user.UserID,
        answers,
      }),
    });

    if (!data.summary) {
      throw new Error('未返回测评结果');
    }

    state.lastResult = data;
    state.quizStarted = false;
    $('quiz-progress').style.width = '100%';
    window.location.hash = '#result';
    showToast('测评完成，已生成调养建议');
  } catch (err) {
    showToast(`提交失败：${err.message}`, 'error');
    nextButton.disabled = false;
    nextButton.textContent = '提交测评';
  } finally {
    state.loading = false;
  }
}

function renderResult(data) {
  const summary = data.summary;
  const typeScores = data.typeScores || [];
  if (!summary) return;

  $('result-type').textContent = summary.PrimaryTypeName || '未判定';
  $('result-total').textContent = summary.TotalScore ?? '—';
  $('result-plan').textContent = summary.PlanName || '暂无匹配方案';
  $('result-date').textContent = formatDate(summary.AssessedAt);

  const maxScore = Math.max(
    1,
    ...typeScores.map((item) => Number(item.TypeScore) || 0),
  );

  const chart = $('score-chart');
  chart.innerHTML = '';

  typeScores.forEach((item) => {
    const score = Number(item.TypeScore) || 0;
    const row = document.createElement('div');
    row.className = `score-row${item.TypeID === summary.PrimaryTypeID ? ' highlight' : ''}`;

    const name = document.createElement('span');
    name.className = 'name';
    name.textContent = item.TypeName;

    const track = document.createElement('div');
    track.className = 'score-bar-track';

    const fill = document.createElement('div');
    fill.className = 'score-bar-fill';
    fill.style.width = `${Math.max(4, (score / maxScore) * 100)}%`;
    track.appendChild(fill);

    const value = document.createElement('span');
    value.className = 'value';
    value.textContent = String(score);

    row.append(name, track, value);
    chart.appendChild(row);
  });

  renderPlan(summary.PlanID);
}

async function renderPlan(planId) {
  const container = $('plan-content');
  const nameEl = $('plan-name');

  if (!planId) {
    nameEl.textContent = '暂无方案';
    container.innerHTML = '<div class="plan-item"><p>该体质暂未配置调养方案。</p></div>';
    return;
  }

  nameEl.textContent = '加载中...';
  container.innerHTML = '<div class="plan-item"><p>正在加载调养建议...</p></div>';

  try {
    const data = await api(`/api/plans/${planId}`);
    const plan = data.plan;

    if (!plan) {
      nameEl.textContent = '暂无方案';
      container.innerHTML = '<div class="plan-item"><p>该体质暂未配置调养方案。</p></div>';
      return;
    }

    nameEl.textContent = plan.PlanName;

    const sections = [
      ['饮食建议', plan.DietAdvice],
      ['运动建议', plan.ExerciseAdvice],
      ['作息建议', plan.SleepAdvice],
      ['情志调养', plan.EmotionAdvice],
      ['注意事项', plan.Precautions],
    ].filter(([, text]) => text);

    container.innerHTML = '';
    sections.forEach(([label, text]) => {
      const item = document.createElement('div');
      item.className = 'plan-item';

      const title = document.createElement('h4');
      title.textContent = label;

      const body = document.createElement('p');
      body.textContent = text;

      item.append(title, body);
      container.appendChild(item);
    });
  } catch (err) {
    nameEl.textContent = '加载失败';
    container.innerHTML = '<div class="plan-item"><p>调养建议加载失败，请稍后重试。</p></div>';
    showToast(`调养方案加载失败：${err.message}`, 'error');
  }
}

async function loadHistory() {
  const list = $('history-list');
  list.innerHTML = '<div class="empty-state">正在加载历史记录...</div>';

  try {
    const data = await api(`/api/users/${state.user.UserID}/history`);
    state.history = data.history || [];
    renderHistory();
  } catch (err) {
    list.innerHTML = '<div class="empty-state"><strong>历史记录加载失败</strong><p>请检查数据库连接后重试。</p></div>';
    showToast(`历史记录加载失败：${err.message}`, 'error');
  }
}

function renderHistory() {
  const list = $('history-list');

  if (!state.history.length) {
    list.innerHTML = `
      <div class="empty-state">
        <strong>还没有测评记录</strong>
        <p>完成第一次体质自评后，记录会出现在这里。</p>
        <button class="btn btn-primary" id="history-start">开始第一次测评</button>
      </div>
    `;
    const startButton = $('history-start');
    if (startButton) {
      startButton.addEventListener('click', () => startQuiz());
    }
    return;
  }

  list.innerHTML = '';

  state.history.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'history-item';

    const date = document.createElement('span');
    date.className = 'history-date';
    date.textContent = formatDate(item.AssessedAt);

    const type = document.createElement('span');
    type.className = 'history-type';
    type.textContent = item.PrimaryTypeName || '未判定';

    const plan = document.createElement('span');
    plan.className = 'history-plan';
    plan.textContent = item.PlanName || '暂无方案';

    const score = document.createElement('span');
    score.className = 'history-score';
    score.textContent = item.TotalScore ?? '—';

    const actions = document.createElement('span');
    actions.className = 'history-actions';

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = '查看详情 →';
    button.addEventListener('click', () => viewAssessment(item.AssessmentID));

    actions.appendChild(button);
    row.append(date, type, plan, score, actions);
    list.appendChild(row);
  });
}

async function viewAssessment(assessmentId) {
  try {
    const data = await api(`/api/assessments/${assessmentId}`);
    state.lastResult = data;
    window.location.hash = '#result';
  } catch (err) {
    showToast(`测评详情加载失败：${err.message}`, 'error');
  }
}

function renderQuickQuestions() {
  if (!state.questions.length) return;
  const list = $('quick-question-list');
  list.innerHTML = '';

  state.questions.forEach((question) => {
    const item = document.createElement('li');
    item.textContent = `${question.QuestionText}（${question.TypeName}）`;
    list.appendChild(item);
  });
}

function fillQuickExample() {
  if (!state.questions.length) {
    showToast('题目尚未加载，请确认数据库已初始化。', 'error');
    return;
  }

  const scores = state.questions.map((question) =>
    question.TypeName === '气虚质' ? 5 : 2,
  );
  $('quick-input').value = scores.join(' ');

  const hint = $('quick-hint');
  hint.classList.remove('error');
  hint.textContent = '已填入示例：气虚质题目 5 分，其余题目 2 分。';
}

async function submitQuick() {
  if (state.loading) return;

  if (!state.questions.length) {
    showToast('题目尚未加载，请确认数据库已初始化。', 'error');
    return;
  }

  const input = $('quick-input');
  const hint = $('quick-hint');
  const parts = input.value.trim().split(/[\s,，]+/).filter(Boolean);

  if (parts.length !== state.questions.length) {
    hint.classList.add('error');
    hint.textContent = `需要输入 ${state.questions.length} 个分数，当前输入了 ${parts.length} 个。`;
    showToast('分数数量不正确', 'error');
    return;
  }

  const scores = parts.map(Number);
  if (scores.some((score) => !Number.isInteger(score) || score < 1 || score > 5)) {
    hint.classList.add('error');
    hint.textContent = '每个分数必须是 1–5 的整数。';
    showToast('分数范围不正确', 'error');
    return;
  }

  const answers = state.questions.map((question, index) => ({
    questionId: question.QuestionID,
    score: scores[index],
  }));

  state.loading = true;
  const button = $('quick-submit');
  button.disabled = true;
  button.textContent = '正在分析...';

  try {
    const data = await api('/api/assessments', {
      method: 'POST',
      body: JSON.stringify({
        userId: state.user.UserID,
        answers,
      }),
    });

    if (!data.summary) {
      throw new Error('未返回测评结果');
    }

    state.lastResult = data;
    state.quizStarted = false;
    window.location.hash = '#result';
    showToast('测评完成，已生成调养建议');
  } catch (err) {
    hint.classList.add('error');
    hint.textContent = `提交失败：${err.message}`;
    showToast(`提交失败：${err.message}`, 'error');
  } finally {
    state.loading = false;
    button.disabled = false;
    button.textContent = '提交并查看结果';
  }
}

function bindEvents() {
  $('hero-start').addEventListener('click', () => startQuiz());
  $('hero-quick').addEventListener('click', () => {
    window.location.hash = '#quick';
  });
  $('hero-history').addEventListener('click', () => {
    window.location.hash = '#history';
  });

  $('quiz-prev').addEventListener('click', goPrev);
  $('quiz-next').addEventListener('click', goNext);

  $('quick-submit').addEventListener('click', submitQuick);
  $('quick-example').addEventListener('click', fillQuickExample);
  $('quick-input').addEventListener('input', () => {
    const hint = $('quick-hint');
    hint.classList.remove('error');
    hint.textContent = '共 18 个分数，范围 1–5；顺序与问卷题目一致。';
  });

  $('result-restart').addEventListener('click', () => startQuiz());
  $('result-history').addEventListener('click', () => {
    window.location.hash = '#history';
  });
  $('result-back-history').addEventListener('click', () => {
    window.location.hash = '#history';
  });

  window.addEventListener('hashchange', route);
}

async function init() {
  bindEvents();

  try {
    const data = await api('/api/bootstrap');
    state.user = data.user;
    state.questions = data.questions || [];

    $('user-name').textContent = data.user.UserName;
    $('stat-types').textContent = data.counts.types;
    $('stat-questions').textContent = data.counts.questions;
    $('stat-plans').textContent = data.counts.plans;
    $('q-total').textContent = state.questions.length;

    route();
  } catch (err) {
    showToast(`初始化失败：${err.message}`, 'error');
    showView('home');
  }
}

init();
