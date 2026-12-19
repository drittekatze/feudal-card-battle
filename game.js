const CARDS = [
  // ===== ТИР I =====
  { id: 1, name: 'Ополченец', type: 'creature', cost: 1, atk: 1, hp: 1, icon: '🗡️', rarity: 'common', tier: 1, shop: true },
  { id: 2, name: 'Лучник', type: 'creature', cost: 2, atk: 2, hp: 1, icon: '🏹', rarity: 'common', tier: 1, shop: true },
  { id: 11, name: 'Стрела', type: 'spell', cost: 1, effect: { damage: 2 }, icon: '🎯', rarity: 'common', tier: 1, shop: true },

  // ===== ТИР II =====
  { id: 3, name: 'Рыцарь', type: 'creature', cost: 3, atk: 3, hp: 3, icon: '🛡️', rarity: 'common', tier: 2, shop: true },
  { id: 6, name: 'Таран', type: 'siege', cost: 3, atk: 3, hp: 4, icon: '🪵', rarity: 'common', tier: 2, shop: true },
  { id: 8, name: 'Лекарь', type: 'creature', cost: 2, atk: 1, hp: 3, effect: { heal: 2 }, icon: '🌿', rarity: 'common', tier: 2, shop: true },
  { id: 9, name: 'Наёмник', type: 'creature', cost: 2, atk: 3, hp: 1, icon: '🪓', rarity: 'common', tier: 2, shop: true },

  // ===== ТИР III =====
  { id: 5, name: 'Катапульта', type: 'siege', cost: 4, atk: 4, hp: 2, icon: '🪨', rarity: 'rare', tier: 3, shop: true },
  { id: 7, name: 'Огненный шар', type: 'spell', cost: 3, effect: { damage: 4 }, icon: '🔥', rarity: 'rare', tier: 3, shop: true },
  { id: 12, name: 'Крепость', type: 'creature', cost: 4, atk: 0, hp: 8, icon: '🏰', rarity: 'rare', tier: 3, shop: true },

  // ===== ТИР IV =====
  { id: 4, name: 'Тяжёлый рыцарь', type: 'creature', cost: 5, atk: 5, hp: 5, icon: '⚔️', rarity: 'rare', tier: 4, shop: true },

  // ===== ТИР V (сундуки) =====
  { id: 10, name: 'Дракон', type: 'creature', cost: 6, atk: 6, hp: 6, icon: '🐉', rarity: 'legendary', tier: 5, shop: false },

  // ===== НОВЫЕ КАРТЫ (сундуки) =====
  { id: 13, name: 'Паладин', type: 'creature', cost: 5, atk: 4, hp: 6, effect: { heal: 3 }, icon: '✝️', rarity: 'epic', tier: 4, shop: false },
  { id: 14, name: 'Королевский гвардеец', type: 'creature', cost: 4, atk: 4, hp: 4, icon: '💂', rarity: 'rare', tier: 3, shop: false },
  { id: 15, name: 'Осадная башня', type: 'siege', cost: 5, atk: 5, hp: 6, icon: '🗼', rarity: 'epic', tier: 4, shop: false },
  { id: 16, name: 'Арбалетчик', type: 'creature', cost: 2, atk: 3, hp: 1, icon: '🎯', rarity: 'common', tier: 2, shop: false },
  { id: 17, name: 'Боевой маг', type: 'creature', cost: 4, atk: 3, hp: 3, effect: { damageEnemy: 2 }, icon: '🧙', rarity: 'epic', tier: 4, shop: false },
  { id: 18, name: 'Тёмный жрец', type: 'creature', cost: 3, atk: 2, hp: 4, effect: { heal: 2 }, icon: '🕯️', rarity: 'rare', tier: 3, shop: false },
  { id: 19, name: 'Всадник', type: 'creature', cost: 4, atk: 5, hp: 3, icon: '🐎', rarity: 'rare', tier: 3, shop: false },
  { id: 20, name: 'Баллиста', type: 'siege', cost: 3, atk: 4, hp: 2, icon: '🏹', rarity: 'common', tier: 2, shop: false },
  { id: 21, name: 'Грифон', type: 'creature', cost: 5, atk: 5, hp: 4, icon: '🦅', rarity: 'epic', tier: 4, shop: false },
  { id: 22, name: 'Молния', type: 'spell', cost: 4, effect: { damage: 6 }, icon: '⚡', rarity: 'epic', tier: 4, shop: false },
  { id: 23, name: 'Землетрясение', type: 'spell', cost: 5, effect: { damage: 8 }, icon: '🌋', rarity: 'legendary', tier: 5, shop: false },
  { id: 24, name: 'Король', type: 'creature', cost: 7, atk: 7, hp: 8, effect: { heal: 4 }, icon: '👑', rarity: 'legendary', tier: 5, shop: false },
  { id: 25, name: 'Титан', type: 'creature', cost: 8, atk: 8, hp: 10, icon: '🗿', rarity: 'legendary', tier: 5, shop: false },
  { id: 26, name: 'Щит веры', type: 'spell', cost: 2, effect: { heal: 4 }, icon: '🛡️', rarity: 'rare', tier: 3, shop: false },
];

