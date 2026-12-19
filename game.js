const CARDS = [
  // ТИР I
  { id: 1, name: 'Ополченец', type: 'creature', cost: 1, atk: 1, hp: 1, icon: '🗡️', rarity: 'common', tier: 1, shop: true },
  { id: 2, name: 'Лучник', type: 'creature', cost: 2, atk: 2, hp: 1, icon: '🏹', rarity: 'common', tier: 1, shop: true },
  { id: 11, name: 'Стрела', type: 'spell', cost: 1, effect: { damage: 2 }, icon: '🎯', rarity: 'common', tier: 1, shop: true },
  // ТИР II
  { id: 3, name: 'Рыцарь', type: 'creature', cost: 3, atk: 3, hp: 3, icon: '🛡️', rarity: 'common', tier: 2, shop: true },
  { id: 6, name: 'Таран', type: 'siege', cost: 3, atk: 3, hp: 4, icon: '🪵', rarity: 'common', tier: 2, shop: true },
  { id: 8, name: 'Лекарь', type: 'creature', cost: 2, atk: 1, hp: 3, effect: { heal: 2 }, icon: '🌿', rarity: 'common', tier: 2, shop: true },
  { id: 9, name: 'Наёмник', type: 'creature', cost: 2, atk: 3, hp: 1, icon: '🪓', rarity: 'common', tier: 2, shop: true },
  // ТИР III
  { id: 5, name: 'Катапульта', type: 'siege', cost: 4, atk: 4, hp: 2, icon: '🪨', rarity: 'rare', tier: 3, shop: true },
  { id: 7, name: 'Огненный шар', type: 'spell', cost: 3, effect: { damage: 4 }, icon: '🔥', rarity: 'rare', tier: 3, shop: true },
  { id: 12, name: 'Крепость', type: 'creature', cost: 4, atk: 0, hp: 8, taunt: true, icon: '🏰', rarity: 'rare', tier: 3, shop: true },
  // ТИР IV
  { id: 4, name: 'Тяжёлый рыцарь', type: 'creature', cost: 5, atk: 5, hp: 5, icon: '⚔️', rarity: 'rare', tier: 4, shop: true },
  // ТИР V
  { id: 10, name: 'Дракон', type: 'creature', cost: 6, atk: 6, hp: 6, icon: '🐉', rarity: 'legendary', tier: 5, shop: false },
  // НОВЫЕ (сундуки)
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
const CHESTS = {
  1: { price: 100, guarantee: null, name: 'Обычный' },
  2: { price: 300, guarantee: 'rare', name: 'Золотой' },
  3: { price: 800, guarantee: 'epic', name: 'Алмазный' },
};
const TIER_LABEL = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' };
const MAX_DECK_SIZE = 30;
const MAX_LEVEL = 5;
const STORAGE_KEY = 'feudal_battle_profile_v10';

let profile = null;
let state = null;
let selectedAttacker = null;
let selectedSpell = null;

function upgradeCost(level) { return 5 * Math.pow(2, level - 1); }

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function makeDailyQuests() {
  return [
    { id: 'wins', title: 'Победи в 2 боях', desc: 'Одержи 2 победы', target: 2, progress: 0, reward: 80, claimed: false },
    { id: 'plays', title: 'Разыграй 15 карт', desc: 'Сыграй 15 карт за день', target: 15, progress: 0, reward: 60, claimed: false },
    { id: 'chest', title: 'Открой 1 сундук', desc: 'Открой любой сундук', target: 1, progress: 0, reward: 50, claimed: false },
  ];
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
  return {
    gold: 500,
    wins: 0,
    losses: 0,
    collection,
    deck,
    levels,
    dailyDate: todayStr(),
    dailyClaimed: false,
    quests: makeDailyQuests(),
  };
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

      if (p.dailyDate !== todayStr()) {
        p.dailyDate = todayStr();
        p.dailyClaimed = false;
        p.quests = makeDailyQuests();
      }
      if (!Array.isArray(p.quests)) p.quests = makeDailyQuests();
      return p;
    }
  } catch (e) {}
  return createDefaultProfile();
}

function saveProfile() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(profile)); } catch (e) {}
}

function questProgress(id, n = 1) {
  const q = profile.quests.find(x => x.id === id);
  if (q && !q.claimed) {
    q.progress = Math.min(q.target, q.progress + n);
    saveProfile();
  }
}

