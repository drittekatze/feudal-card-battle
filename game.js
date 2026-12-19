// ===== Карты (расширенный набор) =====
const CARDS = [
  // ТИР I
  { id: 1, name: 'Ополченец', type: 'creature', cost: 1, atk: 1, hp: 1, icon: '🗡️', rarity: 'common', tier: 1, shop: true },
  { id: 2, name: 'Лучник', type: 'creature', cost: 2, atk: 2, hp: 1, icon: '🏹', rarity: 'common', tier: 1, shop: true },
  { id: 11, name: 'Стрела', type: 'spell', cost: 1, effect: { damage: 2 }, icon: '🎯', rarity: 'common', tier: 1, shop: true },
  { id: 27, name: 'Разбойник', type: 'creature', cost: 1, atk: 2, hp: 1, icon: '🗡️', rarity: 'common', tier: 1, shop: true, doubleStrike: true },
  { id: 28, name: 'Щит', type: 'spell', cost: 1, effect: { heal: 2 }, icon: '🛡️', rarity: 'common', tier: 1, shop: true },

  // ТИР II
  { id: 3, name: 'Рыцарь', type: 'creature', cost: 3, atk: 3, hp: 3, icon: '🛡️', rarity: 'common', tier: 2, shop: true, armor: 1 },
  { id: 6, name: 'Таран', type: 'siege', cost: 3, atk: 3, hp: 4, icon: '🪵', rarity: 'common', tier: 2, shop: true },
  { id: 8, name: 'Лекарь', type: 'creature', cost: 2, atk: 1, hp: 3, effect: { heal: 2 }, icon: '🌿', rarity: 'common', tier: 2, shop: true },
  { id: 9, name: 'Наёмник', type: 'creature', cost: 2, atk: 3, hp: 1, icon: '🪓', rarity: 'common', tier: 2, shop: true },
  { id: 29, name: 'Копейщик', type: 'creature', cost: 2, atk: 2, hp: 2, icon: '🔱', rarity: 'common', tier: 2, shop: true, armor: 1 },
  { id: 30, name: 'Метка', type: 'spell', cost: 2, effect: { damage: 3 }, icon: '🎯', rarity: 'common', tier: 2, shop: true },

  // ТИР III
  { id: 5, name: 'Катапульта', type: 'siege', cost: 4, atk: 4, hp: 2, icon: '🪨', rarity: 'rare', tier: 3, shop: true },
  { id: 7, name: 'Огненный шар', type: 'spell', cost: 3, effect: { damage: 4 }, icon: '🔥', rarity: 'rare', tier: 3, shop: true },
  { id: 12, name: 'Крепость', type: 'creature', cost: 4, atk: 0, hp: 8, taunt: true, icon: '🏰', rarity: 'rare', tier: 3, shop: true },
  { id: 31, name: 'Стена', type: 'creature', cost: 3, atk: 0, hp: 6, taunt: true, icon: '🧱', rarity: 'common', tier: 2, shop: true },
  { id: 32, name: 'Маг огня', type: 'creature', cost: 4, atk: 2, hp: 3, effect: { damageEnemy: 2 }, icon: '🧙', rarity: 'rare', tier: 3, shop: true },
  { id: 33, name: 'Знамя', type: 'spell', cost: 3, effect: { buffAll: 1 }, icon: '🚩', rarity: 'rare', tier: 3, shop: true },

  // ТИР IV
  { id: 4, name: 'Тяжёлый рыцарь', type: 'creature', cost: 5, atk: 5, hp: 5, icon: '⚔️', rarity: 'rare', tier: 4, shop: true, armor: 1 },
  { id: 34, name: 'Осадная башня', type: 'siege', cost: 5, atk: 5, hp: 6, icon: '🗼', rarity: 'epic', tier: 4, shop: false },
  { id: 35, name: 'Боевой маг', type: 'creature', cost: 4, atk: 3, hp: 3, effect: { damageEnemy: 2 }, icon: '🧙', rarity: 'epic', tier: 4, shop: false },
  { id: 36, name: 'Грифон', type: 'creature', cost: 5, atk: 5, hp: 4, icon: '🦅', rarity: 'epic', tier: 4, shop: false, doubleStrike: true },
  { id: 37, name: 'Молния', type: 'spell', cost: 4, effect: { damage: 6 }, icon: '⚡', rarity: 'epic', tier: 4, shop: false },

  // ТИР V
  { id: 10, name: 'Дракон', type: 'creature', cost: 6, atk: 6, hp: 6, icon: '🐉', rarity: 'legendary', tier: 5, shop: false, doubleStrike: true },
  { id: 24, name: 'Король', type: 'creature', cost: 7, atk: 7, hp: 8, effect: { heal: 4 }, icon: '👑', rarity: 'legendary', tier: 5, shop: false },
  { id: 25, name: 'Титан', type: 'creature', cost: 8, atk: 8, hp: 10, icon: '🗿', rarity: 'legendary', tier: 5, shop: false, armor: 2 },
  { id: 23, name: 'Землетрясение', type: 'spell', cost: 5, effect: { damage: 8 }, icon: '🌋', rarity: 'legendary', tier: 5, shop: false },
  { id: 38, name: 'Тёмный жрец', type: 'creature', cost: 3, atk: 2, hp: 4, effect: { heal: 2 }, icon: '🕯️', rarity: 'rare', tier: 3, shop: false },
  { id: 39, name: 'Всадник', type: 'creature', cost: 4, atk: 5, hp: 3, icon: '🐎', rarity: 'rare', tier: 3, shop: false },
  { id: 40, name: 'Баллиста', type: 'siege', cost: 3, atk: 4, hp: 2, icon: '🏹', rarity: 'common', tier: 2, shop: false },
  { id: 41, name: 'Арбалетчик', type: 'creature', cost: 2, atk: 3, hp: 1, icon: '🎯', rarity: 'common', tier: 2, shop: false },
  { id: 42, name: 'Королевский гвардеец', type: 'creature', cost: 4, atk: 4, hp: 4, icon: '💂', rarity: 'rare', tier: 3, shop: false, armor: 1 },
  { id: 43, name: 'Паладин', type: 'creature', cost: 5, atk: 4, hp: 6, effect: { heal: 3 }, icon: '✝️', rarity: 'epic', tier: 4, shop: false },
  { id: 44, name: 'Щит веры', type: 'spell', cost: 2, effect: { heal: 4 }, icon: '🛡️', rarity: 'rare', tier: 3, shop: false },
  { id: 45, name: 'Ассасин', type: 'creature', cost: 3, atk: 4, hp: 2, icon: '🥷', rarity: 'epic', tier: 4, shop: false, doubleStrike: true },
  { id: 46, name: 'Ледяной шар', type: 'spell', cost: 4, effect: { damage: 5 }, icon: '❄️', rarity: 'epic', tier: 4, shop: false },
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
const STORAGE_KEY = 'feudal_battle_profile_v13';

// Кампания: боссы
const CAMPAIGN = [
  { id: 1, name: 'Разбойничий лорд', hp: 25, reward: 80, icon: '🏴‍☠️' },
  { id: 2, name: 'Барон-предатель', hp: 32, reward: 120, icon: '🏰' },
  { id: 3, name: 'Тёмный жрец', hp: 38, reward: 180, icon: '🕯️' },
  { id: 4, name: 'Король-тиран', hp: 45, reward: 250, icon: '👑' },
  { id: 5, name: 'Древний дракон', hp: 55, reward: 400, icon: '🐉' },
];

let profile = null;
let state = null;
let selectedAttacker = null;
let selectedSpell = null;

// Арена
let arena = null;

// Звуки (WebAudio, без файлов)
let audioCtx = null;
function beep(freq = 440, dur = 0.08, type = 'square', gain = 0.05) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.value = gain;
    osc.connect(g); g.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}
