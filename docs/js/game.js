// game.js
// Core game controller: handles screen transitions, quiz scoring,
// scenario progression, trait tracking, and results export.

const state = {
  preScore: 0,
  postScore: 0,
  preAnswers: [],
  postAnswers: [],
  currentScenario: 0,
  traits: { empathy: 50, courage: 50, awareness: 50 }
};

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function renderQuiz(containerId, answersArray) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  QUIZ_QUESTIONS.forEach((item, qIndex) => {
    const block = document.createElement('div');
    block.className = 'quiz-question';
    const p = document.createElement('p');
    p.textContent = `${qIndex + 1}. ${item.q}`;
    block.appendChild(p);

    const optsWrap = document.createElement('div');
    optsWrap.className = 'quiz-options';
    item.options.forEach((opt, oIndex) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `${containerId}-q${qIndex}`;
      input.value = oIndex;
      input.addEventListener('change', () => { answersArray[qIndex] = oIndex; });
      label.appendChild(input);
      label.appendChild(document.createTextNode(opt));
      optsWrap.appendChild(label);
    });
    block.appendChild(optsWrap);
    container.appendChild(block);
  });
}

function scoreQuiz(answersArray) {
  let correct = 0;
  QUIZ_QUESTIONS.forEach((item, i) => {
    if (answersArray[i] === item.correct) correct++;
  });
  return Math.round((correct / QUIZ_QUESTIONS.length) * 100);
}

function updateHUD() {
  document.getElementById('bar-empathy').style.width = `${state.traits.empathy}%`;
  document.getElementById('bar-courage').style.width = `${state.traits.courage}%`;
  document.getElementById('bar-awareness').style.width = `${state.traits.awareness}%`;
  document.getElementById('scenario-counter').textContent =
    `Scenario ${state.currentScenario + 1} / ${SCENARIOS.length}`;
}

function clamp(value) {
  return Math.max(0, Math.min(100, value));
}

function renderScenario() {
  const scenario = SCENARIOS[state.currentScenario];
  document.getElementById('scenario-location').textContent = scenario.location;
  document.getElementById('scenario-text').textContent = scenario.text;
  document.getElementById('feedback-box').classList.add('hidden');

  const choicesEl = document.getElementById('choices');
  choicesEl.innerHTML = '';
  scenario.choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice.label;
    btn.addEventListener('click', () => handleChoice(choice));
    choicesEl.appendChild(btn);
  });
  updateHUD();
}

function handleChoice(choice) {
  state.traits.empathy = clamp(state.traits.empathy + choice.effect.empathy);
  state.traits.courage = clamp(state.traits.courage + choice.effect.courage);
  state.traits.awareness = clamp(state.traits.awareness + choice.effect.awareness);
  updateHUD();

  document.getElementById('feedback-text').textContent = choice.feedback;
  document.getElementById('feedback-box').classList.remove('hidden');
  document.getElementById('choices').innerHTML = '';
}

function nextScenario() {
  state.currentScenario++;
  if (state.currentScenario >= SCENARIOS.length) {
    showScreen('post-quiz');
    renderQuiz('post-quiz-questions', state.postAnswers);
  } else {
    renderScenario();
  }
}

function showResults() {
  state.preScore = scoreQuiz(state.preAnswers);
  state.postScore = scoreQuiz(state.postAnswers);

  const improvement = state.preScore === 0
    ? (state.postScore > 0 ? 100 : 0)
    : Math.round(((state.postScore - state.preScore) / state.preScore) * 100);

  const summary = document.getElementById('results-summary');
  summary.innerHTML = `
    <p>Pre-game assessment score: <span class="score-pill">${state.preScore}%</span></p>
    <p>Post-game assessment score: <span class="score-pill">${state.postScore}%</span></p>
    <p>Change in understanding: <span class="score-pill">${improvement >= 0 ? '+' : ''}${improvement}%</span></p>
  `;

  const traitSummary = document.getElementById('trait-summary');
  traitSummary.innerHTML = `
    <h3>Your Character Traits</h3>
    <p>Empathy: ${state.traits.empathy} / 100</p>
    <p>Courage: ${state.traits.courage} / 100</p>
    <p>Awareness: ${state.traits.awareness} / 100</p>
  `;

  showScreen('results');
}

function exportResults() {
  const rows = [
    ['Metric', 'Value'],
    ['Pre-Quiz Score (%)', state.preScore],
    ['Post-Quiz Score (%)', state.postScore],
    ['Empathy', state.traits.empathy],
    ['Courage', state.traits.courage],
    ['Awareness', state.traits.awareness]
  ];
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'bullyguard_results.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function resetGame() {
  state.preAnswers = [];
  state.postAnswers = [];
  state.currentScenario = 0;
  state.traits = { empathy: 50, courage: 50, awareness: 50 };
  showScreen('pre-quiz');
  renderQuiz('pre-quiz-questions', state.preAnswers);
}

document.getElementById('start-pre-quiz-submit').addEventListener('click', () => {
  showScreen('intro');
});

document.getElementById('start-game-btn').addEventListener('click', () => {
  showScreen('game');
  renderScenario();
});

document.getElementById('next-scenario-btn').addEventListener('click', nextScenario);

document.getElementById('post-quiz-submit').addEventListener('click', showResults);

document.getElementById('restart-btn').addEventListener('click', resetGame);

document.getElementById('export-btn').addEventListener('click', exportResults);

// Initialize
renderQuiz('pre-quiz-questions', state.preAnswers);
