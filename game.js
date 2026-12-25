// STARLIGHT SPIRITS 3D — Main RPG Controller + Three.js 3D Isometric World
import { StarlightScene3D } from './scene3d.js';

const SAVE_KEY = 'starlight_spirits_3d_rpg_v2';
const threeMount = document.getElementById('three-mount');
const hudCanvas = document.getElementById('hud-canvas');
const hudCtx = hudCanvas.getContext('2d');
const VW = hudCanvas.width;  // 960
const VH = hudCanvas.height; // 540

const scene3d = new StarlightScene3D(threeMount);

// DOM References
const el = {
  hudBottomRight: document.getElementById('hud-bottom-right'),
  shopGems: document.getElementById('shop-gems'),
  interactPill: document.getElementById('interact-pill'),
  dialogueOverlay: document.getElementById('dialogue-overlay'),
  dlgPortrait: document.getElementById('dlg-portrait'),
  dlgSpeaker: document.getElementById('dlg-speaker'),
  dlgText: document.getElementById('dlg-text'),
  dlgActions: document.getElementById('dlg-actions'),
  screenTitle: document.getElementById('screen-title'),
  screenBattle: document.getElementById('screen-battle'),
  screenTeam: document.getElementById('screen-team'),
  screenQuests: document.getElementById('screen-quests'),
  screenShop: document.getElementById('screen-shop'),
  btnNewGame: document.getElementById('btn-new-game'),
  btnContinue: document.getElementById('btn-continue'),
  btnTeam: document.getElementById('btn-team'),
  btnQuests: document.getElementById('btn-quests'),
  btnShop: document.getElementById('btn-shop'),
  btnSound: document.getElementById('btn-sound'),
  btnCloseTeam: document.getElementById('btn-close-team'),
  btnCloseQuests: document.getElementById('btn-close-quests'),
  btnCloseShop: document.getElementById('btn-close-shop'),
  btnDemoGems: document.getElementById('btn-demo-gems'),
  shopTabs: document.getElementById('shop-tabs'),
  shopGrid: document.getElementById('shop-grid'),
  teamGrid: document.getElementById('team-grid'),
  dexGrid: document.getElementById('dex-grid'),
  dexProgress: document.getElementById('dex-progress'),
  questsList: document.getElementById('quests-list'),
  battleBanner: document.getElementById('battle-banner'),
  bEncoreFill: document.getElementById('b-encore-fill'),
  bEncorePct: document.getElementById('b-encore-pct'),
  bPlayerWrap: document.getElementById('b-player-wrap'),
  bEnemyWrap: document.getElementById('b-enemy-wrap'),
  bPlayerCanvas: document.getElementById('b-player-canvas'),
  bEnemyCanvas: document.getElementById('b-enemy-canvas'),
  bPName: document.getElementById('b-p-name'),
  bPType: document.getElementById('b-p-type'),
  bPLvl: document.getElementById('b-p-lvl'),
  bPHpFill: document.getElementById('b-p-hp-fill'),
  bPHpText: document.getElementById('b-p-hp-text'),
  bPXpFill: document.getElementById('b-p-xp-fill'),
  bEName: document.getElementById('b-e-name'),
  bEType: document.getElementById('b-e-type'),
  bELvl: document.getElementById('b-e-lvl'),
  bEHpFill: document.getElementById('b-e-hp-fill'),
  bEHpText: document.getElementById('b-e-hp-text'),
  bDuoBadge: document.getElementById('b-duo-badge'),
  timingWidget: document.getElementById('timing-widget'),
  twNeedle: document.getElementById('tw-needle'),
  btnTimingHit: document.getElementById('btn-timing-hit'),
  synchroWidget: document.getElementById('synchro-widget'),
  syncMoving: document.getElementById('sync-moving'),
  btnSyncTap: document.getElementById('btn-sync-tap'),
  bLog: document.getElementById('b-log'),
  bMoves: document.getElementById('b-moves'),
  btnBEncore: document.getElementById('btn-b-encore'),
  btnBSynchro: document.getElementById('btn-b-synchro'),
  btnBSwitch: document.getElementById('btn-b-switch'),
  btnBPotion: document.getElementById('btn-b-potion'),
  bPotions: document.getElementById('b-potions'),
  btnBFlee: document.getElementById('btn-b-flee'),
  btnTouchAct: document.getElementById('btn-touch-act')
};