// ===== Характеристики с учётом уровня =====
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

  const eff = card.effect ? Object.fromEntries(
    Object.entries(card.effect).map(([k, v]) => [k, Math.max(1, Math.round(v * mult))])
  ) : undefined;

  return {
    ...card,
    atk: card.atk ? Math.max(1, Math.round(card.atk * mult)) : 0,
    hp: card.hp ? Math.max(1, Math.round(card.hp * mult)) : 0,
    effect: eff,
    level: lvl,
  };
}

function makeBattleCard(baseId, levelOverride) {
  const base = CARDS.find(c => c.id === baseId);
  if (!base) return null;
  const lvl = levelOverride || (profile.levels && profile.levels[baseId]) || 1;
  const mult = Math.pow(1.25, lvl - 1);
  const eff = base.effect ? Object.fromEntries(
    Object.entries(base.effect).map(([k, v]) => [k, Math.max(1, Math.round(v * mult))])
  ) : undefined;
  const atk = base.atk ? Math.max(1, Math.round(base.atk * mult)) : 0;
  const hp = base.hp ? Math.max(1, Math.round(base.hp * mult)) : 0;

  return {
    ...base,
    baseId: base.id,
    atk,
    hp,
    currentHp: hp,
    effect: eff,
    level: lvl,
    instanceId: Math.random().toString(36).slice(2),
    hasAttacked: false,
  };
}

function cardDescription(card) {
  const parts = [];
  if (card.taunt) parts.push('🛡️ Щит: пока стоит, лорд не получает урон.');
  if (card.effect?.heal) parts.push(`Лечит лорда на ${card.effect.heal} при выходе.`);
  if (card.effect?.damage) parts.push(`Наносит ${card.effect.damage} урона цели.`);
  if (card.effect?.damageEnemy) parts.push(`При выходе наносит ${card.effect.damageEnemy} урона врагу.`);
  if (card.type === 'spell') parts.push('Заклинание: выберите цель после розыгрыша.');
  return parts.join(' ') || 'Обычная карта.';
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
      const bc = makeBattleCard(c.id);
      if (bc) deck.push(bc);
    }
  });

  if (deck.length === 0) {
    CARDS.filter(c => c.shop).forEach(c => {
      const bc = makeBattleCard(c.id);
      if (bc) deck.push(bc);
    });
  }
  return deck;
}

