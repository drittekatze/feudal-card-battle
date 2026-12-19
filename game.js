// ===== Данные карт =====
const CARDS = [
  { id: 1, name: 'Ополченец', type: 'creature', cost: 1, atk: 1, hp: 1, icon: '🗡️' },
  { id: 2, name: 'Лучник', type: 'creature', cost: 2, atk: 2, hp: 1, icon: '🏹' },
  { id: 3, name: 'Рыцарь', type: 'creature', cost: 3, atk: 3, hp: 3, icon: '🛡️' },
  { id: 4, name: 'Тяжёлый рыцарь', type: 'creature', cost: 5, atk: 5, hp: 5, icon: '⚔️' },
  { id: 5, name: 'Катапульта', type: 'siege', cost: 4, atk: 4, hp: 2, icon: '🪨' },
  { id: 6, name: 'Таран', type: 'siege', cost: 3, atk: 3, hp: 4, icon: '🪵' },
  { id: 7, name: 'Огненный шар', type: 'spell', cost: 3, effect: { damage: 4 }, icon: '🔥' },
  { id: 8, name: 'Лекарь', type: 'creature', cost: 2, atk: 1, hp: 3, effect: { heal: 2 }, icon: '🌿' },
  { id: 9, name: 'Наёмник', type: 'creature', cost: 2, atk: 3, hp: 1, icon: '🪓' },
  { id: 10, name: 'Дракон', type: 'creature', cost: 6, atk: 6, hp: 6, icon: '🐉' },
  { id: 11, name: 'Стрела', type: 'spell', cost: 1, effect: { damage: 2 }, icon: '🎯' },
  { id: 12, name: 'Крепость', type: 'creature', cost: 4, atk: 0, hp: 8, icon: '🏰' },
];

// ===== Игровое состояние =====
let state = null;

function createPlayer(name, isAI = false) {
  return {
    name,
    isAI,
    hp: 30,
    gold: 1,
    maxGold: 1,
    deck: shuffle([...CARDS, ...CARDS]),
    hand: [],
    board: [],
  };
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function drawCard(player, n = 1) {
  for (let i = 0; i < n; i++) {
    if (player.deck.length === 0) break;
    const card = player.deck.pop();
    card.instanceId = Math.random().toString(36).slice(2);
    card.currentHp = card.hp;
    player.hand.push(card);
  }
}

function startGame() {
  const player = createPlayer('Вы');
  const enemy = createPlayer('Соперник', true);

  state = {
    player,
    enemy,
    turn: 'player',
    turnCount: 1,
    gameOver: false,
  };

  // Стартовая раздача
  drawCard(player, 4);
  drawCard(enemy, 4);

  log('Битва начинается!');
  render();
}

// ===== Логика хода =====
function canPlay(player, card) {
  return player.gold >= card.cost;
}

function playCard(player, card, index) {
  if (!canPlay(player, card)) return;

  player.gold -= card.cost;
  player.hand.splice(index, 1);

  if (card.type === 'spell') {
    applySpell(player, card);
  } else {
    player.board.push({ ...card });
  }

  log(`${player.name} разыгрывает «${card.name}»`);
  render();
}

function applySpell(player, card) {
  const enemy = player === state.player ? state.enemy : state.player;
  if (card.effect?.damage) {
    enemy.hp = Math.max(0, enemy.hp - card.effect.damage);
    log(`«${card.name}» наносит ${card.effect.damage} урона!`);
  }
  if (card.effect?.heal) {
    player.hp = Math.min(30, player.hp + card.effect.heal);
  }
  checkWin();
}

// ===== Атака =====
function attackCreature(attacker, target) {
  target.currentHp -= attacker.atk;
  log(`${attacker.name} атакует ${target.name}`);
  if (target.currentHp <= 0) {
    const owner = state.player.board.includes(target) ? state.player : state.enemy;
    owner.board = owner.board.filter(c => c !== target);
    log(`${target.name} погибает`);
  }
  render();
}

function attackLord(attacker, defender) {
  defender.hp = Math.max(0, defender.hp - attacker.atk);
  log(`${attacker.name} бьёт лорда на ${attacker.atk}`);
  checkWin();
}

function checkWin() {
  if (state.player.hp <= 0 || state.enemy.hp <= 0) {
    state.gameOver = true;
    const win = state.enemy.hp <= 0;
    document.getElementById('game-over-title').textContent = win ? 'Победа!' : 'Поражение';
    document.getElementById('game-over-text').textContent = win
      ? 'Ваш лорд одолел врага!'
      : 'Ваш лорд пал в бою...';
    document.getElementById('game-over').classList.remove('hidden');
    render();
  }
}

// ===== Ход игрока =====
function endPlayerTurn() {
  if (state.gameOver) return;
  state.turn = 'enemy';
  log('Ход соперника...');
  render();
  setTimeout(enemyTurn, 600);
}

function enemyTurn() {
  if (state.gameOver) return;
  const enemy = state.enemy;

  // 1. Сыграть доступные карты (самые дорогие первыми)
  let playable = enemy.hand
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => enemy.gold >= c.cost)
    .sort((a, b) => b.c.cost - a.c.cost);

  while (playable.length > 0) {
    const { c, i } = playable[0];
    const idx = enemy.hand.findIndex(x => x === c);
    playCard(enemy, c, idx);
    playable = enemy.hand
      .map((c, i) => ({ c, i }))
      .filter(({ c }) => enemy.gold >= c.cost)
      .sort((a, b) => b.c.cost - a.c.cost);
  }

  // 2. Атаковать: существа бьют лорда игрока
  enemy.board.forEach(c => {
    if (c.atk > 0) attackLord(c, state.player);
  });

  checkWin();
  if (state.gameOver) return;

  // 3. Передать ход игроку
  state.turn = 'player';
  state.turnCount++;
  state.player.maxGold = Math.min(10, state.player.maxGold + 1);
  state.enemy.maxGold = Math.min(10, state.enemy.maxGold + 1);
  state.player.gold = state.player.maxGold;
  state.enemy.gold = state.enemy.maxGold;
  drawCard(state.player);
  log(`Ход ${state.turnCount}: ваш ход`);
  render();
}

