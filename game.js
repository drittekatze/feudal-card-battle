// ===== Данные карт =====
const CARDS = [
  { id: 1, name: 'Ополченец', type: 'creature', cost: 1, atk: 1, hp: 1, icon: '🗡️', rarity: 'common' },
  { id: 2, name: 'Лучник', type: 'creature', cost: 2, atk: 2, hp: 1, icon: '🏹', rarity: 'common' },
  { id: 3, name: 'Рыцарь', type: 'creature', cost: 3, atk: 3, hp: 3, icon: '🛡️', rarity: 'common' },
  { id: 4, name: 'Тяжёлый рыцарь', type: 'creature', cost: 5, atk: 5, hp: 5, icon: '⚔️', rarity: 'rare' },
  { id: 5, name: 'Катапульта', type: 'siege', cost: 4, atk: 4, hp: 2, icon: '🪨', rarity: 'rare' },
  { id: 6, name: 'Таран', type: 'siege', cost: 3, atk: 3, hp: 4, icon: '🪵', rarity: 'common' },
  { id: 7, name: 'Огненный шар', type: 'spell', cost: 3, effect: { damage: 4 }, icon: '🔥', rarity: 'rare' },
  { id: 8, name: 'Лекарь', type: 'creature', cost: 2, atk: 1, hp: 3, effect: { heal: 2 }, icon: '🌿', rarity: 'common' },
  { id: 9, name: 'Наёмник', type: 'creature', cost: 2, atk: 3, hp: 1, icon: '🪓', rarity: 'common' },
  { id: 10, name: 'Дракон', type: 'creature', cost: 6, atk: 6, hp: 6, icon: '🐉', rarity: 'legendary' },
  { id: 11, name: 'Стрела', type: 'spell', cost: 1, effect: { damage: 2 }, icon: '🎯', rarity: 'common' },
  { id: 12, name: 'Крепость', type: 'creature', cost: 4, atk: 0, hp: 8, icon: '🏰', rarity: 'rare' },
];

const STORAGE_KEY = 'feudal_battle_profile_v1';

// ===== Профиль (коллекция, золото, статистика) =====
let profile = null;

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    gold: 500,
    wins: 0,
    losses: 0,
    collection: CARDS.reduce((acc, c) => {
      acc[c.id] = 1;
      return acc;
    }, {}),
  };
}

function saveProfile() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {}
}

// ===== Игровое состояние =====
let state = null;
let selectedAttacker = null;

function createPlayer(name, isAI = false) {
  return {
    name,
    isAI,
    hp: 30,
    gold: 1,
    maxGold: 1,
    deck: [],
    hand: [],
    board: [],
  };
}

function buildDeckFromCollection() {
  // Берём все карты из коллекции (по 1 копии каждой; можно дублировать)
  const deck = [];
  CARDS.forEach(c => {
    const count = profile.collection[c.id] || 0;
    for (let i = 0; i < count; i++) {
      deck.push({ ...c, instanceId: Math.random().toString(36).slice(2), currentHp: c.hp, hasAttacked: false });
    }
  });
  return deck;
}

function buildEnemyDeck() {
  const deck = [];
  CARDS.forEach(c => {
    deck.push({ ...c, instanceId: Math.random().toString(36).slice(2), currentHp: c.hp, hasAttacked: false });
    deck.push({ ...c, instanceId: Math.random().toString(36).slice(2), currentHp: c.hp, hasAttacked: false });
  });
  return shuffle(deck);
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
    card.hasAttacked = false;
    player.hand.push(card);
  }
}

function startGame() {
  selectedAttacker = null;
  const player = createPlayer('Вы');
  const enemy = createPlayer('Соперник', true);

  player.deck = shuffle(buildDeckFromCollection());
  enemy.deck = buildEnemyDeck();

  state = { player, enemy, turn: 'player', turnCount: 1, gameOver: false };

  drawCard(player, 4);
  drawCard(enemy, 4);

  document.getElementById('log').innerHTML = '';
  log('Битва начинается!');
  render();
}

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
    player.board.push({ ...card, hasAttacked: false });
    if (card.effect?.heal) {
      player.hp = Math.min(30, player.hp + card.effect.heal);
    }
  }
  log(`${player.name} разыгрывает «${card.name}»`);
  checkWin();
  render();
}