function buildEnemyDeck() {
  const deck = [];
  CARDS.forEach(c => {
    const lvl = Math.random() < 0.25 ? 2 : 1;
    const bc1 = makeBattleCard(c.id, lvl);
    const bc2 = makeBattleCard(c.id, lvl);
    if (bc1) deck.push(bc1);
    if (bc2) deck.push(bc2);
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

function reshuffleDeck(player) {
  const baseDeck = player.isAI ? buildEnemyDeck() : buildDeckFromProfile();
  player.deck.push(...shuffle(baseDeck));
  log(`${player.name}: колода перемешана заново`);
}

function drawCard(player, n = 1) {
  for (let i = 0; i < n; i++) {
    if (player.deck.length === 0) {
      reshuffleDeck(player);
    }
    if (player.deck.length === 0) break;
    const card = player.deck.pop();
    player.hand.push(card);
  }
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function showMenu() {
  document.getElementById('game-over').classList.add('hidden');
  state = null;
  selectedAttacker = null;
  selectedSpell = null;
  updateMenuStats();
  showScreen('menu-screen');

  if (!profile.dailyClaimed) {
    profile.dailyClaimed = true;
    profile.gold += 100;
    saveProfile();
    setTimeout(() => {
      const modal = document.createElement('div');
      modal.className = 'modal';
      modal.innerHTML = `
        <div class="modal-box">
          <h2>🎁 Ежедневная награда</h2>
          <p>За вход сегодня: <b>+100 🪙</b></p>
          <button class="end-turn">Забрать</button>
        </div>
      `;
      document.body.appendChild(modal);
      modal.querySelector('button').addEventListener('click', () => {
        modal.remove();
        updateMenuStats();
      });
    }, 200);
  }
}

function updateMenuStats() {
  document.getElementById('menu-gold').textContent = profile.gold;
  document.getElementById('menu-wins').textContent = profile.wins;
  document.getElementById('menu-losses').textContent = profile.losses;
  document.getElementById('menu-deck-count').textContent = profile.deck.length;
  const doneCount = profile.quests.filter(q => q.claimed).length;
  document.getElementById('quests-badge').textContent = `${doneCount}/3`;
}

function startGame() {
  selectedAttacker = null;
  selectedSpell = null;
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

function getTauntCreature(player) {
  if (!player || !Array.isArray(player.board)) return null;
  return player.board.find(c => c.taunt && c.currentHp > 0) || null;
}

function playCard(player, card, index) {
  if (!canPlay(player, card)) return;
  player.gold -= card.cost;
  player.hand.splice(index, 1);

  if (card.type === 'spell') {
    if (card.effect?.damage) {
      selectedSpell = { card, owner: player };
      log(`«${card.name}»: выберите цель (лорд или существо)`);
      if (player === state.player) questProgress('plays', 1);
      render();
      return;
    }
    if (card.effect?.heal) {
      player.hp = Math.min(30, player.hp + card.effect.heal);
      log(`«${card.name}» лечит на ${card.effect.heal}!`);
    }
  } else {
    player.board.push({ ...card, hasAttacked: false });
    if (card.effect?.heal) {
      player.hp = Math.min(30, player.hp + card.effect.heal);
      log(`«${card.name}» лечит на ${card.effect.heal}`);
    }
    if (card.effect?.damageEnemy) {
      const enemy = player === state.player ? state.enemy : state.player;
      enemy.hp = Math.max(0, enemy.hp - card.effect.damageEnemy);
      log(`«${card.name}» наносит ${card.effect.damageEnemy} урона при выходе!`);
    }
  }

  if (player === state.player) questProgress('plays', 1);
  log(`${player.name} разыгрывает «${card.name}»`);
  checkWin();
  render();
}

function resolveSpell(targetOwner, targetCard) {
  if (!selectedSpell) return;
  const { card, owner } = selectedSpell;
  const enemyOwner = owner === state.player ? state.enemy : state.player;

  if (targetOwner === 'lord') {
    const taunt = getTauntCreature(enemyOwner);
    if (taunt) {
      taunt.currentHp -= card.effect.damage;
      log(`🛡️ «${card.name}» бьёт Крепость на ${card.effect.damage} (осталось ${Math.max(0, taunt.currentHp)})`);
      if (taunt.currentHp <= 0) {
        enemyOwner.board = enemyOwner.board.filter(c => c !== taunt);
        log('💥 Крепость пала!');
      }
    } else {
      enemyOwner.hp = Math.max(0, enemyOwner.hp - card.effect.damage);
      log(`«${card.name}» наносит ${card.effect.damage} урона лорду!`);
    }
  } else if (targetCard) {
    targetCard.currentHp -= card.effect.damage;
    log(`«${card.name}» бьёт ${targetCard.name} на ${card.effect.damage}`);
    if (targetCard.currentHp <= 0) {
      enemyOwner.board = enemyOwner.board.filter(c => c !== targetCard);
      log(`${targetCard.name} погибает`);
    }
  }

  selectedSpell = null;
  checkWin();
  render();
}

function checkWin() {
  if (state.player.hp <= 0 || state.enemy.hp <= 0) {
    state.gameOver = true;
    const win = state.enemy.hp <= 0;
    if (win) {
      profile.wins += 1;
      profile.gold += 50;
      questProgress('wins', 1);
    } else {
      profile.losses += 1;
      profile.gold += 15;
    }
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
  if (selectedSpell) return;
  if (card.hasAttacked || card.atk <= 0) {
    openCardDetail(card, true);
    return;
  }
  selectedAttacker = selectedAttacker === card ? null : card;
  render();
}

function attackEnemyCreature(target) {
  if (!selectedAttacker) return;
  const attacker = selectedAttacker;
  target.currentHp -= attacker.atk;
  attacker.currentHp -= target.atk;
  attacker.hasAttacked = true;
  log(`${attacker.name} (${attacker.atk}) атакует ${target.name}`);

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
  const taunt = getTauntCreature(state.enemy);

  if (taunt) {
    taunt.currentHp -= attacker.atk;
    attacker.hasAttacked = true;
    log(`🛡️ ${attacker.name} (${attacker.atk}) бьёт Крепость (${Math.max(0, taunt.currentHp)} HP) вместо лорда!`);
    if (taunt.currentHp <= 0) {
      state.enemy.board = state.enemy.board.filter(c => c !== taunt);
      log('💥 Крепость пала! Теперь лорд уязвим.');
    }
    selectedAttacker = null;
    render();
    return;
  }

  state.enemy.hp = Math.max(0, state.enemy.hp - attacker.atk);
  attacker.hasAttacked = true;
  log(`${attacker.name} (${attacker.atk}) бьёт лорда на ${attacker.atk}`);
  selectedAttacker = null;
  checkWin();
  render();
}

function endPlayerTurn() {
  if (state.gameOver || state.turn !== 'player') return;
  selectedAttacker = null;
  selectedSpell = null;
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
    if (!enemy.board.includes(c) || c.atk <= 0) return;
    const playerTaunt = getTauntCreature(state.player);
    if (playerTaunt) {
      playerTaunt.currentHp -= c.atk;
      log(`🛡️ ${c.name} бьёт вашу Крепость (${Math.max(0, playerTaunt.currentHp)} HP)`);
      if (playerTaunt.currentHp <= 0) {
        state.player.board = state.player.board.filter(x => x !== playerTaunt);
        log('💥 Ваша Крепость пала!');
      }
    } else {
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

  const enemyLordPanel = document.getElementById('enemy-lord-panel');
  if (enemyLordPanel) {
    enemyLordPanel.classList.toggle('protected', !!getTauntCreature(enemy));
  }

  const logEl = document.getElementById('log');

  if (selectedSpell) {
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = `✨ «${selectedSpell.card.name}»: выберите цель — лорд или существо`;
    logEl.appendChild(hint);
    logEl.scrollTop = logEl.scrollHeight;
  } else if (selectedAttacker) {
    const enemyTaunt = getTauntCreature(enemy);
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = enemyTaunt
      ? `🛡️ Сначала пробейте Крепость (${enemyTaunt.currentHp} HP), затем лорда`
      : `Выберите цель для «${selectedAttacker.name}» (тап по врагу или лорду)`;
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
    ${card.taunt ? '<div class="taunt-badge">🛡️</div>' : ''}
    ${lvl > 1 ? `<div class="level-stars">★${lvl}</div>` : ''}
    <div class="name">${card.name}</div>
    <div class="icon">${card.icon}</div>
    <div class="stats">
      <span class="atk">${card.atk ?? ''}</span>
      <span class="hp">${card.currentHp ?? ''}</span>
    </div>
  `;
  if (owner === 'player') {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (selectedSpell) {
        resolveSpell('creature', null);
        return;
      }
      selectAttacker(card);
    });
  } else {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (selectedSpell) {
        resolveSpell('creature', card);
        return;
      }
      if (selectedAttacker) attackEnemyCreature(card);
      else openCardDetail(card, true);
    });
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
    ${card.taunt ? '<div class="taunt-badge">🛡️</div>' : ''}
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
    if (!playable) {
      openCardDetail(card, true);
      return;
    }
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
  const modalCount = document.getElementById('deck-modal-count');
  if (modalCount) modalCount.textContent = profile.deck.length;
}

function openCardDetail(card, readonly = false) {
  const base = CARDS.find(c => c.id === (card.baseId || card.id)) || card;
  const stats = getCardStats(base);
  const lvl = (profile.levels && profile.levels[base.id]) || 1;
  const owned = profile.collection[base.id] || 0;
  const inDeck = profile.deck.filter(id => id === base.id).length;
  const free = owned - inDeck;
  const need = lvl < MAX_LEVEL ? upgradeCost(lvl) : 0;
  const canUpgrade = !readonly && lvl < MAX_LEVEL && free >= need;
  const price = RARITY_PRICE[base.rarity] || 50;
  const canBuy = !readonly && base.shop && profile.gold >= price;

  const modal = document.getElementById('card-detail-modal');
  const content = document.getElementById('card-detail-content');

  const statLine = base.type === 'spell'
    ? `<div class="card-detail-stats"><span>✨ эффект: ${stats.effect?.damage ?? stats.effect?.heal ?? 0}</span></div>`
    : `<div class="card-detail-stats"><span class="atk">⚔ ${stats.atk}</span><span class="hp">❤ ${stats.hp}</span></div>`;

  content.innerHTML = `
    <div class="card-detail-icon">${base.icon}</div>
    <div class="card-detail-name">${base.name}</div>
    <div class="card-detail-tags">
      <span class="collection-item tier-tag">Тир ${TIER_LABEL[base.tier]}</span>
      <span class="collection-item level-tag">★${lvl} / ${MAX_LEVEL}</span>
      ${base.shop ? '' : '<span class="chest-only-tag">Сундук</span>'}
    </div>
    ${statLine}
    <div class="card-detail-desc">
      Стоимость: ${base.cost} 🪙<br>
      ${cardDescription(stats)}<br>
      У вас: ${owned} шт. (в колоде: ${inDeck}, свободно: ${free})
    </div>
    <div class="card-detail-actions">
      ${!readonly && base.shop ? `<button class="detail-btn" id="detail-buy" ${canBuy ? '' : 'disabled'}>Купить за ${price} 🪙</button>` : ''}
      ${!readonly ? `<button class="detail-btn upgrade-btn" id="detail-upgrade" ${canUpgrade ? '' : 'disabled'}>
        ${lvl >= MAX_LEVEL ? 'Максимальный уровень' : `Улучшить (${free}/${need})`}
      </button>` : ''}
      ${!readonly ? `<button class="detail-btn" id="detail-deck">
        ${inDeck > 0 ? 'Убрать из колоды' : 'Добавить в колоду'}
      </button>` : ''}
      <button class="detail-btn close" id="detail-close">Закрыть</button>
    </div>
  `;

  modal.classList.remove('hidden');

  const close = () => modal.classList.add('hidden');
  document.getElementById('detail-close').onclick = close;

  const buyBtn = document.getElementById('detail-buy');
  if (buyBtn) buyBtn.onclick = () => {
    if (profile.gold < price) return;
    profile.gold -= price;
    profile.collection[base.id] = (profile.collection[base.id] || 0) + 1;
    saveProfile();
    openCardDetail(base, readonly);
    refreshOpenLists();
  };

  const upBtn = document.getElementById('detail-upgrade');
  if (upBtn) upBtn.onclick = () => {
    if (!canUpgrade) return;
    profile.collection[base.id] -= need;
    profile.levels[base.id] = lvl + 1;
    saveProfile();
    openCardDetail(base, readonly);
    refreshOpenLists();
  };

  const deckBtn = document.getElementById('detail-deck');
  if (deckBtn) deckBtn.onclick = () => {
    const idx = profile.deck.indexOf(base.id);
    if (idx !== -1) {
      profile.deck.splice(idx, 1);
    } else {
      if (inDeck >= owned) return;
      if (profile.deck.length >= MAX_DECK_SIZE) return;
      profile.deck.push(base.id);
    }
    saveProfile();
    openCardDetail(base, readonly);
    refreshOpenLists();
  };
}

function refreshOpenLists() {
  if (!document.getElementById('collection-modal').classList.contains('hidden')) renderCollection();
  if (!document.getElementById('deck-modal').classList.contains('hidden')) renderDeck();
  updateMenuStats();
}

function openCollection() {
  document.getElementById('collection-modal').classList.remove('hidden');
  renderCollection();
}
function closeCollection() {
  document.getElementById('collection-modal').classList.add('hidden');
  refreshOpenLists();
}

function renderCollection() {
  document.getElementById('collection-gold').textContent = profile.gold;
  const list = document.getElementById('collection-list');
  list.innerHTML = '';

  [1, 2, 3].forEach(n => {
    const btn = document.getElementById(`open-chest-${n}`);
    btn.disabled = profile.gold < CHESTS[n].price;
  });

  const sorted = [...CARDS].sort((a, b) => a.tier - b.tier || a.cost - b.cost);

  sorted.forEach(card => {
    const owned = profile.collection[card.id] || 0;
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
          ${card.shop ? '' : '<span class="chest-only-tag">Сундук</span>'}
        </b>
        ${statsText} · стоимость ${card.cost} · у вас: ${owned}
        <div class="price">${card.shop ? `Цена: ${RARITY_PRICE[card.rarity]} 🪙` : 'Только из сундука'}</div>
      </div>
    `;
    item.addEventListener('click', () => openCardDetail(card, false));
    list.appendChild(item);
  });
}

function openChest(n) {
  const cfg = CHESTS[n];
  if (!cfg || profile.gold < cfg.price) return;
  profile.gold -= cfg.price;

  const raritiesOrder = { common: 0, rare: 1, epic: 2, legendary: 3 };

  let pool = CARDS.map(c => {
    let weight = 1;
    if (c.rarity === 'common') weight = 10;
    else if (c.rarity === 'rare') weight = 4;
    else if (c.rarity === 'epic') weight = 1.5;
    else if (c.rarity === 'legendary') weight = 0.5;
    weight /= c.tier;
    return { card: c, weight };
  });

  if (cfg.guarantee) {
    pool = pool.filter(x => raritiesOrder[x.card.rarity] >= raritiesOrder[cfg.guarantee]);
  }

  const total = pool.reduce((s, x) => s + x.weight, 0);
  let r = Math.random() * total;
  let chosen = pool[0].card;
  for (const x of pool) {
    r -= x.weight;
    if (r <= 0) { chosen = x.card; break; }
  }

  profile.collection[chosen.id] = (profile.collection[chosen.id] || 0) + 1;
  questProgress('chest', 1);
  saveProfile();
  renderCollection();
  showChestResult(chosen, cfg);
}

function showChestResult(card, cfg) {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-box">
      <h2>🎁 ${cfg.name} сундук</h2>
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
    btn.disabled = !inDeck && (inDeck >= owned || profile.deck.length >= MAX_DECK_SIZE);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (inDeck > 0) {
        const idx = profile.deck.indexOf(card.id);
        if (idx !== -1) profile.deck.splice(idx, 1);
      } else if (profile.deck.length < MAX_DECK_SIZE && inDeck < owned) {
        profile.deck.push(card.id);
      }
      saveProfile();
      renderDeck();
    });

    item.addEventListener('click', () => openCardDetail(card, false));
    list.appendChild(item);
  });
}

function openQuests() {
  document.getElementById('quests-modal').classList.remove('hidden');
  renderQuests();
}
function closeQuests() {
  document.getElementById('quests-modal').classList.add('hidden');
  updateMenuStats();
}

function renderQuests() {
  const list = document.getElementById('quests-list');
  list.innerHTML = '';
  profile.quests.forEach((q) => {
    const done = q.progress >= q.target;
    const item = document.createElement('div');
    item.className = `quest-item ${done ? 'done' : ''} ${q.claimed ? 'claimed' : ''}`;
    item.innerHTML = `
      <div class="quest-title">${q.title}</div>
      <div class="quest-desc">${q.desc}</div>
      <div class="quest-desc">Прогресс: ${q.progress}/${q.target}</div>
      <div class="quest-reward">Награда: ${q.reward} 🪙</div>
      <button class="quest-btn" ${done && !q.claimed ? '' : 'disabled'}>
        ${q.claimed ? 'Получено' : done ? 'Забрать' : 'В процессе'}
      </button>
    `;
    item.querySelector('.quest-btn').addEventListener('click', () => {
      if (!done || q.claimed) return;
      q.claimed = true;
      profile.gold += q.reward;
      saveProfile();
      renderQuests();
      updateMenuStats();
    });
    list.appendChild(item);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  profile = loadProfile();

  document.getElementById('btn-battle').addEventListener('click', startGame);
  document.getElementById('btn-deck').addEventListener('click', openDeck);
  document.getElementById('btn-collection').addEventListener('click', openCollection);
  document.getElementById('btn-quests').addEventListener('click', openQuests);

  document.getElementById('btn-back-menu').addEventListener('click', showMenu);
  document.getElementById('to-menu').addEventListener('click', showMenu);

  document.getElementById('end-turn').addEventListener('click', endPlayerTurn);
  document.getElementById('restart').addEventListener('click', () => {
    document.getElementById('game-over').classList.add('hidden');
    startGame();
  });

  document.getElementById('close-collection').addEventListener('click', closeCollection);
  document.getElementById('close-deck').addEventListener('click', closeDeck);
  document.getElementById('close-quests').addEventListener('click', closeQuests);

  document.getElementById('open-chest-1').addEventListener('click', () => openChest(1));
  document.getElementById('open-chest-2').addEventListener('click', () => openChest(2));
  document.getElementById('open-chest-3').addEventListener('click', () => openChest(3));

  const enemyLordPanel = document.getElementById('enemy-lord-panel');
  enemyLordPanel.addEventListener('click', (e) => {
    e.stopPropagation();
    if (selectedSpell) {
      resolveSpell('lord', null);
      return;
    }
    if (selectedAttacker) {
      attackEnemyLord();
    }
  });

  showMenu();
});