// ===== Отрисовка =====
function render() {
  if (!state) return;
  const { player, enemy } = state;

  // HP и золото
  document.getElementById('enemy-hp').style.width = `${(enemy.hp / 30) * 100}%`;
  document.getElementById('enemy-hp-text').textContent = enemy.hp;
  document.getElementById('enemy-gold').textContent = enemy.gold;

  document.getElementById('player-hp').style.width = `${(player.hp / 30) * 100}%`;
  document.getElementById('player-hp-text').textContent = player.hp;
  document.getElementById('player-gold').textContent = player.gold;

  // Доска соперника
  const enemyBoard = document.getElementById('enemy-board');
  enemyBoard.innerHTML = '';
  enemy.board.forEach(c => enemyBoard.appendChild(renderBoardCard(c)));

  // Доска игрока
  const playerBoard = document.getElementById('player-board');
  playerBoard.innerHTML = '';
  player.board.forEach(c => playerBoard.appendChild(renderBoardCard(c)));

  // Рука игрока
  const handEl = document.getElementById('player-hand');
  handEl.innerHTML = '';
  player.hand.forEach((card, idx) => {
    const el = renderHandCard(card, idx);
    handEl.appendChild(el);
  });

  // Кнопка хода
  const btn = document.getElementById('end-turn');
  btn.disabled = state.turn !== 'player' || state.gameOver;
  btn.style.opacity = btn.disabled ? 0.5 : 1;
}

function renderBoardCard(card) {
  const el = document.createElement('div');
  el.className = `card played ${card.type}`;
  el.innerHTML = `
    <div class="name">${card.name}</div>
    <div class="icon">${card.icon}</div>
    <div class="stats">
      <span class="atk">${card.atk ?? ''}</span>
      <span class="hp">${card.currentHp ?? ''}</span>
    </div>
  `;
  return el;
}

function renderHandCard(card, idx) {
  const el = document.createElement('div');
  const playable = state.turn === 'player' && canPlay(state.player, card) && !state.gameOver;
  el.className = `card ${card.type} ${playable ? '' : 'dim'}`;
  el.innerHTML = `
    <div class="cost">${card.cost}</div>
    <div class="name">${card.name}</div>
    <div class="icon">${card.icon}</div>
    <div class="stats">
      <span class="atk">${card.atk ?? ''}</span>
      <span class="hp">${card.hp ?? ''}</span>
    </div>
  `;
  el.addEventListener('click', () => {
    if (state.turn !== 'player' || state.gameOver) return;
    playCard(state.player, card, idx);
  });
  return el;
}

function log(msg) {
  const el = document.getElementById('log');
  if (!el) return;
  const line = document.createElement('div');
  line.textContent = msg;
  el.appendChild(line);
  el.scrollTop = el.scrollHeight;
  while (el.children.length > 5) el.removeChild(el.firstChild);
}

// ===== Запуск =====
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('end-turn').addEventListener('click', endPlayerTurn);
  document.getElementById('restart').addEventListener('click', () => {
    document.getElementById('game-over').classList.add('hidden');
    document.getElementById('log').innerHTML = '';
    startGame();
  });
  startGame();
});