function applySpell(player, card) {
  const enemy = player === state.player ? state.enemy : state.player;
  if (card.effect?.damage) {
    enemy.hp = Math.max(0, enemy.hp - card.effect.damage);
    log(`«${card.name}» наносит ${card.effect.damage} урона!`);
  }
}

function checkWin() {
  if (state.player.hp <= 0 || state.enemy.hp <= 0) {
    state.gameOver = true;
    const win = state.enemy.hp <= 0;
    if (win) {
      profile.wins += 1;
      profile.gold += 50;
    } else {
      profile.losses += 1;
      profile.gold += 15;
    }
    saveProfile();

    document.getElementById('game-over-title').textContent = win ? 'Победа!' : 'Поражение';
    document.getElementById('game-over-text').textContent = win
      ? 'Ваш лорд одолел врага! +50 🪙'
      : 'Ваш лорд пал в бою... +15 🪙';
    document.getElementById('game-over').classList.remove('hidden');
  }
}

// ===== Атака =====
function selectAttacker(card) {
  if (state.turn !== 'player' || state.gameOver) return;
  if (card.hasAttacked || card.atk <= 0) return;

  selectedAttacker = selectedAttacker === card ? null : card;
  render();
}

function attackEnemyCreature(target) {
  if (!selectedAttacker) return;
  const attacker = selectedAttacker;

  target.currentHp -= attacker.atk;
  attacker.currentHp -= target.atk;
  attacker.hasAttacked = true;

  log(`${attacker.name} атакует ${target.name}`);

  if (target.currentHp <= 0) {
    state.enemy.board = state.enemy.board.filter(c => c !== target);
    log(`${target.name} погибает`);
  }
  if (attacker.currentHp <= 0) {
    state.player.board = state.player.board.filter(c => c !== attacker);
    log(`${attacker.name} погибает`);
  }

  selectedAttacker = null;
  render();
}

function attackEnemyLord() {
  if (!selectedAttacker) return;
  const attacker = selectedAttacker;

  state.enemy.hp = Math.max(0, state.enemy.hp - attacker.atk);
  attacker.hasAttacked = true;
  log(`${attacker.name} бьёт лорда на ${attacker.atk}`);

  selectedAttacker = null;
  checkWin();
  render();
}

// ===== Ход игрока =====
function endPlayerTurn() {
  if (state.gameOver || state.turn !== 'player') return;
  selectedAttacker = null;
  state.turn = 'enemy';
  log('Ход соперника...');
  render();
  setTimeout(enemyTurn, 600);
}

// ===== Ход ИИ (исправленный баланс) =====
function enemyTurn() {
  if (state.gameOver) return;
  const enemy = state.enemy;

  // Кто был на доске ДО хода — только они могут атаковать
  const readyToAttack = new Set(enemy.board);

  // Разыгрываем максимум 2 карты за ход
  let playedThisTurn = 0;
  const MAX_AI_PLAYS = 2;

  let playable = enemy.hand
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => enemy.gold >= c.cost)
    .sort((a, b) => b.c.cost - a.c.cost);

  while (playable.length > 0 && playedThisTurn < MAX_AI_PLAYS) {
    const { c } = playable[0];
    const idx = enemy.hand.findIndex(x => x === c);
    playCard(enemy, c, idx);
    playedThisTurn++;
    if (state.gameOver) return;

    playable = enemy.hand
      .map((c, i) => ({ c, i }))
      .filter(({ c }) => enemy.gold >= c.cost)
      .sort((a, b) => b.c.cost - a.c.cost);
  }

  // Атака: только существа, которые были на доске до хода
  readyToAttack.forEach(c => {
    if (enemy.board.includes(c) && c.atk > 0) {
      state.player.hp = Math.max(0, state.player.hp - c.atk);
      log(`${c.name} бьёт вашего лорда на ${c.atk}`);
    }
  });

  checkWin();
  if (state.gameOver) return;

  state.turn = 'player';
  state.turnCount++;
  state.player.maxGold = Math.min(10, state.player.maxGold + 1);
  state.enemy.maxGold = Math.min(10, state.enemy.maxGold + 1);
  state.player.gold = state.player.maxGold;
  state.enemy.gold = state.enemy.maxGold;

  state.player.board.forEach(c => { c.hasAttacked = false; });

  drawCard(state.player);
  log(`Ход ${state.turnCount}: ваш ход`);
  render();
}

