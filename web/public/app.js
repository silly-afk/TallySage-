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
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch (err) {
    payload = null;
  }

  if (!response.ok) {
    throw new Error((payload && payload.error) || `请求失败（${response.status}）`);
  }

  return payload;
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