function makeSpirit(speciesId, lvl = 2) {
  const sp = window.SPIRIT_SPECIES[speciesId];
  const maxHp = sp.baseHp + lvl * 4;
  return {
    uid: `${speciesId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    speciesId, lvl,
    xp: 0, xpNext: lvl * 35,
    hp: maxHp, maxHp,
    atk: sp.baseAtk + lvl * 2,
    def: sp.baseDef + lvl
  };
}

function spiritDisplay(s) {
  const sp = window.SPIRIT_SPECIES[s.speciesId];
  const evolved = s.lvl >= 5;
  return {
    name: evolved ? sp.evoName : sp.name,
    icon: evolved ? sp.evoIcon : sp.icon,
    type: sp.type,
    color: sp.color,
    moves: sp.moves
  };
}

const defaultState = () => ({
  zoneId: 'seoul',
  player: { x: 14.0, y: 34.0 },
  gems: 150,
  potions: 3,
  syncBoosts: 1,
  badges: [],
  discoveredDex: ['whale'],
  completedQuests: [],
  team: [makeSpirit('whale', 3)],
  owned: ['out_violet', 'hair_dark', 'skin_none'],
  equipped: { outfits: 'out_violet', hairs: 'hair_dark', skins: 'skin_none' }
});

let state = defaultState();
function saveState() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (_) {}
  el.shopGems.textContent = String(state.gems);
}
function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.team) && parsed.team.length > 0) return parsed;
    }
  } catch (_) {}
  return null;
}

function getEquipped(cat) {
  const id = state.equipped[cat];
  return window.RPG_SHOP[cat].find((x) => x.id === id) || window.RPG_SHOP[cat][0];
}

// Runtime World State
let mode = 'title';
let zone = window.ZONES.seoul;
let wildEntities = [];
let companionPos = { x: 13.0, y: 34.4 };
let walkTarget = null;
let nearbyAction = null;
let playerAngle = 0.6;
let currentDistrict = '';
let districtToastTimer = 0;
let tick = 0;
const keys = {};

function getDistrictName(px, py) {
  if (!zone.districts) return zone.name;
  const d = zone.districts.find((r) => px >= r.x1 && px <= r.x2 && py >= r.y1 && py <= r.y2);
  return d ? d.name : zone.name;
}

function enterZone(zoneId, customSpawn = null) {
  state.zoneId = zoneId;
  zone = window.ZONES[zoneId];
  const sp = customSpawn || zone.spawn;
  state.player.x = sp.x;
  state.player.y = sp.y;
  companionPos.x = sp.x - 0.85;
  companionPos.y = sp.y + 0.3;
  walkTarget = null;

  wildEntities = zone.wildSpawns.map((w, i) => ({
    id: `wild_${zoneId}_${i}`,
    species: w.species,
    lvl: w.lvl,
    homeX: w.x, homeY: w.y,
    x: w.x, y: w.y,
    phase: i * 1.7,
    respawn: 0
  }));

  scene3d.loadZone(zone, wildEntities);
  scene3d.updateAvatarCosmetics(getEquipped('outfits'), getEquipped('hairs'));
  if (zoneId === 'tokyo') checkQuest('q_tokyo_trip');
  saveState();
  window.rpgAudio.startMusic('town');
}

function isBlocked(gx, gy) {
  if (gx < 1.2 || gy < 3.4 || gx > zone.size - 1.2 || gy > zone.size - 1.2) return true;
  // River collision (passable ONLY on wooden bridges!)
  if (zone.river) {
    const rv = zone.river;
    if (gx > rv.x - 0.25 && gx < rv.x + rv.w + 0.25) {
      const onBridge = rv.bridges.some((bz) => Math.abs(gy - bz) < 1.45);
      if (!onBridge) return true;
    }
  }
  for (const b of zone.buildings) {
    if (gx > b.x - 0.35 && gx < b.x + b.w + 0.35 && gy > b.y - 0.35 && gy < b.y + b.h + 0.35) return true;
  }
  for (const p of zone.props) {
    const rad = p.type === 'fountain' ? 1.5 : p.type === 'tree' ? 0.55 : 0.45;
    if (Math.hypot(gx - p.x, gy - p.y) < rad) return true;
  }
  return false;
}

function findNearbyInteraction() {
  const px = state.player.x;
  const py = state.player.y;
  for (const w of wildEntities) {
    if (w.respawn > 0) continue;
    if (Math.hypot(px - w.x, py - w.y) < 1.55) {
      const sp = window.SPIRIT_SPECIES[w.species];
      return { label: `🎵 Rencontrer ${sp.name} (Niv.${w.lvl}) [E]`, run: () => startWildBattle(w) };
    }
  }
  for (const npc of zone.npcs) {
    if (Math.hypot(px - npc.x, py - npc.y) < 1.6) {
      return { label: `💬 Parler à ${npc.name.split(' ')[0]} [E]`, run: () => showDialogue(npc.icon, npc.name, npc.text) };
    }
  }
  for (const b of zone.buildings) {
    if (!b.interact) continue;
    const cx = b.x + b.w / 2;
    const cy = b.y + b.h / 2;
    if (Math.hypot(px - cx, py - cy) < Math.max(b.w, b.h) * 0.65 + 1.4) {
      return { label: `${b.label} [E]`, run: () => triggerBuildingAction(b.interact) };
    }
  }
  for (const p of zone.props) {
    if (p.interact && Math.hypot(px - p.x, py - p.y) < 1.55) {
      return { label: '💚 Borne de Soin Starlight [E]', run: () => triggerBuildingAction(p.interact) };
    }
  }
  return null;
}

function triggerBuildingAction(act) {
  if (act === 'heal') {
    state.team.forEach((s) => (s.hp = s.maxHp));
    window.rpgAudio.playHeal();
    saveState();
    showDialogue('☕', 'CAFÉ STARLIGHT', 'Toute ton équipe d’Esprits Musicaux a récupéré 100% de ses PV !');
  } else if (act === 'shop') {
    openShop();
  } else if (act === 'train_tokyo') {
    if (!state.badges.includes('Badge de Séoul')) {
      showDialogue('🚆', 'QUAI BORA-EXPRESS', "« Le train pour Tokyo part dès que tu obtiens le Badge de Séoul ! Va défier SORA à l'Arène de Séoul. »");
    } else {
      showDialogue('🚆', 'QUAI BORA-EXPRESS', 'Le Bora-Express est prêt à partir pour Tokyo ! Embarquer maintenant ?', [
        { label: '🚆 Partir à Tokyo', primary: true, onClick: () => { closeDialogue(); enterZone('tokyo'); } },
        { label: 'Rester à Séoul', onClick: closeDialogue }
      ]);
    }
  } else if (act === 'train_seoul') {
    showDialogue('🚆', 'QUAI BORA-EXPRESS', 'Prendre le train de nuit pour retourner à Séoul ?', [
      { label: '🚆 Retourner à Séoul', primary: true, onClick: () => { closeDialogue(); enterZone('seoul'); } },
      { label: 'Rester à Tokyo', onClick: closeDialogue }
    ]);
  } else if (act === 'arena_seoul' || act === 'arena_tokyo') {
    const champ = zone.champion;
    const alreadyWon = state.badges.includes(champ.badge);
    showDialogue(
      '🏟️', champ.name,
      alreadyWon ? `« Tu as déjà remporté le ${champ.badge} ! Tenter le Mode Rappel (+120 💎) ? »` : champ.intro,
      [
        { label: alreadyWon ? '🔥 Mode Rappel (+120 💎)' : '⚔️ Défier le Champion !', primary: true, onClick: () => { closeDialogue(); startChampionBattle(champ, alreadyWon); } },
        { label: 'Plus tard', onClick: closeDialogue }
      ]
    );
  }
}

function showDialogue(portrait, speaker, text, buttons = null) {
  mode = 'dialogue';
  walkTarget = null;
  el.interactPill.classList.add('hidden');
  el.dlgPortrait.textContent = portrait;
  el.dlgSpeaker.textContent = speaker;
  el.dlgText.textContent = text;
  el.dlgActions.innerHTML = '';
  const list = buttons || [{ label: 'Continuer [E]', primary: true, onClick: closeDialogue }];
  list.forEach((b) => {
    const btn = document.createElement('button');
    btn.className = b.primary ? 'btn-primary btn-sm' : 'btn-secondary btn-sm';
    btn.textContent = b.label;
    btn.addEventListener('click', () => { window.rpgAudio.playClick(); b.onClick(); });
    el.dlgActions.appendChild(btn);
  });
  el.dialogueOverlay.classList.remove('hidden');
}

function closeDialogue() {
  el.dialogueOverlay.classList.add('hidden');
  mode = 'explore';
}

function checkQuest(qId) {
  if (state.completedQuests.includes(qId)) return;
  const q = window.QUESTS.find((x) => x.id === qId);
  if (!q) return;
  state.completedQuests.push(qId);
  state.gems += q.reward;
  window.rpgAudio.playLevelUp();
  saveState();
}

// --- Turn-Based RPG Battle ---
let battle = null;
let timingAnim = null;
let syncAnim = null;
const bpCtx = el.bPlayerCanvas.getContext('2d');
const beCtx = el.bEnemyCanvas.getContext('2d');

function startWildBattle(wildEnt) {
  battle = {
    isChampion: false, hardMode: false, wildEnt, champ: null,
    enemyTeam: [makeSpirit(wildEnt.species, wildEnt.lvl)],
    enemyIdx: 0,
    activeIdx: Math.max(0, state.team.findIndex((s) => s.hp > 0)),
    encore: 0, lastMoveType: null, busy: false
  };
  openBattleUI(`RENCONTRE SAUVAGE • ${zone.name.toUpperCase()}`);
}

function startChampionBattle(champ, hardMode) {
  const bonus = hardMode ? 2 : 0;
  battle = {
    isChampion: true, hardMode, wildEnt: null, champ,
    enemyTeam: champ.team.map((t) => makeSpirit(t.species, t.lvl + bonus)),
    enemyIdx: 0,
    activeIdx: Math.max(0, state.team.findIndex((s) => s.hp > 0)),
    encore: 0, lastMoveType: null, busy: false
  };
  openBattleUI(`ARÈNE • ${champ.name.toUpperCase()}`);
}

function openBattleUI(banner) {
  mode = 'battle';
  walkTarget = null;
  el.interactPill.classList.add('hidden');
  el.battleBanner.textContent = banner;
  el.screenBattle.classList.remove('hidden');
  window.rpgAudio.startMusic('battle');
  renderBattleState("Un duel musical commence ! Choisis une attaque ou synchronise l'Esprit.");
}

function renderBattleState(logText) {
  if (!battle) return;
  const p = state.team[battle.activeIdx];
  const e = battle.enemyTeam[battle.enemyIdx];
  const pd = spiritDisplay(p);
  const ed = spiritDisplay(e);

  el.bPName.textContent = pd.name;
  el.bPType.textContent = pd.type;
  el.bPLvl.textContent = `Niv. ${p.lvl}`;
  el.bPHpFill.style.width = `${Math.max(0, (p.hp / p.maxHp) * 100)}%`;
  el.bPHpText.textContent = `${p.hp} / ${p.maxHp} PV`;
  el.bPXpFill.style.width = `${Math.min(100, (p.xp / p.xpNext) * 100)}%`;

  el.bEName.textContent = ed.name;
  el.bEType.textContent = ed.type;
  el.bELvl.textContent = `Niv. ${e.lvl}`;
  el.bEHpFill.style.width = `${Math.max(0, (e.hp / e.maxHp) * 100)}%`;
  el.bEHpText.textContent = `${e.hp} / ${e.maxHp} PV`;

  el.bEncoreFill.style.width = `${battle.encore}%`;
  el.bEncorePct.textContent = `${battle.encore}%`;
  el.btnBEncore.disabled = battle.busy || battle.encore < 100;
  el.btnBEncore.textContent = battle.encore >= 100 ? '✦ LANCER ENCORE !' : `✦ ENCORE (${battle.encore}%)`;
  el.btnBSynchro.disabled = battle.busy || battle.isChampion;
  el.btnBFlee.disabled = battle.busy || battle.isChampion;
  el.bPotions.textContent = String(state.potions);
  el.btnBPotion.disabled = battle.busy || state.potions <= 0;
  el.btnBSwitch.disabled = battle.busy || state.team.length <= 1;

  if (logText) el.bLog.textContent = logText;

  el.bMoves.innerHTML = pd.moves
    .map((m, idx) => {
      const mult = m.power ? window.getTypeMult(m.type, ed.type) : 1;
      const effTag = mult > 1 ? ' • SUPER EFFICACE!' : mult < 1 ? ' • Peu efficace' : '';
      const duoTag = battle.lastMoveType && battle.lastMoveType !== m.type && m.power ? ' • ✦ DUO' : '';
      return `<button class="move-btn" data-move="${idx}" ${battle.busy ? 'disabled' : ''}>
        <span class="move-name">${m.name}</span>
        <span class="move-meta">${m.type}${effTag}${duoTag}</span>
      </button>`;
    })
    .join('');

  el.bMoves.querySelectorAll('.move-btn').forEach((btn) => {
    btn.addEventListener('click', () => runPlayerMove(Number(btn.dataset.move)));
  });
}

function runPlayerMove(moveIdx) {
  if (!battle || battle.busy) return;
  battle.busy = true;
  const p = state.team[battle.activeIdx];
  const pd = spiritDisplay(p);
  const move = pd.moves[moveIdx];
  if (move.heal) {
    p.hp = Math.min(p.maxHp, p.hp + move.heal);
    battle.encore = Math.min(100, battle.encore + 20);
    window.rpgAudio.playHeal();
    renderBattleState(`${pd.name} chante ${move.name} et récupère +${move.heal} PV !`);
    setTimeout(enemyTurn, 800);
    return;
  }
  startTimingChallenge((critBonus) => executeAttack(move, critBonus));
}

function startTimingChallenge(onDone) {
  el.timingWidget.classList.remove('hidden');
  let pos = 0;
  let finished = false;
  const finish = (pressed) => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(timingAnim);
    el.timingWidget.classList.add('hidden');
    onDone(pressed && pos >= 38 && pos <= 62 ? 1.25 : 1.0);
  };
  el.btnTimingHit.onclick = () => finish(true);
  const onKey = (ev) => {
    if (ev.code === 'Space') { ev.preventDefault(); window.removeEventListener('keydown', onKey); finish(true); }
  };
  window.addEventListener('keydown', onKey);
  const step = () => {
    pos += 2.3;
    el.twNeedle.style.left = `${Math.min(96, pos)}%`;
    if (pos >= 100) { window.removeEventListener('keydown', onKey); finish(false); return; }
    timingAnim = requestAnimationFrame(step);
  };
  timingAnim = requestAnimationFrame(step);
}

function executeAttack(move, critBonus) {
  const p = state.team[battle.activeIdx];
  const e = battle.enemyTeam[battle.enemyIdx];
  const pd = spiritDisplay(p);
  const ed = spiritDisplay(e);
  const typeMult = window.getTypeMult(move.type, ed.type);
  const isDuo = battle.lastMoveType && battle.lastMoveType !== move.type;
  battle.lastMoveType = move.type;
  const duoMult = isDuo ? 1.3 : 1.0;

  if (isDuo) {
    el.bDuoBadge.classList.remove('hidden');
    setTimeout(() => el.bDuoBadge.classList.add('hidden'), 1100);
  }

  const dmg = Math.max(4, Math.round((move.power + p.atk * 0.65 - e.def * 0.35) * typeMult * duoMult * critBonus));
  e.hp = Math.max(0, e.hp - dmg);
  battle.encore = Math.min(100, battle.encore + (critBonus > 1 ? 30 : 22));
  el.bEnemyWrap.classList.add('shake');
  setTimeout(() => el.bEnemyWrap.classList.remove('shake'), 280);
  if (critBonus > 1 || typeMult > 1) window.rpgAudio.playCrit();
  else window.rpgAudio.playHit();

  const extras = [];
  if (critBonus > 1) extras.push('PARFAIT +25%!');
  if (isDuo) extras.push('ACCORD DUO!');
  if (typeMult > 1) extras.push('SUPER EFFICACE!');
  renderBattleState(`${pd.name} lance ${move.name} (${dmg} dégâts) ${extras.join(' ')}`);

  if (e.hp <= 0) setTimeout(handleEnemyDefeated, 800);
  else setTimeout(enemyTurn, 850);
}

function triggerEncoreUltimate() {
  if (!battle || battle.busy || battle.encore < 100) return;
  battle.busy = true;
  battle.encore = 0;
  const p = state.team[battle.activeIdx];
  const e = battle.enemyTeam[battle.enemyIdx];
  const dmg = Math.round(22 + p.atk * 1.1);
  e.hp = Math.max(0, e.hp - dmg);
  p.hp = Math.min(p.maxHp, p.hp + 10);
  window.rpgAudio.playEncore();
  el.bEnemyWrap.classList.add('shake');
  setTimeout(() => el.bEnemyWrap.classList.remove('shake'), 320);
  renderBattleState(`✦ REFRAIN ULTIME ENCORE ! ${dmg} dégâts cosmiques & +10 PV !`);
  if (e.hp <= 0) setTimeout(handleEnemyDefeated, 900);
  else setTimeout(enemyTurn, 950);
}

function startSynchroCapture() {
  if (!battle || battle.busy || battle.isChampion) return;
  battle.busy = true;
  el.synchroWidget.classList.remove('hidden');
  renderBattleState('Synchronise la fréquence 52 Hz au moment où le cercle cyan touche l’anneau doré !');

  let size = 94;
  let done = false;
  const e = battle.enemyTeam[battle.enemyIdx];
  const tolerance = 14 + (1 - e.hp / e.maxHp) * 16 + (state.syncBoosts > 0 ? 8 : 0);

  const resolve = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(syncAnim);
    el.synchroWidget.classList.add('hidden');
    if (Math.abs(size - 54) <= tolerance) {
      if (state.syncBoosts > 0) state.syncBoosts--;
      window.rpgAudio.playCapture();
      if (!state.discoveredDex.includes(e.speciesId)) state.discoveredDex.push(e.speciesId);
      if (state.team.length < 4) { e.hp = e.maxHp; state.team.push(e); }
      state.gems += 35;
      checkQuest('q_capture');
      if (battle.wildEnt) battle.wildEnt.respawn = 450;
      renderBattleState(`✦ SYNCHRO RÉUSSIE ! ${spiritDisplay(e).name} rejoint ton équipe (+35 💎) !`);
      saveState();
      setTimeout(closeBattle, 1300);
    } else {
      window.rpgAudio.playError();
      renderBattleState(`Synchronisation manquée ! Affaiblis encore ${spiritDisplay(e).name}.`);
      setTimeout(enemyTurn, 900);
    }
  };
  el.btnSyncTap.onclick = resolve;
  const step = () => {
    size -= 1.35;
    el.syncMoving.style.width = `${Math.max(20, size)}px`;
    el.syncMoving.style.height = `${Math.max(20, size)}px`;
    if (size <= 24) { resolve(); return; }
    syncAnim = requestAnimationFrame(step);
  };
  syncAnim = requestAnimationFrame(step);
}

function enemyTurn() {
  if (!battle) return;
  const p = state.team[battle.activeIdx];
  const e = battle.enemyTeam[battle.enemyIdx];
  const ed = spiritDisplay(e);
  const move = ed.moves.find((m) => m.power > 0) || ed.moves[0];
  const dmg = Math.max(3, Math.round((move.power + e.atk * 0.5 - p.def * 0.4)));
  p.hp = Math.max(0, p.hp - dmg);
  el.bPlayerWrap.classList.add('shake');
  setTimeout(() => el.bPlayerWrap.classList.remove('shake'), 280);
  window.rpgAudio.playHit();

  if (p.hp <= 0) {
    const nextAlive = state.team.findIndex((s) => s.hp > 0);
    if (nextAlive !== -1) {
      battle.activeIdx = nextAlive;
      battle.busy = false;
      renderBattleState(`${spiritDisplay(p).name} est épuisé ! ${spiritDisplay(state.team[nextAlive]).name} prend le relais !`);
    } else {
      renderBattleState('Ton équipe est épuisée… Retour au Café Starlight !');
      setTimeout(() => { state.team.forEach((s) => (s.hp = s.maxHp)); closeBattle(); }, 1400);
    }
  } else {
    battle.busy = false;
    renderBattleState(`${ed.name} utilise ${move.name} (${dmg} dégâts) ! À ton tour !`);
  }
}

function handleEnemyDefeated() {
  if (!battle) return;
  const defeated = battle.enemyTeam[battle.enemyIdx];
  const xpGain = 22 + defeated.lvl * 10;
  let evoMsg = '';
  state.team.forEach((s) => {
    s.xp += xpGain;
    while (s.xp >= s.xpNext) {
      s.xp -= s.xpNext; s.lvl++; s.xpNext = s.lvl * 35;
      s.maxHp += 4; s.hp = s.maxHp; s.atk += 2; s.def += 1;
      window.rpgAudio.playLevelUp();
      if (s.lvl === 5) evoMsg = ` ✦ ${spiritDisplay(s).name} a évolué !`;
    }
  });

  if (battle.enemyIdx + 1 < battle.enemyTeam.length) {
    battle.enemyIdx++;
    battle.busy = false;
    renderBattleState(`+${xpGain} XP partagé !${evoMsg} Le Champion envoie ${spiritDisplay(battle.enemyTeam[battle.enemyIdx]).name} !`);
    return;
  }

  const gemReward = battle.isChampion ? (battle.hardMode ? 120 : 150) : 30;
  state.gems += gemReward;
  if (battle.wildEnt) battle.wildEnt.respawn = 450;
  let badgeMsg = '';
  if (battle.isChampion) {
    if (!state.badges.includes(battle.champ.badge)) {
      state.badges.push(battle.champ.badge);
      badgeMsg = ` 🏅 ${battle.champ.badge} obtenu !`;
    }
    if (battle.champ.id === 'champ_seoul') checkQuest('q_seoul_badge');
    if (battle.champ.id === 'champ_tokyo') checkQuest('q_tokyo_badge');
  }
  saveState();
  window.rpgAudio.playCapture();
  renderBattleState(`Victoire ! +${xpGain} XP partagé & +${gemReward} 💎 !${evoMsg}${badgeMsg}`);
  setTimeout(closeBattle, 1550);
}

function closeBattle() {
  cancelAnimationFrame(timingAnim);
  cancelAnimationFrame(syncAnim);
  el.timingWidget.classList.add('hidden');
  el.synchroWidget.classList.add('hidden');
  el.screenBattle.classList.add('hidden');
  battle = null;
  mode = 'explore';
  window.rpgAudio.startMusic('town');
}

// --- Style 3 Diegetic 2D Overlay HUD ---
function drawHUD() {
  hudCtx.clearRect(0, 0, VW, VH);
  if (mode === 'title' || mode === 'battle') return;

  const outfit = getEquipped('outfits');
  const hair = getEquipped('hairs');
  const skin = getEquipped('skins');

  const drawPortrait = (x, y, r, ringCol, drawFn, barPct, barCol) => {
    hudCtx.save();
    hudCtx.fillStyle = 'rgba(20, 14, 42, 0.85)';
    hudCtx.beginPath(); hudCtx.arc(x, y, r, 0, Math.PI * 2); hudCtx.fill();
    hudCtx.save();
    hudCtx.beginPath(); hudCtx.arc(x, y, r - 2, 0, Math.PI * 2); hudCtx.clip();
    drawFn();
    hudCtx.restore();
    hudCtx.strokeStyle = ringCol;
    hudCtx.lineWidth = 3;
    hudCtx.beginPath(); hudCtx.arc(x, y, r, 0, Math.PI * 2); hudCtx.stroke();
    hudCtx.fillStyle = 'rgba(10, 8, 22, 0.8)';
    hudCtx.beginPath(); hudCtx.roundRect(x - r + 4, y + r + 5, (r - 4) * 2, 7, 4); hudCtx.fill();
    hudCtx.fillStyle = barCol;
    hudCtx.beginPath(); hudCtx.roundRect(x - r + 4, y + r + 5, (r - 4) * 2 * Math.max(0.05, Math.min(1, barPct)), 7, 4); hudCtx.fill();
    hudCtx.restore();
  };

  const lead = state.team[0];
  drawPortrait(48, 44, 28, '#e0f2fe', () => {
    window.Style3Art.drawIllustratedTrainer(hudCtx, 48, 80, outfit, hair, false, 1, 0);
  }, lead ? lead.xp / lead.xpNext : 0.4, '#38bdf8');

  state.team.slice(0, 2).forEach((s, i) => {
    const cx = 114 + i * 62;
    drawPortrait(cx, 44, 24, spiritDisplay(s).color, () => {
      window.Style3Art.drawLuminousSpirit(hudCtx, s.speciesId, cx, 46, 0.85, tick, skin.aura);
    }, s.hp / s.maxHp, '#34d399');
  });

  // Floating Gem Counter
  const gx = 114 + Math.min(2, state.team.length) * 62;
  hudCtx.save();
  hudCtx.shadowColor = '#c084fc';
  hudCtx.shadowBlur = 12;
  hudCtx.fillStyle = '#e9d5ff';
  hudCtx.beginPath();
  hudCtx.moveTo(gx, 26); hudCtx.lineTo(gx + 9, 40); hudCtx.lineTo(gx, 54); hudCtx.lineTo(gx - 9, 40);
  hudCtx.closePath();
  hudCtx.fill();
  hudCtx.shadowBlur = 0;
  hudCtx.fillStyle = '#fef3c7';
  hudCtx.font = '800 13px JetBrains Mono, monospace';
  hudCtx.fillText(`${state.gems}`, gx + 14, 45);
  hudCtx.restore();

  // Top-right: Live District Name + Detailed Minimap Radar
  const mapCx = VW - 54;
  const mapCy = 54;
  const mapR = 38;
  hudCtx.save();
  hudCtx.fillStyle = 'rgba(18, 16, 36, 0.82)';
  hudCtx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  hudCtx.lineWidth = 1.5;
  hudCtx.beginPath(); hudCtx.roundRect(VW - 280, 24, 232, 48, 24); hudCtx.fill(); hudCtx.stroke();
  hudCtx.fillStyle = '#f8fafc';
  hudCtx.font = '800 11.5px Outfit, sans-serif';
  hudCtx.textAlign = 'left';
  hudCtx.fillText(`🌙 ${currentDistrict || zone.name}`, VW - 266, 44);
  hudCtx.fillStyle = '#cbd5e1';
  hudCtx.font = '700 10px JetBrains Mono, monospace';
  hudCtx.fillText(`21:45 • 🏅 ${state.badges.length}/2 • [SHIFT]`, VW - 266, 60);

  // Clipped Minimap showing River, Parks, Buildings & Wild Spirits!
  hudCtx.save();
  hudCtx.beginPath(); hudCtx.arc(mapCx, mapCy, mapR, 0, Math.PI * 2); hudCtx.fillStyle = 'rgba(15, 20, 38, 0.94)'; hudCtx.fill();
  hudCtx.clip();
  const scale = 2.1;
  const toMini = (wx, wy) => ({ x: mapCx + (wx - state.player.x) * scale, y: mapCy + (wy - state.player.y) * scale });

  if (zone.river) {
    const rp = toMini(zone.river.x, 0);
    hudCtx.fillStyle = 'rgba(14, 165, 233, 0.55)';
    hudCtx.fillRect(rp.x, mapCy - mapR, zone.river.w * scale, mapR * 2);
  }
  (zone.parks || []).forEach((pk) => {
    const pp = toMini(pk.x, pk.y);
    hudCtx.fillStyle = 'rgba(52, 211, 153, 0.35)';
    hudCtx.fillRect(pp.x, pp.y, pk.w * scale, pk.h * scale);
  });
  zone.buildings.forEach((b) => {
    const bp = toMini(b.x, b.y);
    hudCtx.fillStyle = b.style === 'arena' ? '#f472b6' : '#a855f7';
    hudCtx.fillRect(bp.x, bp.y, b.w * scale, b.h * scale);
  });
  wildEntities.forEach((w) => {
    if (w.respawn > 0) return;
    const wp = toMini(w.x, w.y);
    hudCtx.fillStyle = '#fbbf24';
    hudCtx.beginPath(); hudCtx.arc(wp.x, wp.y, 2.5, 0, Math.PI * 2); hudCtx.fill();
  });
  hudCtx.restore();

  hudCtx.strokeStyle = 'rgba(226, 232, 240, 0.6)';
  hudCtx.lineWidth = 2;
  hudCtx.beginPath(); hudCtx.arc(mapCx, mapCy, mapR, 0, Math.PI * 2); hudCtx.stroke();
  hudCtx.fillStyle = '#ffffff';
  hudCtx.beginPath();
  hudCtx.moveTo(mapCx, mapCy - 6); hudCtx.lineTo(mapCx + 4.5, mapCy + 5); hudCtx.lineTo(mapCx - 4.5, mapCy + 5);
  hudCtx.closePath(); hudCtx.fill();
  hudCtx.fillStyle = '#ef4444';
  hudCtx.beginPath(); hudCtx.arc(mapCx, mapCy - mapR, 7, 0, Math.PI * 2); hudCtx.fill();
  hudCtx.fillStyle = '#fff';
  hudCtx.font = 'bold 8px Outfit, sans-serif';
  hudCtx.textAlign = 'center';
  hudCtx.fillText('N', mapCx, mapCy - mapR + 3);
  hudCtx.restore();

  // Pokémon-style District Transition Banner
  if (districtToastTimer > 0) {
    districtToastTimer--;
    hudCtx.save();
    hudCtx.globalAlpha = Math.min(1, districtToastTimer / 25);
    hudCtx.fillStyle = 'rgba(14, 10, 34, 0.88)';
    hudCtx.strokeStyle = '#fbbf24';
    hudCtx.lineWidth = 1.5;
    hudCtx.beginPath(); hudCtx.roundRect(VW / 2 - 145, 22, 290, 36, 18); hudCtx.fill(); hudCtx.stroke();
    hudCtx.fillStyle = '#fef3c7';
    hudCtx.font = '800 13px Outfit, sans-serif';
    hudCtx.textAlign = 'center';
    hudCtx.fillText(`✦ ${currentDistrict} ✦`, VW / 2, 45);
    hudCtx.restore();
  }

  // Bottom-left: XP bar
  hudCtx.save();
  hudCtx.fillStyle = '#e2e8f0';
  hudCtx.font = '800 11px Outfit, sans-serif';
  hudCtx.fillText(`XP  NIV.${lead ? lead.lvl : 1}`, 22, VH - 20);
  hudCtx.fillStyle = 'rgba(14, 12, 30, 0.72)';
  hudCtx.strokeStyle = 'rgba(255,255,255,0.28)';
  hudCtx.beginPath(); hudCtx.roundRect(92, VH - 29, 130, 10, 5); hudCtx.fill(); hudCtx.stroke();
  hudCtx.fillStyle = '#c084fc';
  const xpPct = lead ? Math.min(1, lead.xp / lead.xpNext) : 0.25;
  hudCtx.beginPath(); hudCtx.roundRect(92, VH - 29, Math.max(10, 130 * xpPct), 10, 5); hudCtx.fill();
  hudCtx.restore();
}

// --- Main Loop ---
function loop() {
  tick++;
  let isWalking = false;
  const isSprinting = !!keys['shift'];

  if (mode === 'explore') {
    let sx = 0, sy = 0;
    if (keys['arrowleft'] || keys['q'] || keys['a']) sx -= 1;
    if (keys['arrowright'] || keys['d']) sx += 1;
    if (keys['arrowup'] || keys['z'] || keys['w']) sy += 1;
    if (keys['arrowdown'] || keys['s']) sy -= 1;

    const spd = isSprinting ? 0.165 : 0.11;
    let dx = 0, dy = 0;
    if (sx !== 0 || sy !== 0) {
      walkTarget = null;
      // Exact camera-projected screen movement!
      const { fwd, right } = scene3d.getScreenMoveVectors();
      dx = fwd.x * sy + right.x * sx;
      dy = fwd.z * sy + right.z * sx;
      const len = Math.hypot(dx, dy) || 1;
      dx = (dx / len) * spd;
      dy = (dy / len) * spd;
    } else if (walkTarget) {
      const tx = walkTarget.x - state.player.x;
      const ty = walkTarget.y - state.player.y;
      const d = Math.hypot(tx, ty);
      if (d > 0.2) {
        dx = (tx / d) * spd;
        dy = (ty / d) * spd;
      } else {
        walkTarget = null;
      }
    }

    if (dx !== 0 || dy !== 0) {
      isWalking = true;
      playerAngle = Math.atan2(dx, dy);
      if (!isBlocked(state.player.x + dx, state.player.y)) state.player.x += dx;
      if (!isBlocked(state.player.x, state.player.y + dy)) state.player.y += dy;
    }

    // Track current district & trigger river crossing quest
    const distName = getDistrictName(state.player.x, state.player.y);
    if (distName !== currentDistrict) {
      currentDistrict = distName;
      districtToastTimer = 110;
    }
    if (zone.id === 'seoul' && state.player.x > 39) checkQuest('q_river');

    const cd = Math.hypot(state.player.x - companionPos.x, state.player.y - companionPos.y);
    if (cd > 1.15) {
      companionPos.x += (state.player.x - companionPos.x) * 0.085;
      companionPos.y += (state.player.y - companionPos.y) * 0.085;
    }

    wildEntities.forEach((w) => {
      if (w.respawn > 0) { w.respawn--; return; }
      w.x = w.homeX + Math.sin(tick * 0.018 + w.phase) * 0.6;
      w.y = w.homeY + Math.cos(tick * 0.02 + w.phase) * 0.6;
    });

    nearbyAction = findNearbyInteraction();
    if (nearbyAction) {
      el.interactPill.textContent = nearbyAction.label;
      el.interactPill.classList.remove('hidden');
    } else {
      el.interactPill.classList.add('hidden');
    }
  }

  const lead = state.team[0];
  const skin = getEquipped('skins');
  scene3d.syncAndRender({
    playerPos: state.player,
    playerAngle,
    isWalking,
    isSprinting,
    walkTarget,
    companionPos,
    leadSpecies: lead ? lead.speciesId : 'whale',
    skinAura: skin.aura,
    wildEntities,
    tick
  });
  drawHUD();

  if (mode === 'battle' && battle) {
    const p = state.team[battle.activeIdx];
    const e = battle.enemyTeam[battle.enemyIdx];
    bpCtx.clearRect(0, 0, 140, 140);
    beCtx.clearRect(0, 0, 140, 140);
    window.Style3Art.drawLuminousSpirit(bpCtx, p.speciesId, 70, 74, 2.0, tick, skin.aura);
    window.Style3Art.drawLuminousSpirit(beCtx, e.speciesId, 70, 74, 2.0, tick + 20, null);
  }

  requestAnimationFrame(loop);
}

// --- Modals (Team, Quests, Shop) ---
function openTeam() {
  mode = 'modal';
  el.teamGrid.innerHTML = state.team
    .map((s, i) => {
      const d = spiritDisplay(s);
      return `<div class="team-slot ${i === 0 ? 'leader' : ''}" data-idx="${i}">
        <div style="font-size:2rem;">${d.icon}</div>
        <strong>${d.name}</strong>
        <div style="font-size:0.75rem;color:#fbbf24;">${i === 0 ? '★ Leader (te suit en 3D)' : 'Cliquer = Leader'}</div>
        <div class="mono" style="font-size:0.75rem;color:#cbd5e1;">Niv.${s.lvl} • ${s.hp}/${s.maxHp} PV</div>
        <span class="type-badge">${d.type}</span>
      </div>`;
    })
    .join('');
  el.teamGrid.querySelectorAll('.team-slot').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.idx);
      if (idx > 0) {
        [state.team[0], state.team[idx]] = [state.team[idx], state.team[0]];
        window.rpgAudio.playClick(); saveState(); openTeam();
      }
    });
  });

  const allSpecies = Object.values(window.SPIRIT_SPECIES);
  el.dexProgress.textContent = `${state.discoveredDex.length}/${allSpecies.length}`;
  el.dexGrid.innerHTML = allSpecies
    .map((sp) => {
      const seen = state.discoveredDex.includes(sp.id);
      return `<div class="dex-item ${seen ? 'seen' : ''}"><div style="font-size:1.3rem;">${seen ? sp.icon : '❓'}</div><div>${seen ? sp.name : 'Inconnu'}</div></div>`;
    })
    .join('');
  el.screenTeam.classList.remove('hidden');
}

function openQuests() {
  mode = 'modal';
  el.questsList.innerHTML = window.QUESTS.map((q) => {
    const done = state.completedQuests.includes(q.id);
    return `<div class="quest-row ${done ? 'done' : ''}">
      <div><strong>${done ? '✓ ' : '✦ '}${q.title}</strong><div style="font-size:0.82rem;color:#cbd5e1;">${q.desc}</div></div>
      <span class="mono" style="color:${done ? '#34d399' : '#fbbf24'};font-weight:800;">${done ? 'TERMINÉ' : `+${q.reward} 💎`}</span>
    </div>`;
  }).join('');
  el.screenQuests.classList.remove('hidden');
}

let shopCat = 'outfits';
function openShop() {
  mode = 'modal';
  renderShop();
  el.screenShop.classList.remove('hidden');
}

function renderShop() {
  el.shopGems.textContent = String(state.gems);
  const list = window.RPG_SHOP[shopCat];
  el.shopGrid.innerHTML = list
    .map((item) => {
      const isCons = !!item.consumable;
      const owned = !isCons && state.owned.includes(item.id);
      const equipped = !isCons && state.equipped[shopCat] === item.id;
      const canBuy = state.gems >= item.price;
      return `<div class="shop-card ${equipped ? 'equipped' : ''}">
        <div class="sc-icon" style="background:${item.jacket || item.color || item.aura || 'rgba(168,85,247,0.22)'}">${item.icon}</div>
        <strong style="font-size:0.9rem;">${item.name}</strong>
        <div style="font-size:0.74rem;color:#cbd5e1;">${item.desc}</div>
        <button class="sc-btn ${equipped ? 'equipped' : owned ? 'owned' : ''}" data-id="${item.id}" ${!owned && !canBuy ? 'disabled' : ''}>
          ${equipped ? '✓ Équipé' : owned ? 'Équiper' : `Acheter • ${item.price} 💎`}
        </button>
      </div>`;
    })
    .join('');

  el.shopGrid.querySelectorAll('.sc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = list.find((x) => x.id === btn.dataset.id);
      if (!item) return;
      if (item.consumable) {
        if (state.gems >= item.price) { state.gems -= item.price; state[item.consumable] = (state[item.consumable] || 0) + 1; window.rpgAudio.playHeal(); }
      } else if (state.owned.includes(item.id)) {
        state.equipped[shopCat] = item.id; window.rpgAudio.playClick();
      } else if (state.gems >= item.price) {
        state.gems -= item.price; state.owned.push(item.id); state.equipped[shopCat] = item.id; window.rpgAudio.playCapture();
      }
      scene3d.updateAvatarCosmetics(getEquipped('outfits'), getEquipped('hairs'));
      saveState();
      renderShop();
    });
  });
}

function closeModals() {
  el.screenTeam.classList.add('hidden');
  el.screenQuests.classList.add('hidden');
  el.screenShop.classList.add('hidden');
  if (mode === 'modal') mode = 'explore';
}

// --- Events ---
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  keys[k] = true;
  if ((k === 'e' || e.code === 'Space') && !e.repeat) {
    if (mode === 'explore' && nearbyAction) { e.preventDefault(); nearbyAction.run(); }
    else if (mode === 'dialogue') { e.preventDefault(); const b = el.dlgActions.querySelector('button'); if (b) b.click(); }
  }
  if (k === 't' && mode === 'explore') openTeam();
  if (k === 'q' && mode === 'explore') openQuests();
  if (k === 'b' && mode === 'explore') openShop();
  if (k === 'escape' && mode === 'modal') closeModals();
});
window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

threeMount.addEventListener('pointerdown', (e) => {
  if (mode !== 'explore') return;
  const rect = threeMount.getBoundingClientRect();
  const ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  const ndcY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  const hit = scene3d.raycastGround(ndcX, ndcY);
  if (hit && hit.x >= 0 && hit.y >= 0 && hit.x < zone.size && hit.y < zone.size) {
    walkTarget = hit;
  }
});

el.interactPill.addEventListener('click', () => { if (mode === 'explore' && nearbyAction) nearbyAction.run(); });
el.btnTouchAct.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (mode === 'explore' && nearbyAction) nearbyAction.run();
  else if (mode === 'dialogue') closeDialogue();
});
document.querySelectorAll('.dp-btn').forEach((btn) => {
  const map = { up: 'arrowup', down: 'arrowdown', left: 'arrowleft', right: 'arrowright' };
  const k = map[btn.dataset.d];
  btn.addEventListener('pointerdown', (e) => { e.preventDefault(); keys[k] = true; });
  const off = () => { keys[k] = false; };
  btn.addEventListener('pointerup', off); btn.addEventListener('pointerleave', off); btn.addEventListener('pointercancel', off);
});

el.btnBEncore.addEventListener('click', triggerEncoreUltimate);
el.btnBSynchro.addEventListener('click', startSynchroCapture);
el.btnBSwitch.addEventListener('click', () => {
  if (!battle || battle.busy || state.team.length <= 1) return;
  const next = (battle.activeIdx + 1) % state.team.length;
  if (state.team[next].hp > 0) { battle.activeIdx = next; window.rpgAudio.playClick(); renderBattleState(`Relais ! ${spiritDisplay(state.team[next]).name} entre en scène !`); }
});
el.btnBPotion.addEventListener('click', () => {
  if (!battle || battle.busy || state.potions <= 0) return;
  battle.busy = true; state.potions--;
  const p = state.team[battle.activeIdx]; p.hp = Math.min(p.maxHp, p.hp + 25);
  window.rpgAudio.playHeal(); saveState();
  renderBattleState(`Potion d'Harmonie utilisée ! ${spiritDisplay(p).name} récupère +25 PV !`);
  setTimeout(enemyTurn, 800);
});
el.btnBFlee.addEventListener('click', () => { if (battle && !battle.busy && !battle.isChampion) { window.rpgAudio.playClick(); closeBattle(); } });