// ===== Отрисовка =====
function render() {
  if (!state) return;
  const { player, enemy } = state;

  document.getElementById('enemy-hp').style.width = `${(enemy.hp / 30) * 100}%`;
  document.getElementById('enemy-hp-text').textContent = enemy.hp;
  document.getElementById('enemy-gold').textContent = enemy.gold;

  document.getElementById('player-hp').style.width = `${(player.hp / 30) * 100}%`;
  document.getElementById('player-hp-text').textContent = player.hp;
  document.getElementById('player-gold').textContent = player.gold;

  // Доска соперника
  const enemyBoard = document.getElementById('enemy-board');
  enemyBoard.innerHTML = '';
  enemy.board.forEach(c => enemyBoard.appendChild(renderBoardCard(c, 'enemy')));

  // Доска игрока
  const playerBoard = document.getElementById('player-board');
  playerBoard.innerHTML = '';
  player.board.forEach(c => playerBoard.appendChild(renderBoardCard(c, 'player')));

  // Рука
  const handEl = document.getElementById('player-hand');
  handEl.innerHTML = '';
  player.hand.forEach((card, idx) => handEl.appendChild(renderHandCard(card, idx)));

  // Кнопка хода
  const btn = document.getElementById('end-turn');
  btn.disabled = state.turn !== 'player' || state.gameOver;
  btn.style.opacity = btn.disabled ? 0.5 : 1;

  // Подсказка при выборе атакующего
  if (selectedAttacker) {
    const logEl = document.getElementById('log');
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = `Выберите цель для «${selectedAttacker.name}» (тап по врагу или лорду)`;
    logEl.appendChild(hint);
    logEl.scrollTop = logEl.scrollHeight;
  }
}

function renderBoardCard(card, owner) {
  const el = document.createElement('div');
  const isSelected = selectedAttacker === card;
  const canAct = owner === 'player' && !card.hasAttacked && card.atk > 0 && state.turn === 'player';

  el.className = `card played ${card.type}${isSelected ? ' attacked' : ''}${!canAct && owner === 'player' ? ' dim' : ''}`;
  el.innerHTML = `
    <div class="name">${card.name}</div>
    <div class="icon">${card.icon}</div>
    <div class="stats">
      <span class="atk">${card.atk ?? ''}</span>
      <span class="hp">${card.currentHp ?? ''}</span>
    </div>
  `;

  if (owner === 'player') {
    el.addEventListener('click', () => selectAttacker(card));
  } else {
    el.addEventListener('click', () => {
      if (selectedAttacker) attackEnemyCreature(card);
    });
  }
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
  while (el.children.length > 6) el.removeChild(el.firstChild);
}

// ===== Запуск =====
document.addEventListener('DOMContentLoaded', () => {
  profile = loadProfile();

  document.getElementById('end-turn').addEventListener('click', endPlayerTurn);
  document.getElementById('restart').addEventListener('click', () => {
    document.getElementById('game-over').classList.add('hidden');
    startGame();
  });

  document.querySelector('.hud.top .lord').addEventListener('click', () => {
    if (selectedAttacker) attackEnemyLord();
  });

  startGame();
});
