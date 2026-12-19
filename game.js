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

const RARITY_PRICE = {
  common: 50,
  rare: 150,
  epic: 300,
  legendary: 600,
};

const MAX_DECK_SIZE = 30;
const CHEST_PRICE = 100;
const STORAGE_KEY = 'feudal_battle_profile_v5';

let profile = null;
let state = null;
let selectedAttacker = null;

function createDefaultProfile() {
  const collection = {};
  const deck = [];
  CARDS.forEach(c => {
    collection[c.id] = 1;
    deck.push(c.id);
  });
  return { gold: 500, wins: 0, losses: 0, collection, deck };
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      const def = createDefaultProfile();

      if (typeof p.gold !== 'number' || isNaN(p.gold) || p.gold < 0) return def;
      if (!p.collection || Object.keys(p.collection).length === 0) p.collection = def.collection;
      if (!Array.isArray(p.deck) || p.deck.length === 0) p.deck = def.deck;

      p.deck = p.deck.filter(id => (p.collection[id] || 0) > 0);
      if (p.deck.length === 0) p.deck = def.deck;

      if (typeof p.wins !== 'number') p.wins = 0;
      if (typeof p.losses !== 'number') p.losses = 0;
      return p;
    }
  } catch (e) {}
  return createDefaultProfile();
}

function saveProfile() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {}
}

function createPlayer(name, isAI = false) {
  return { name, isAI, hp: 30, gold: 1, maxGold: 1, deck: [], hand: [], board: [] };
}