function sfxAttack() { beep(220, 0.06, 'sawtooth', 0.04); }
function sfxWin() { beep(523, 0.1, 'triangle'); setTimeout(() => beep(659, 0.1, 'triangle'), 100); setTimeout(() => beep(784, 0.15, 'triangle'), 200); }
function sfxLose() { beep(196, 0.2, 'sawtooth', 0.05); }
function sfxChest() { beep(660, 0.08, 'triangle'); setTimeout(() => beep(880, 0.1, 'triangle'), 80); }
function sfxCard() { beep(440, 0.05, 'square', 0.03); }

// ===== Прокачка: 3 / 6 / 12 / 24 =====
function upgradeCost(level) {
  return 3 * Math.pow(2, level - 1);
}

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function weekStr() {
  const d = new Date();
  const onejan = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil((((d - onejan) / 86400000) + onejan.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${week}`;
}

function makeDailyQuests() {
  return [
    { id: 'wins', title: 'Победи в 2 боях', desc: 'Одержи 2 победы', target: 2, progress: 0, reward: 80, claimed: false },
    { id: 'plays', title: 'Разыграй 15 карт', desc: 'Сыграй 15 карт за день', target: 15, progress: 0, reward: 60, claimed: false },
    { id: 'chest', title: 'Открой 1 сундук', desc: 'Открой любой сундук', target: 1, progress: 0, reward: 50, claimed: false },
  ];
}
function makeWeeklyQuests() {
  return [
    { id: 'wins10', title: 'Победи в 10 боях', desc: 'Одержи 10 побед за неделю', target: 10, progress: 0, reward: 300, claimed: false },
    { id: 'arena3', title: 'Арена: 3 победы', desc: 'Выиграй 3 боя на арене', target: 3, progress: 0, reward: 250, claimed: false },
    { id: 'campaign1', title: 'Пройди босса', desc: 'Победи любого босса кампании', target: 1, progress: 0, reward: 200, claimed: false },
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
    weekDate: weekStr(),
    weeklyQuests: makeWeeklyQuests(),
    campaignProgress: 0,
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
      if (typeof p.campaignProgress !== 'number') p.campaignProgress = 0;

      if (p.dailyDate !== todayStr()) {
        p.dailyDate = todayStr();
        p.dailyClaimed = false;
        p.quests = makeDailyQuests();
      }
      if (!Array.isArray(p.quests)) p.quests = makeDailyQuests();

      if (p.weekDate !== weekStr()) {
        p.weekDate = weekStr();
        p.weeklyQuests = makeWeeklyQuests();
      }
      if (!Array.isArray(p.weeklyQuests)) p.weeklyQuests = makeWeeklyQuests();

      return p;
    }
  } catch (e) {}
  return createDefaultProfile();
}

function saveProfile() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(profile)); } catch (e) {}
}

function questProgress(id, n = 1) {
  const all = [...profile.quests, ...profile.weeklyQuests];
  const q = all.find(x => x.id === id);
  if (q && !q.claimed) {
    q.progress = Math.min(q.target, q.progress + n);
    saveProfile();
  }
}

// ===== Статистика с уровнем и способностями =====
function calcScaledStats(base, lvl) {
  const mult = Math.pow(2, lvl - 1);
  const eff = base.effect ? Object.fromEntries(
    Object.entries(base.effect).map(([k, v]) => [k, Math.max(1, Math.round(v * mult))])
  ) : undefined;
  return {
    atk: base.atk ? Math.max(1, Math.round(base.atk * mult)) : 0,
    hp: base.hp ? Math.max(1, Math.round(base.hp * mult)) : 0,
    effect: eff,
  };
}

function getCardStats(card) {
  const lvl = (profile.levels && profile.levels[card.id]) || 1;
  const scaled = calcScaledStats(card, lvl);
  return { ...card, ...scaled, level: lvl };
}

function makeBattleCard(baseId, levelOverride) {
  const base = CARDS.find(c => c.id === baseId);
  if (!base) return null;
  const lvl = levelOverride || (profile.levels && profile.levels[baseId]) || 1;
  const scaled = calcScaledStats(base, lvl);
  return {
    ...base,
    baseId: base.id,
    atk: scaled.atk,
    hp: scaled.hp,
    currentHp: scaled.hp,
    effect: scaled.effect,
    level: lvl,
    instanceId: Math.random().toString(36).slice(2),
    hasAttacked: false,
  };
}

function cardDescription(card) {
  const parts = [];
  if (card.taunt) parts.push('🛡️ Щит: пока стоит, лорд не получает урон.');
  if (card.armor) parts.push(`🛡 Броня: получает на ${card.armor} меньше урона.`);
  if (card.doubleStrike) parts.push('⚡ Двойной удар: может атаковать дважды.');
  if (card.effect?.heal) parts.push(`Лечит лорда на ${card.effect.heal} при выходе.`);
  if (card.effect?.damage) parts.push(`Наносит ${card.effect.damage} урона цели.`);
  if (card.effect?.damageEnemy) parts.push(`При выходе наносит ${card.effect.damageEnemy} урона врагу.`);
  if (card.effect?.buffAll) parts.push(`Даёт +${card.effect.buffAll} к атаке всем существам.`);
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

function buildEnemyDeck(levelBoost = 0) {
  const deck = [];
  CARDS.forEach(c => {
    let lvl = Math.random() < 0.25 ? 2 : 1;
    lvl += levelBoost;
    if (lvl > MAX_LEVEL) lvl = MAX_LEVEL;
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
  const baseDeck = player.isAI ? buildEnemyDeck(state ? (state.enemyLevelBoost || 0) : 0) : buildDeckFromProfile();
  player.deck.push(...shuffle(baseDeck));
  log(`${player.name}: колода перемешана заново`);
}

function drawCard(player, n = 1) {
  for (let i = 0; i < n; i++) {
    if (player.deck.length === 0) reshuffleDeck(player);
    if (player.deck.length === 0) break;
    player.hand.push(player.deck.pop());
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
  arena = null;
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

function startGame(enemyHp = 30, enemyName = 'Лорд-соперник', enemyBoost = 0) {
  selectedAttacker = null;
  selectedSpell = null;
  const player = createPlayer('Вы');
  const enemy = createPlayer(enemyName, true);
  enemy.hp = enemyHp;
  enemy.maxHp = enemyHp;
  player.deck = shuffle(buildDeckFromProfile());
  enemy.deck = buildEnemyDeck(enemyBoost);
  state = {
    player, enemy,
    turn: 'player', turnCount: 1, gameOver: false,
    enemyLevelBoost: enemyBoost,
    mode: 'quick',
  };
  drawCard(player, 4);
  drawCard(enemy, 4);
  document.getElementById('log').innerHTML = '';
  document.getElementById('enemy-name').textContent = enemyName;
  showScreen('battle-screen');
  log('Битва начинается!');
  render();
}

function canPlay(player, card) { return player.gold >= card.cost; }

function getTauntCreature(player) {
  if (!player || !Array.isArray(player.board)) return null;
  return player.board.find(c => c.taunt && c.currentHp > 0) || null;
}

function applyDamage(target, dmg) {
  const armor = target.armor || 0;
  const real = Math.max(0, dmg - armor);
  target.currentHp -= real;
  return real;
}

function playCard(player, card, index) {
  if (!canPlay(player, card)) return;
  player.gold -= card.cost;
  player.hand.splice(index, 1);
  sfxCard();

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
    if (card.effect?.buffAll) {
      player.board.forEach(c => { c.atk += card.effect.buffAll; });
      log(`«${card.name}» даёт +${card.effect.buffAll} атаки всем вашим существам!`);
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
      const dealt = applyDamage(taunt, card.effect.damage);
      log(`🛡️ «${card.name}» бьёт Крепость на ${dealt} (осталось ${Math.max(0, taunt.currentHp)})`);
      if (taunt.currentHp <= 0) {
        enemyOwner.board = enemyOwner.board.filter(c => c !== taunt);
        log('💥 Крепость пала!');
      }
    } else {
      enemyOwner.hp = Math.max(0, enemyOwner.hp - card.effect.damage);
      log(`«${card.name}» наносит ${card.effect.damage} урона лорду!`);
    }
  } else if (targetCard) {
    const dealt = applyDamage(targetCard, card.effect.damage);
    log(`«${card.name}» бьёт ${targetCard.name} на ${dealt}`);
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
    sfxWin();
    if (!win) sfxLose();

    if (state.mode === 'arena') {
      if (win) arena.wins++;
      else arena.losses++;
      if (arena.wins >= 5 || arena.losses >= 2) {
        // Арена завершена
        const reward = arena.wins * 60 + (arena.wins >= 5 ? 300 : 0);
        profile.gold += reward;
        if (arena.wins >= 3) questProgress('arena3', 1);
        saveProfile();
        document.getElementById('game-over-title').textContent = arena.wins >= 5 ? '🏆 Арена пройдена!' : 'Арена завершена';
        document.getElementById('game-over-text').textContent = `Побед: ${arena.wins}, поражений: ${arena.losses}. Награда: ${reward} 🪙`;
        document.getElementById('restart').textContent = 'В меню';
        document.getElementById('restart').dataset.mode = 'menu';
        document.getElementById('to-menu').style.display = 'none';
      } else {
        document.getElementById('game-over-title').textContent = win ? 'Победа на арене!' : 'Поражение';
        document.getElementById('game-over-text').textContent = `Побед: ${arena.wins}/5 · Поражений: ${arena.losses}/2`;
        document.getElementById('restart').textContent = 'Продолжить драфт';
        document.getElementById('restart').dataset.mode = 'arena-next';
        document.getElementById('to-menu').style.display = 'block';
      }
      document.getElementById('game-over').classList.remove('hidden');
      return;
    }

    if (state.mode === 'campaign') {
      if (win) {
        const boss = CAMPAIGN.find(b => b.id === state.campaignBossId);
        profile.gold += boss.reward;
        if (state.campaignBossId === profile.campaignProgress + 1) {
          profile.campaignProgress = state.campaignBossId;
        }
        questProgress('campaign1', 1);
        saveProfile();
        document.getElementById('game-over-title').textContent = 'Босс повержен!';
        document.getElementById('game-over-text').textContent = `Награда: +${boss.reward} 🪙`;
      } else {
        profile.losses += 1;
        saveProfile();
        document.getElementById('game-over-title').textContent = 'Поражение';
        document.getElementById('game-over-text').textContent = 'Босс оказался сильнее...';
      }
      document.getElementById('restart').textContent = 'В меню';
      document.getElementById('restart').dataset.mode = 'menu';
      document.getElementById('to-menu').style.display = 'none';
      document.getElementById('game-over').classList.remove('hidden');
      return;
    }

    // Обычный бой
    if (win) {
      profile.wins += 1;
      profile.gold += 50;
      questProgress('wins', 1);
      questProgress('wins10', 1);
    } else {
      profile.losses += 1;
      profile.gold += 15;
    }
    saveProfile();

    document.getElementById('game-over-title').textContent = win ? 'Победа!' : 'Поражение';
    document.getElementById('game-over-text').textContent = win
      ? `Ваш лорд одолел врага! +50 🪙 (всего: ${profile.gold})`
      : `Ваш лорд пал в бою... +15 🪙 (всего: ${profile.gold})`;
    document.getElementById('restart').textContent = 'Ещё раз';
    document.getElementById('restart').dataset.mode = 'restart';
    document.getElementById('to-menu').style.display = 'block';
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
  sfxAttack();
  const dealtToTarget = applyDamage(target, attacker.atk);
  const dealtToAttacker = applyDamage(attacker, target.atk);
  attacker.hasAttacked = true;
  log(`${attacker.name} (${attacker.atk}) атакует ${target.name} (${dealtToTarget})`);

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
  sfxAttack();

  if (taunt) {
    const dealt = applyDamage(taunt, attacker.atk);
    attacker.hasAttacked = true;
    log(`🛡️ ${attacker.name} (${attacker.atk}) бьёт Крепость на ${dealt} (${Math.max(0, taunt.currentHp)} HP) вместо лорда!`);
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
      const dealt = applyDamage(playerTaunt, c.atk);
      log(`🛡️ ${c.name} бьёт вашу Крепость на ${dealt} (${Math.max(0, playerTaunt.currentHp)} HP)`);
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
  document.getElementById('enemy-hp').style.width = `${(enemy.hp / enemy.maxHp) * 100}%`;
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
      if (selectedSpell) { resolveSpell('creature', null); return; }
      selectAttacker(card);
    });
  } else {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (selectedSpell) { resolveSpell('creature', card); return; }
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
    if (!playable) { openCardDetail(card, true); return; }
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
    ? `<div class="card-detail-stats"><span>✨ эффект: ${stats.effect?.damage ?? stats.effect?.heal ?? stats.effect?.buffAll ?? 0}</span></div>`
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

  document.getElementById('detail-close').onclick = () => modal.classList.add('hidden');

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
    if (idx !== -1) profile.deck.splice(idx, 1);
    else {
      if (inDeck >= owned || profile.deck.length >= MAX_DECK_SIZE) return;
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
      ? `эффект ${stats.effect?.damage ?? stats.effect?.heal ?? stats.effect?.buffAll ?? 0}`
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
  sfxChest();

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
      ? `эффект ${stats.effect?.damage ?? stats.effect?.heal ?? stats.effect?.buffAll ?? 0}`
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

  const block = (title, quests) => {
    const h = document.createElement('div');
    h.style.cssText = 'color:var(--gold);font-size:14px;margin:8px 0 4px;font-weight:bold;';
    h.textContent = title;
    list.appendChild(h);
    quests.forEach(q => {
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
  };

  block('Ежедневные', profile.quests);
  block('Еженедельные', profile.weeklyQuests);
}

// ===== Арена (драфт) =====
function openArena() {
  if (!arena) {
    arena = { wins: 0, losses: 0, deck: [] };
    arena.nextChoices = rollArenaChoices();
  }
  document.getElementById('arena-modal').classList.remove('hidden');
  renderArena();
}
function closeArena() {
  document.getElementById('arena-modal').classList.add('hidden');
  arena = null;
  updateMenuStats();
}

function rollArenaChoices() {
  const pool = [...CARDS];
  const res = [];
  for (let i = 0; i < 3; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    res.push(pool.splice(idx, 1)[0]);
  }
  return res;
}

function renderArena() {
  document.getElementById('arena-wins').textContent = arena.wins;
  document.getElementById('arena-losses').textContent = arena.losses;
  const list = document.getElementById('arena-list');
  list.innerHTML = '';

  if (arena.wins >= 5 || arena.losses >= 2) {
    list.innerHTML = `<div style="color:var(--gold);text-align:center;padding:20px;">Арена завершена. Побед: ${arena.wins}, поражений: ${arena.losses}.</div>`;
    return;
  }

  if (arena.deck.length >= 12) {
    const startBtn = document.createElement('button');
    startBtn.className = 'menu-big-btn';
    startBtn.textContent = `Начать бой (колода ${arena.deck.length})`;
    startBtn.addEventListener('click', () => {
      document.getElementById('arena-modal').classList.add('hidden');
      startArenaBattle();
    });
    list.appendChild(startBtn);
    return;
  }

  arena.nextChoices.forEach(card => {
    const lvl = profile.levels[card.id] || 1;
    const stats = getCardStats(card);
    const statsText = card.type === 'spell'
      ? `эффект ${stats.effect?.damage ?? stats.effect?.heal ?? stats.effect?.buffAll ?? 0}`
      : `${stats.atk}/${stats.hp}`;
    const item = document.createElement('div');
    item.className = 'collection-item';
    item.innerHTML = `
      <div class="icon">${card.icon}</div>
      <div class="info">
        <b>${card.name} <span class="tier-tag">Тир ${TIER_LABEL[card.tier]}</span></b>
        ${statsText} · стоимость ${card.cost}
      </div>
      <button>Выбрать</button>
    `;
    item.querySelector('button').addEventListener('click', () => {
      arena.deck.push(card.id);
      arena.nextChoices = rollArenaChoices();
      renderArena();
    });
    list.appendChild(item);
  });
}

function startArenaBattle() {
  selectedAttacker = null;
  selectedSpell = null;
  const player = createPlayer('Вы');
  const enemy = createPlayer('Соперник', true);
  const deck = arena.deck.map(id => makeBattleCard(id)).filter(Boolean);
  player.deck = shuffle(deck);
  enemy.deck = buildEnemyDeck(1);
  state = {
    player, enemy,
    turn: 'player', turnCount: 1, gameOver: false,
    enemyLevelBoost: 1,
    mode: 'arena',
  };
  drawCard(player, 4);
  drawCard(enemy, 4);
  document.getElementById('log').innerHTML = '';
  document.getElementById('enemy-name').textContent = 'Арена: соперник';
  showScreen('battle-screen');
  log('Бой на арене!');
  render();
}

// ===== Кампания =====
function openCampaign() {
  document.getElementById('campaign-modal').classList.remove('hidden');
  renderCampaign();
}
function closeCampaign() {
  document.getElementById('campaign-modal').classList.add('hidden');
}

function renderCampaign() {
  const list = document.getElementById('campaign-list');
  list.innerHTML = '';
  CAMPAIGN.forEach(boss => {
    const unlocked = boss.id <= profile.campaignProgress + 1;
    const defeated = boss.id <= profile.campaignProgress;
    const item = document.createElement('div');
    item.className = 'collection-item';
    item.innerHTML = `
      <div class="icon">${boss.icon}</div>
      <div class="info">
        <b>${boss.name}</b>
        HP: ${boss.hp} · Награда: ${boss.reward} 🪙
        <div class="price">${defeated ? 'Побеждён' : unlocked ? 'Доступен' : 'Заблокирован'}</div>
      </div>
      <button ${unlocked && !defeated ? '' : 'disabled'}>В бой</button>
    `;
    item.querySelector('button').addEventListener('click', () => {
      document.getElementById('campaign-modal').classList.add('hidden');
      startCampaignBattle(boss);
    });
    list.appendChild(item);
  });
}

function startCampaignBattle(boss) {
  selectedAttacker = null;
  selectedSpell = null;
  const player = createPlayer('Вы');
  const enemy = createPlayer(boss.name, true);
  enemy.hp = boss.hp;
  enemy.maxHp = boss.hp;
  player.deck = shuffle(buildDeckFromProfile());
  enemy.deck = buildEnemyDeck(Math.min(2, boss.id - 1));
  state = {
    player, enemy,
    turn: 'player', turnCount: 1, gameOver: false,
    enemyLevelBoost: Math.min(2, boss.id - 1),
    mode: 'campaign',
    campaignBossId: boss.id,
  };
  drawCard(player, 4);
  drawCard(enemy, 4);
  document.getElementById('log').innerHTML = '';
  document.getElementById('enemy-name').textContent = boss.name;
  showScreen('battle-screen');
  log(`Бой с боссом: ${boss.name}!`);
  render();
}

// ===== Старт =====
document.addEventListener('DOMContentLoaded', () => {
  profile = loadProfile();

  document.getElementById('btn-battle').addEventListener('click', () => startGame());
  document.getElementById('btn-deck').addEventListener('click', openDeck);
  document.getElementById('btn-collection').addEventListener('click', openCollection);
  document.getElementById('btn-quests').addEventListener('click', openQuests);
  document.getElementById('btn-arena').addEventListener('click', openArena);
  document.getElementById('btn-campaign').addEventListener('click', openCampaign);

  document.getElementById('btn-back-menu').addEventListener('click', showMenu);
  document.getElementById('to-menu').addEventListener('click', showMenu);

  document.getElementById('end-turn').addEventListener('click', endPlayerTurn);

  document.getElementById('restart').addEventListener('click', (e) => {
    const mode = e.target.dataset.mode || 'restart';
    document.getElementById('game-over').classList.add('hidden');
    if (mode === 'menu') { showMenu(); return; }
    if (mode === 'arena-next') { startArenaBattle(); return; }
    if (state && state.mode === 'campaign') { showMenu(); return; }
    startGame();
  });

  document.getElementById('close-collection').addEventListener('click', closeCollection);
  document.getElementById('close-deck').addEventListener('click', closeDeck);
  document.getElementById('close-quests').addEventListener('click', closeQuests);
  document.getElementById('close-arena').addEventListener('click', closeArena);
  document.getElementById('close-campaign').addEventListener('click', closeCampaign);

  document.getElementById('open-chest-1').addEventListener('click', () => openChest(1));
  document.getElementById('open-chest-2').addEventListener('click', () => openChest(2));
  document.getElementById('open-chest-3').addEventListener('click', () => openChest(3));

  document.getElementById('enemy-lord-panel').addEventListener('click', (e) => {
    e.stopPropagation();
    if (selectedSpell) { resolveSpell('lord', null); return; }
    if (selectedAttacker) attackEnemyLord();
  });

  showMenu();
});