el.btnTeam.addEventListener('click', () => { if (mode === 'explore' || mode === 'modal') { closeModals(); openTeam(); } });
el.btnQuests.addEventListener('click', () => { if (mode === 'explore' || mode === 'modal') { closeModals(); openQuests(); } });
el.btnShop.addEventListener('click', () => { if (mode === 'explore' || mode === 'modal') { closeModals(); openShop(); } });
el.btnCloseTeam.addEventListener('click', closeModals);
el.btnCloseQuests.addEventListener('click', closeModals);
el.btnCloseShop.addEventListener('click', closeModals);
el.btnDemoGems.addEventListener('click', () => { state.gems += 500; window.rpgAudio.playHeal(); saveState(); renderShop(); });
el.shopTabs.querySelectorAll('.tab-btn').forEach((tab) => {
  tab.addEventListener('click', () => {
    el.shopTabs.querySelectorAll('.tab-btn').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active'); shopCat = tab.dataset.cat; renderShop();
  });
});
el.btnSound.addEventListener('click', () => { const on = window.rpgAudio.toggle(); el.btnSound.textContent = on ? '🔊' : '🔇'; });

function startAdventure(resume) {
  window.rpgAudio.init();
  if (resume) { const saved = loadState(); if (saved) state = saved; }
  else { state = defaultState(); saveState(); }
  el.screenTitle.classList.add('hidden');
  el.hudBottomRight.classList.remove('hidden');
  mode = 'explore';
  enterZone(state.zoneId, state.player);
  showDialogue('🐋', 'GUIDE BORA-EXPRESS', "Bienvenue dans Seoul Park en 3D ! Explore la place, capture des Esprits lumineux, change de tenue 3D à la Boutique, puis défie SORA à l'Arène !");
}

el.btnNewGame.addEventListener('click', () => startAdventure(false));
el.btnContinue.addEventListener('click', () => startAdventure(true));

const existing = loadState();
if (existing) el.btnContinue.classList.remove('hidden');
enterZone('seoul');
mode = 'title';
window.rpgAudio.stopMusic();
requestAnimationFrame(loop);