const RARITY_PRICE = { common: 50, rare: 150, epic: 300, legendary: 600 };
const TIER_LABEL = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' };
const MAX_DECK_SIZE = 30;
const CHEST_PRICE = 100;
const MAX_LEVEL = 5;
const STORAGE_KEY = 'feudal_battle_profile_v8';

let profile = null;
let state = null;
let selectedAttacker = null;

// ===== Требуемое количество дубликатов для повышения с текущего уровня =====
// Уровень 1 → 2: 5 копий, 2 → 3: 10, 3 → 4: 20, 4 → 5: 40
function upgradeCost(level) {
  return 5 * Math.pow(2, level - 1);
}

function createDefaultProfile() {
  const collection = {};
  const deck = [];
  const levels = {};
  CARDS.forEach(c => {
    if (c.shop) {
      collection[c.id] = 1;
      deck.push(c.id);
      levels[c.id] = 1;
    }
  });
  return { gold: 500, wins: 0, losses: 0, collection, deck, levels };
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
      if (!p.levels) p.levels = {};
      CARDS.forEach(c => {
        if (!p.levels[c.id]) p.levels[c.id] = 1;
        if (p.levels[c.id] > MAX_LEVEL) p.levels[c.id] = MAX_LEVEL;
      });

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
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(profile)); } catch (e) {}
}

// ===== Характеристики с учётом уровня (×1.25 за уровень) =====
function getCardStats(card) {
  const lvl = (profile.levels && profile.levels[card.id]) || 1;
  const mult = Math.pow(1.25, lvl - 1);

  if (card.type === 'spell') {
    const eff = {};
    if (card.effect) {
      for (const [k, v] of Object.entries(card.effect)) {
        eff[k] = Math.max(1, Math.round(v * mult));
      }
    }
    return { ...card, effect: eff, level: lvl };
  }

  return {
    ...card,
    atk: card.atk ? Math.max(1, Math.round(card.atk * mult)) : 0,
    hp: card.hp ? Math.max(1, Math.round(card.hp * mult)) : 0,
    effect: card.effect ? (() => {
      const eff = {};
      for (const [k, v] of Object.entries(card.effect)) {
        eff[k] = Math.max(1, Math.round(v * mult));
      }
      return eff;
    })() : undefined,
    level: lvl,
  };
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
    const stats = getCardStats(c);
    for (let i = 0; i < count; i++) {
      deck.push({ ...stats, instanceId: Math.random().toString(36).slice(2), currentHp: stats.hp, hasAttacked: false });
    }
  });

  if (deck.length === 0) {
    CARDS.filter(c => c.shop).forEach(c => {
      const stats = getCardStats(c);
      deck.push({ ...stats, instanceId: Math.random().toString(36).slice(2), currentHp: stats.hp, hasAttacked: false });
    });
  }
  if (deck.length === 0) {
    CARDS.slice(0, 6).forEach(c => {
      const stats = getCardStats(c);
      deck.push({ ...stats, instanceId: Math.random().toString(36).slice(2), currentHp: stats.hp, hasAttacked: false });
    });
  }
  return deck;
}

