const playerHpEl = document.getElementById('playerHp');
const pointsEl = document.getElementById('points');
const enemyLevelEl = document.getElementById('enemyLevel');
const enemyHpEl = document.getElementById('enemyHp');
const enemyMaxHpEl = document.getElementById('enemyMaxHp');
const questionTextEl = document.getElementById('questionText');
const answerForm = document.getElementById('answerForm');
const answerInput = document.getElementById('answerInput');
const startBtn = document.getElementById('startBtn');
const logList = document.getElementById('logList');

const state = {
  started: false,
  playerHp: 30,
  points: 0,
  enemyLevel: 1,
  enemyHp: 20,
  enemyMaxHp: 20,
  currentAnswer: null,
};

function addLog(message, kind = '') {
  const li = document.createElement('li');
  li.textContent = message;
  if (kind) li.classList.add(kind);
  logList.prepend(li);
}

function render() {
  playerHpEl.textContent = state.playerHp;
  pointsEl.textContent = state.points;
  enemyLevelEl.textContent = state.enemyLevel;
  enemyHpEl.textContent = state.enemyHp;
  enemyMaxHpEl.textContent = state.enemyMaxHp;
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeQuestion() {
  const max = 10 + state.enemyLevel * 2;
  const a = randomInt(0, max);
  const b = randomInt(0, max);
  const op = Math.random() < 0.5 ? '+' : '-';
  state.currentAnswer = op === '+' ? a + b : a - b;
  questionTextEl.textContent = `${a} ${op} ${b} = ?`;
}

function enemyAttack() {
  const dmg = randomInt(2, 5 + state.enemyLevel);
  state.playerHp = Math.max(0, state.playerHp - dmg);
  addLog(`不正解！敵の攻撃 ${dmg} ダメージ`, 'bad');
  if (state.playerHp === 0) {
    state.started = false;
    questionTextEl.textContent = 'ゲームオーバー！スタートで再挑戦';
    addLog('あなたは倒された…', 'bad');
  }
}

function levelUpEnemy() {
  state.enemyLevel += 1;
  state.enemyMaxHp = 20 + state.enemyLevel * 8;
  state.enemyHp = state.enemyMaxHp;
  addLog(`敵を撃破！次はLv.${state.enemyLevel} が登場`, 'good');
}

function onCorrect() {
  const dmg = randomInt(4, 8) + Math.floor(state.enemyLevel / 2);
  const gain = randomInt(5, 10);
  state.enemyHp = Math.max(0, state.enemyHp - dmg);
  state.points += gain;
  addLog(`正解！敵に ${dmg} ダメージ / +${gain} pt`, 'good');

  if (state.enemyHp === 0) {
    levelUpEnemy();
  }
}

function startGame() {
  state.started = true;
  state.playerHp = 30;
  state.points = 0;
  state.enemyLevel = 1;
  state.enemyMaxHp = 20;
  state.enemyHp = 20;
  logList.innerHTML = '';
  addLog('ゲーム開始！');
  makeQuestion();
  render();
  answerInput.focus();
}

startBtn.addEventListener('click', startGame);

answerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!state.started || state.playerHp <= 0) return;

  const answer = Number(answerInput.value);
  answerInput.value = '';

  if (!Number.isFinite(answer)) return;

  if (answer === state.currentAnswer) {
    onCorrect();
  } else {
    enemyAttack();
  }

  if (state.started && state.playerHp > 0) {
    makeQuestion();
  }

  render();
});

render();