function buildDeckFromProfile() {
  const deck = [];
  const deckCounts = {};
  profile.deck.forEach(id => { deckCounts[id] = (deckCounts[id] || 0) + 1; });

  CARDS.forEach(c => {
    const owned = profile.collection[c.id] || 0;
    const wanted = deckCounts[c.id] || 0;
    const count = Math.min(owned, wanted);
    for (let i = 0; i < count; i++) {
      deck.push({ ...c, instanceId: Math.random().toString(36).slice(2), currentHp: c.hp, hasAttacked: false });
    }
  });

  if (deck.length === 0) {
    CARDS.forEach(c => {
      const count = profile.collection[c.id] || 0;
      for (let i = 0; i < count; i++) {
        deck.push({ ...c, instanceId: Math.random().toString(36).slice(2), currentHp: c.hp, hasAttacked: false });
      }
    });
  }

  if (deck.length === 0) {
    CARDS.slice(0, 6).forEach(c => {
      deck.push({ ...c, instanceId: Math.random().toString(36).slice(2), currentHp: c.hp, hasAttacked: false });
    });
  }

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

// ===== ЭКРАНЫ =====
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function showMenu() {
  document.getElementById('game-over').classList.add('hidden');
  state = null;
  selectedAttacker = null;
  updateMenuStats();
  showScreen('menu-screen');
}

function updateMenuStats() {
  document.getElementById('menu-gold').textContent = profile.gold;
  document.getElementById('menu-wins').textContent = profile.wins;
  document.getElementById('menu-losses').textContent = profile.losses;
  document.getElementById('menu-deck-count').textContent = profile.deck.length;
}

function startGame() {
  selectedAttacker = null;
  const player = createPlayer('Вы');
  const enemy = createPlayer('Соперник', true);
  player.deck = shuffle(buildDeckFromProfile());
  enemy.deck = buildEnemyDeck();
  state = { player, enemy, turn: 'player', turnCount: 1, gameOver: false };
  drawCard(player, 4);
  drawCard(enemy, 4);
  document.getElementById('log').innerHTML = '';
  showScreen('battle-screen');
  log('Битва начинается!');
  render();
}

function canPlay(player, card) { return player.gold >= card.cost; }

function playCard(player, card, index) {
  if (!canPlay(player, card)) return;
  player.gold -= card.cost;
  player.hand.splice(index, 1);

  if (card.type === 'spell') {
    applySpell(player, card);
  } else {
    player.board.push({ ...card, hasAttacked: false });
    if (card.effect?.heal) player.hp = Math.min(30, player.hp + card.effect.heal);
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
    if (win) { profile.wins += 1; profile.gold += 50; }
    else { profile.losses += 1; profile.gold += 15; }
    saveProfile();

    document.getElementById('game-over-title').textContent = win ? 'Победа!' : 'Поражение';
    document.getElementById('game-over-text').textContent = win
      ? `Ваш лорд одолел врага! +50 🪙 (всего: ${profile.gold})`
      : `Ваш лорд пал в бою... +15 🪙 (всего: ${profile.gold})`;
    document.getElementById('game-over').classList.remove('hidden');
  }
}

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

function endPlayerTurn() {
  if (state.gameOver || state.turn !== 'player') return;
  selectedAttacker = null;
  state.turn = 'enemy';
  log('Ход соперника...');
  render();
  setTimeout(enemyTurn, 600);
}

function enemyTurn() {
  if (state.gameOver) return;
  const enemy = state.enemy;
  const readyToAttack = new Set(enemy.board);

  let playedThisTurn = 0;
  const MAX_AI_PLAYS = 2;

  let playable = enemy.hand.map((c, i) => ({ c, i }))
    .filter(({ c }) => enemy.gold >= c.cost)
    .sort((a, b) => b.c.cost - a.c.cost);

  while (playable.length > 0 && playedThisTurn < MAX_AI_PLAYS) {
    const { c } = playable[0];
    const idx = enemy.hand.findIndex(x => x === c);
    playCard(enemy, c, idx);
    playedThisTurn++;
    if (state.gameOver) return;
    playable = enemy.hand.map((c, i) => ({ c, i }))
      .filter(({ c }) => enemy.gold >= c.cost)
      .sort((a, b) => b.c.cost - a.c.cost);
  }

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

function render() {
  if (!state) return;
  const { player, enemy } = state;
  document.getElementById('enemy-hp').style.width = `${(enemy.hp / 30) * 100}%`;
  document.getElementById('enemy-hp-text').textContent = enemy.hp;
  document.getElementById('enemy-gold').textContent = enemy.gold;
  document.getElementById('player-hp').style.width = `${(player.hp / 30) * 100}%`;
  document.getElementById('player-hp-text').textContent = player.hp;
  document.getElementById('player-gold').textContent = player.gold;

  const enemyBoard = document.getElementById('enemy-board');
  enemyBoard.innerHTML = '';
  enemy.board.forEach(c => enemyBoard.appendChild(renderBoardCard(c, 'enemy')));

  const playerBoard = document.getElementById('player-board');
  playerBoard.innerHTML = '';
  player.board.forEach(c => playerBoard.appendChild(renderBoardCard(c, 'player')));

  const handEl = document.getElementById('player-hand');
  handEl.innerHTML = '';
  player.hand.forEach((card, idx) => handEl.appendChild(renderHandCard(card, idx)));

  const btn = document.getElementById('end-turn');
  btn.disabled = state.turn !== 'player' || state.gameOver;
  btn.style.opacity = btn.disabled ? 0.5 : 1;

  const logEl = document.getElementById('log');
  if (selectedAttacker) {
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = `Выберите цель для «${selectedAttacker.name}» (тап по врагу или лорду)`;
    logEl.appendChild(hint);
    logEl.scrollTop = logEl.scrollHeight;
  } else if (state.turn === 'player' && !state.gameOver) {
    const canAttackNow = state.player.board.some(c => !c.hasAttacked && c.atk > 0);
    if (canAttackNow) {
      const hint = document.createElement('div');
      hint.className = 'hint';
      hint.textContent = '⚔️ Тапните по своему существу, затем по цели';
      logEl.appendChild(hint);
      logEl.scrollTop = logEl.scrollHeight;
    }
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
    el.addEventListener('click', () => { if (selectedAttacker) attackEnemyCreature(card); });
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
  while (el.children.length > 8) el.removeChild(el.firstChild);
}

function updateDeckCount() {
  const count = profile.deck.length;
  const modalCount = document.getElementById('deck-modal-count');
  if (modalCount) modalCount.textContent = count;
}

function openCollection() {
  document.getElementById('collection-modal').classList.remove('hidden');
  renderCollection();
}
function closeCollection() {
  document.getElementById('collection-modal').classList.add('hidden');
  updateMenuStats();
}

function renderCollection() {
  document.getElementById('collection-gold').textContent = profile.gold;
  const list = document.getElementById('collection-list');
  list.innerHTML = '';
  const chestBtn = document.getElementById('open-chest');
  chestBtn.disabled = profile.gold < CHEST_PRICE;

  CARDS.forEach(card => {
    const owned = profile.collection[card.id] || 0;
    const price = RARITY_PRICE[card.rarity] || 50;
    const canBuy = profile.gold >= price;
    const statsText = card.type === 'spell' ? `урон ${card.effect?.damage ?? 0}` : `${card.atk}/${card.hp}`;
    const item = document.createElement('div');
    item.className = 'collection-item';
    item.innerHTML = `
      <div class="icon">${card.icon}</div>
      <div class="info">
        <b>${card.name}</b>
        ${statsText} · стоимость ${card.cost} · у вас: ${owned}
        <div class="price">Цена: ${price} 🪙</div>
      </div>
      <button ${canBuy ? '' : 'disabled'}>Купить</button>
    `;
    item.querySelector('button').addEventListener('click', () => {
      if (profile.gold < price) return;
      profile.gold -= price;
      profile.collection[card.id] = (profile.collection[card.id] || 0) + 1;
      saveProfile();
      renderCollection();
    });
    list.appendChild(item);
  });
}

function openChest() {
  if (profile.gold < CHEST_PRICE) return;
  profile.gold -= CHEST_PRICE;
  const roll = Math.random();
  let rarity;
  if (roll < 0.6) rarity = 'common';
  else if (roll < 0.88) rarity = 'rare';
  else if (roll < 0.98) rarity = 'epic';
  else rarity = 'legendary';

  const pool = CARDS.filter(c => c.rarity === rarity);
  const card = pool[Math.floor(Math.random() * pool.length)];
  profile.collection[card.id] = (profile.collection[card.id] || 0) + 1;
  saveProfile();
  renderCollection();
  alert(`🎁 Вам выпал «${card.name}»!`);
}

function openDeck() {
  document.getElementById('deck-modal').classList.remove('hidden');
  renderDeck();
}
function closeDeck() {
  document.getElementById('deck-modal').classList.add('hidden');
  updateMenuStats();
}

function renderDeck() {
  updateDeckCount();
  const list = document.getElementById('deck-list');
  list.innerHTML = '';

  CARDS.forEach(card => {
    const owned = profile.collection[card.id] || 0;
    if (owned <= 0) return;
    const inDeck = profile.deck.filter(id => id === card.id).length;
    const canAdd = inDeck < owned && profile.deck.length < MAX_DECK_SIZE;
    const statsText = card.type === 'spell' ? `урон ${card.effect?.damage ?? 0}` : `${card.atk}/${card.hp}`;

    const item = document.createElement('div');
    item.className = 'collection-item';
    item.innerHTML = `
      <div class="icon">${card.icon}</div>
      <div class="info">
        <b>${card.name}</b>
        ${statsText} · стоимость ${card.cost}
        <div class="price">В колоде: ${inDeck} / есть: ${owned}</div>
      </div>
      <button class="deck-toggle ${inDeck > 0 ? 'in-deck' : ''}">${inDeck > 0 ? 'Убрать' : 'В колоду'}</button>
    `;
    const btn = item.querySelector('button');
    btn.disabled = !inDeck && !canAdd;

    btn.addEventListener('click', () => {
      if (inDeck > 0) {
        const idx = profile.deck.indexOf(card.id);
        if (idx !== -1) profile.deck.splice(idx, 1);
      } else if (canAdd) {
        profile.deck.push(card.id);
      }
      saveProfile();
      renderDeck();
    });
    list.appendChild(item);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  profile = loadProfile();

  document.getElementById('btn-battle').addEventListener('click', startGame);
  document.getElementById('btn-deck').addEventListener('click', openDeck);
  document.getElementById('btn-collection').addEventListener('click', openCollection);

  document.getElementById('btn-back-menu').addEventListener('click', showMenu);
  document.getElementById('to-menu').addEventListener('click', showMenu);

  document.getElementById('end-turn').addEventListener('click', endPlayerTurn);
  document.getElementById('restart').addEventListener('click', () => {
    document.getElementById('game-over').classList.add('hidden');
    startGame();
  });

  document.getElementById('close-collection').addEventListener('click', closeCollection);
  document.getElementById('open-chest').addEventListener('click', openChest);
  document.getElementById('close-deck').addEventListener('click', closeDeck);

  document.querySelector('.hud.top .lord').addEventListener('click', () => {
    if (selectedAttacker) attackEnemyLord();
  });

  showMenu();
});