function buildEnemyDeck() {
  const deck = [];
  CARDS.forEach(c => {
    const lvl = Math.random() < 0.25 ? 2 : 1;
    const mult = Math.pow(1.25, lvl - 1);
    let stats;
    if (c.type === 'spell') {
      const eff = {};
      if (c.effect) for (const [k, v] of Object.entries(c.effect)) eff[k] = Math.max(1, Math.round(v * mult));
      stats = { ...c, effect: eff, level: lvl };
    } else {
      stats = {
        ...c,
        atk: c.atk ? Math.max(1, Math.round(c.atk * mult)) : 0,
        hp: c.hp ? Math.max(1, Math.round(c.hp * mult)) : 0,
        effect: c.effect ? Object.fromEntries(Object.entries(c.effect).map(([k, v]) => [k, Math.max(1, Math.round(v * mult))])) : undefined,
        level: lvl,
      };
    }
    deck.push({ ...stats, instanceId: Math.random().toString(36).slice(2), currentHp: stats.hp, hasAttacked: false });
    deck.push({ ...stats, instanceId: Math.random().toString(36).slice(2), currentHp: stats.hp, hasAttacked: false });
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

// ===== Экраны =====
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
    if (card.effect?.damageEnemy) {
      const enemy = player === state.player ? state.enemy : state.player;
      enemy.hp = Math.max(0, enemy.hp - card.effect.damageEnemy);
      log(`«${card.name}» наносит ${card.effect.damageEnemy} урона при выходе!`);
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
  if (card.effect?.heal) {
    player.hp = Math.min(30, player.hp + card.effect.heal);
    log(`«${card.name}» лечит на ${card.effect.heal}!`);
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
  const lvl = card.level || 1;
  el.className = `card played tier-${card.tier} ${card.type}${isSelected ? ' attacked' : ''}${!canAct && owner === 'player' ? ' dim' : ''}`;
  el.innerHTML = `
    <div class="tier-badge">${TIER_LABEL[card.tier]}</div>
    ${lvl > 1 ? `<div class="level-stars">★${lvl}</div>` : ''}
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
  const lvl = card.level || 1;
  el.className = `card tier-${card.tier} ${card.type} ${playable ? '' : 'dim'}`;
  el.innerHTML = `
    <div class="cost">${card.cost}</div>
    <div class="tier-badge">${TIER_LABEL[card.tier]}</div>
    ${lvl > 1 ? `<div class="level-stars">★${lvl}</div>` : ''}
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

// ===== Коллекция =====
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

  const sorted = [...CARDS].sort((a, b) => a.tier - b.tier || a.cost - b.cost);

  sorted.forEach(card => {
    const owned = profile.collection[card.id] || 0;
    const price = RARITY_PRICE[card.rarity] || 50;
    const lvl = profile.levels[card.id] || 1;
    const stats = getCardStats(card);
    const statsText = card.type === 'spell'
      ? `эффект ${stats.effect?.damage ?? stats.effect?.heal ?? 0}`
      : `${stats.atk}/${stats.hp}`;

    const inDeck = profile.deck.filter(id => id === card.id).length;
    const freeCopies = owned - inDeck;
    const need = lvl < MAX_LEVEL ? upgradeCost(lvl) : 0;
    const canUpgrade = lvl < MAX_LEVEL && freeCopies >= need;
    const canBuy = profile.gold >= price && card.shop;

    const item = document.createElement('div');
    item.className = 'collection-item';
    item.innerHTML = `
      <div class="icon">${card.icon}</div>
      <div class="info">
        <b>${card.name}
          <span class="tier-tag">Тир ${TIER_LABEL[card.tier]}</span>
          <span class="level-tag">★${lvl}</span>
          ${card.shop ? '' : '<span class="chest-only-tag">Сундук</span>'}
        </b>
        ${statsText} · стоимость ${card.cost} · у вас: ${owned}
        <div class="price">${card.shop ? `Цена: ${price} 🪙` : 'Только из сундука'}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:4px;">
        ${card.shop ? `<button class="buy-btn" ${canBuy ? '' : 'disabled'}>Купить</button>` : '<button disabled>🔒</button>'}
        <button class="upgrade-btn" ${canUpgrade ? '' : 'disabled'}>
          ${lvl >= MAX_LEVEL ? 'Макс.' : `Улучшить (${freeCopies}/${need})`}
        </button>
      </div>
    `;

    if (card.shop) {
      item.querySelector('.buy-btn').addEventListener('click', () => {
        if (profile.gold < price) return;
        profile.gold -= price;
        profile.collection[card.id] = (profile.collection[card.id] || 0) + 1;
        saveProfile();
        renderCollection();
      });
    }

    item.querySelector('.upgrade-btn').addEventListener('click', () => {
      if (!canUpgrade) return;
      profile.collection[card.id] -= need;
      profile.levels[card.id] = lvl + 1;
      saveProfile();
      renderCollection();
    });

    list.appendChild(item);
  });
}

// ===== Сундук =====
function openChest() {
  if (profile.gold < CHEST_PRICE) return;
  profile.gold -= CHEST_PRICE;

  const pool = CARDS.map(c => {
    let weight = 1;
    if (c.rarity === 'common') weight = 10;
    else if (c.rarity === 'rare') weight = 4;
    else if (c.rarity === 'epic') weight = 1.5;
    else if (c.rarity === 'legendary') weight = 0.5;
    weight /= c.tier;
    return { card: c, weight };
  });

  const total = pool.reduce((s, x) => s + x.weight, 0);
  let r = Math.random() * total;
  let chosen = pool[0].card;
  for (const x of pool) {
    r -= x.weight;
    if (r <= 0) { chosen = x.card; break; }
  }

  profile.collection[chosen.id] = (profile.collection[chosen.id] || 0) + 1;
  saveProfile();
  renderCollection();
  showChestResult(chosen);
}

function showChestResult(card) {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-box">
      <h2>🎁 Из сундука</h2>
      <div style="font-size:48px;margin:8px 0">${card.icon}</div>
      <p><b>${card.name}</b></p>
      <p>Тир ${TIER_LABEL[card.tier]} · ${card.rarity}</p>
      <p style="font-size:12px;opacity:0.7">Дубликаты идут на прокачку ★ (до 5)</p>
      <button class="end-turn">Отлично!</button>
    </div>
  `;
  document.body.appendChild(modal);
  modal.querySelector('button').addEventListener('click', () => modal.remove());
}

// ===== Колода =====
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

  const sorted = [...CARDS].sort((a, b) => a.tier - b.tier || a.cost - b.cost);

  sorted.forEach(card => {
    const owned = profile.collection[card.id] || 0;
    if (owned <= 0) return;
    const inDeck = profile.deck.filter(id => id === card.id).length;
    const canAdd = inDeck < owned && profile.deck.length < MAX_DECK_SIZE;
    const lvl = profile.levels[card.id] || 1;
    const stats = getCardStats(card);
    const statsText = card.type === 'spell'
      ? `эффект ${stats.effect?.damage ?? stats.effect?.heal ?? 0}`
      : `${stats.atk}/${stats.hp}`;

    const item = document.createElement('div');
    item.className = 'collection-item';
    item.innerHTML = `
      <div class="icon">${card.icon}</div>
      <div class="info">
        <b>${card.name}
          <span class="tier-tag">Тир ${TIER_LABEL[card.tier]}</span>
          <span class="level-tag">★${lvl}</span>
        </b>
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
