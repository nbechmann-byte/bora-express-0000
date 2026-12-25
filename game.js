// STARLIGHT SPIRITS — Full-Bleed Style 3 2.5D Isometric Diorama & Turn-Based RPG

(() => {
  const SAVE_KEY = 'starlight_spirits_iso_rpg_v2';
  const canvas = document.getElementById('iso-canvas');
  const ctx = canvas.getContext('2d');
  const VW = canvas.width;  // 960
  const VH = canvas.height; // 540

  // Larger cozy isometric tiles + smooth camera follow so the world fills the entire 16:9 screen!
  const TILE_W = 88;
  const TILE_H = 44;
  let camX = 0;
  let camY = 0;

  function toIsoRaw(gx, gy) {
    return {
      x: (gx - gy) * (TILE_W / 2),
      y: (gx + gy) * (TILE_H / 2)
    };
  }

  function toIso(gx, gy) {
    const r = toIsoRaw(gx, gy);
    return { x: r.x - camX + VW / 2, y: r.y - camY + VH / 2 + 24 };
  }

  function fromIso(sx, sy) {
    const rx = sx - VW / 2 + camX;
    const ry = sy - VH / 2 - 24 + camY;
    const gx = (rx / (TILE_W / 2) + ry / (TILE_H / 2)) / 2;
    const gy = (ry / (TILE_H / 2) - rx / (TILE_W / 2)) / 2;
    return { x: gx, y: gy };
  }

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
    // Battle DOM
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

  // --- Spirit Factory ---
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

  // --- Game State ---
  const defaultState = () => ({
    zoneId: 'seoul',
    player: { x: 5, y: 7.2 },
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

  // --- World State ---
  let mode = 'title';
  let zone = window.ZONES.seoul;
  let wildEntities = [];
  let companionPos = { x: 4.3, y: 7.4 };
  let walkTarget = null;
  let nearbyAction = null;
  let playerFacing = 1;
  let tick = 0;
  const keys = {};

  const weatherParticles = Array.from({ length: 46 }, () => ({
    x: Math.random() * VW, y: Math.random() * VH,
    vx: -0.5 - Math.random() * 0.6, vy: 0.6 + Math.random() * 0.8,
    r: 2 + Math.random() * 2.5
  }));

  function enterZone(zoneId, customSpawn = null) {
    state.zoneId = zoneId;
    zone = window.ZONES[zoneId];
    const sp = customSpawn || zone.spawn;
    state.player.x = sp.x;
    state.player.y = sp.y;
    companionPos.x = sp.x - 0.75;
    companionPos.y = sp.y + 0.35;
    const targetCam = toIsoRaw(state.player.x, state.player.y);
    camX = targetCam.x;
    camY = targetCam.y;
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

    if (zoneId === 'tokyo') checkQuest('q_tokyo_trip');
    saveState();
    window.rpgAudio.startMusic('town');
  }

  function isBlocked(gx, gy) {
    if (gx < 0.4 || gy < 0.4 || gx > zone.size - 0.6 || gy > zone.size - 0.6) return true;
    for (const b of zone.buildings) {
      if (gx > b.x - 0.3 && gx < b.x + b.w - 0.1 && gy > b.y - 0.3 && gy < b.y + b.h - 0.1) return true;
    }
    for (const p of zone.props) {
      if (Math.hypot(gx - p.x, gy - p.y) < 0.55) return true;
    }
    return false;
  }

  function findNearbyInteraction() {
    const px = state.player.x;
    const py = state.player.y;
    for (const w of wildEntities) {
      if (w.respawn > 0) continue;
      if (Math.hypot(px - w.x, py - w.y) < 1.25) {
        const sp = window.SPIRIT_SPECIES[w.species];
        return { label: `🎵 Rencontrer ${sp.name} (Niv.${w.lvl}) [E]`, run: () => startWildBattle(w) };
      }
    }
    for (const npc of zone.npcs) {
      if (Math.hypot(px - npc.x, py - npc.y) < 1.3) {
        return { label: `💬 Parler à ${npc.name.split(' ')[0]} [E]`, run: () => showDialogue(npc.icon, npc.name, npc.text) };
      }
    }
    for (const b of zone.buildings) {
      const cx = b.x + b.w / 2 - 0.5;
      const cy = b.y + b.h / 2 - 0.5;
      if (Math.hypot(px - cx, py - cy) < Math.max(b.w, b.h) * 0.85 + 0.75) {
        return { label: `${b.label} [E]`, run: () => triggerBuildingAction(b.interact) };
      }
    }
    for (const p of zone.props) {
      if (p.interact && Math.hypot(px - p.x, py - p.y) < 1.25) {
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
        alreadyWon
          ? `« Tu as déjà remporté le ${champ.badge} ! Tenter le Mode Rappel (+120 💎) ? »`
          : champ.intro,
        [
          { label: alreadyWon ? '🔥 Mode Rappel (+120 💎)' : '⚔️ Défier le Champion !', primary: true, onClick: () => { closeDialogue(); startChampionBattle(champ, alreadyWon); } },
          { label: 'Plus tard', onClick: closeDialogue }
        ]
      );
    }
  }

  // --- Dialogue ---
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

  // =========================================================================
  // TURN-BASED RPG BATTLE ENGINE (Illustrated Luminous Spirit Canvases!)
  // =========================================================================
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
        return `
          <button class="move-btn" data-move="${idx}" ${battle.busy ? 'disabled' : ''}>
            <span class="move-name">${m.name}</span>
            <span class="move-meta">${m.type}${effTag}${duoTag}</span>
          </button>
        `;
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

  // =========================================================================
  // STYLE 3 FULL-BLEED DIORAMA + DIEGETIC HUD RENDERER
  // =========================================================================
  function drawStyle3HUD() {
    if (mode === 'title' || mode === 'battle') return;

    // 1. TOP-LEFT: Circular Illustrated Portraits (Trainer + up to 2 Spirits + Gem Crystal!)
    const outfit = getEquipped('outfits');
    const hair = getEquipped('hairs');
    const skin = getEquipped('skins');

    // Trainer Portrait Circle
    const drawCirclePortrait = (x, y, r, ringCol, drawInside, barPct, barCol) => {
      ctx.save();
      ctx.fillStyle = 'rgba(20, 14, 42, 0.85)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r - 2, 0, Math.PI * 2);
      ctx.clip();
      drawInside();
      ctx.restore();

      ctx.strokeStyle = ringCol;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();

      // Sleek HP/XP bar below circle
      ctx.fillStyle = 'rgba(10, 8, 22, 0.8)';
      ctx.beginPath();
      ctx.roundRect(x - r + 4, y + r + 5, (r - 4) * 2, 7, 4);
      ctx.fill();
      ctx.fillStyle = barCol;
      ctx.beginPath();
      ctx.roundRect(x - r + 4, y + r + 5, (r - 4) * 2 * Math.max(0.05, Math.min(1, barPct)), 7, 4);
      ctx.fill();
      ctx.restore();
    };

    const lead = state.team[0];
    drawCirclePortrait(48, 44, 28, '#e0f2fe', () => {
      window.Style3Art.drawIllustratedTrainer(ctx, 48, 80, outfit, hair, false, 1, 0);
    }, lead ? lead.xp / lead.xpNext : 0.4, '#38bdf8');

    state.team.slice(0, 2).forEach((s, i) => {
      const cx = 114 + i * 62;
      drawCirclePortrait(cx, 44, 24, spiritDisplay(s).color, () => {
        window.Style3Art.drawLuminousSpirit(ctx, s.speciesId, cx, 46, 0.85, tick, skin.aura);
      }, s.hp / s.maxHp, '#34d399');
    });

    // Floating Starlight Gem Crystal + Count
    const gx = 114 + Math.min(2, state.team.length) * 62;
    ctx.save();
    ctx.shadowColor = '#c084fc';
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#e9d5ff';
    ctx.beginPath();
    ctx.moveTo(gx, 26); ctx.lineTo(gx + 9, 40); ctx.lineTo(gx, 54); ctx.lineTo(gx - 9, 40);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#fef3c7';
    ctx.font = '800 13px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${state.gems}`, gx + 14, 45);
    ctx.restore();

    // 2. TOP-RIGHT: Translucent Location/Clock Pill + Live Circular Minimap Radar (exact Style 3!)
    const mapCx = VW - 52;
    const mapCy = 52;
    const mapR = 36;

    // Location & Time Pill
    ctx.save();
    ctx.fillStyle = 'rgba(18, 16, 36, 0.78)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(VW - 230, 24, 180, 46, 23);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 12px Outfit, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`🌙 ${zone.id === 'seoul' ? 'SEOUL PARK' : 'TOKYO NEON'}`, VW - 216, 44);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 11px JetBrains Mono, monospace';
    ctx.fillText(`21:45  •  🏅 ${state.badges.length}/2`, VW - 216, 60);

    // Circular Minimap Radar
    ctx.fillStyle = 'rgba(15, 20, 38, 0.9)';
    ctx.beginPath();
    ctx.arc(mapCx, mapCy, mapR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Radar crosshairs
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(mapCx - mapR + 4, mapCy); ctx.lineTo(mapCx + mapR - 4, mapCy);
    ctx.moveTo(mapCx, mapCy - mapR + 4); ctx.lineTo(mapCx, mapCy + mapR - 4);
    ctx.stroke();

    // Wild spirits dots on minimap
    wildEntities.forEach((w) => {
      if (w.respawn > 0) return;
      const dx = ((w.x - state.player.x) / zone.size) * mapR * 1.6;
      const dy = ((w.y - state.player.y) / zone.size) * mapR * 1.6;
      if (Math.hypot(dx, dy) < mapR - 5) {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.arc(mapCx + dx, mapCy + dy, 2.8, 0, Math.PI * 2); ctx.fill();
      }
    });

    // Player center arrow on minimap
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(mapCx, mapCy - 6);
    ctx.lineTo(mapCx + 4.5, mapCy + 5);
    ctx.lineTo(mapCx - 4.5, mapCy + 5);
    ctx.closePath();
    ctx.fill();

    // Red N North badge
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(mapCx, mapCy - mapR, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 8px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('N', mapCx, mapCy - mapR + 3);
    ctx.restore();

    // 3. BOTTOM-LEFT: Sleek XP Bar (exact Style 3!)
    ctx.save();
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '800 11px Outfit, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`XP  NIV.${lead ? lead.lvl : 1}`, 22, VH - 20);
    ctx.fillStyle = 'rgba(14, 12, 30, 0.72)';
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(92, VH - 29, 130, 10, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#c084fc';
    const xpPct = lead ? Math.min(1, lead.xp / lead.xpNext) : 0.25;
    ctx.beginPath();
    ctx.roundRect(92, VH - 29, Math.max(10, 130 * xpPct), 10, 5);
    ctx.fill();
    ctx.restore();
  }

  function drawWorld() {
    // 1. Cozy Deep Midnight Backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, VH);
    bg.addColorStop(0, zone.id === 'tokyo' ? '#120e24' : '#19142e');
    bg.addColorStop(1, '#261e3d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, VW, VH);

    // 2. Full-bleed Seamless Cobblestone Isometric Ground (with outer border padding!)
    for (let gx = -3; gx < zone.size + 4; gx++) {
      for (let gy = -3; gy < zone.size + 4; gy++) {
        const p = toIso(gx, gy);
        if (p.x < -TILE_W || p.x > VW + TILE_W || p.y < -TILE_H || p.y > VH + TILE_H) continue;
        const inMap = gx >= 0 && gy >= 0 && gx < zone.size && gy < zone.size;
        const isRoad = gx === 5 || gy === 5;
        const isPark = gx >= 6 && gy >= 3 && gy <= 8 && !isRoad;
        const kind = !inMap ? 'road' : isRoad ? 'road' : isPark ? 'park' : 'plaza';
        window.Style3Art.drawCobbleTile(ctx, p.x, p.y + TILE_H / 2, TILE_W, TILE_H, kind, gx, gy, zone.id);
      }
    }

    // 3. Diagonal Elevated Metro Viaduct + Purple Bora-Express Train along top-right!
    window.Style3Art.drawElevatedMetro(ctx, VW, tick);

    // 4. Depth-Sorted 2.5D Diorama Entities
    const drawList = [];

    zone.buildings.forEach((b) => {
      drawList.push({
        depth: b.x + b.w - 0.5 + b.y + b.h - 0.5,
        fn: () => window.Style3Art.drawDioramaBuilding(ctx, toIso, b, tick)
      });
    });

    zone.props.forEach((p) => {
      drawList.push({
        depth: p.x + p.y,
        fn: () => {
          const pos = toIso(p.x, p.y);
          window.Style3Art.drawDioramaProp(ctx, pos.x, pos.y + TILE_H / 2, p.type, tick);
        }
      });
    });

    zone.npcs.forEach((npc) => {
      drawList.push({
        depth: npc.x + npc.y,
        fn: () => {
          const pos = toIso(npc.x, npc.y);
          window.Style3Art.drawIllustratedTrainer(
            ctx, pos.x, pos.y + TILE_H / 2,
            { jacket: '#3b82f6', accent: '#fde68a' },
            { color: '#2e1065' },
            false, -1, tick
          );
          ctx.fillStyle = 'rgba(18, 12, 36, 0.84)';
          ctx.beginPath();
          ctx.roundRect(pos.x - 28, pos.y - 42, 56, 16, 8);
          ctx.fill();
          ctx.fillStyle = '#fde68a';
          ctx.font = '700 9.5px Outfit, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(npc.name.split(' ')[0], pos.x, pos.y - 31);
        }
      });
    });

    // Wild Luminous Spirits (Custom Illustrated Art!)
    wildEntities.forEach((w) => {
      if (w.respawn > 0) return;
      drawList.push({
        depth: w.x + w.y,
        fn: () => {
          const pos = toIso(w.x, w.y);
          window.Style3Art.drawLuminousSpirit(ctx, w.species, pos.x, pos.y + TILE_H / 2 - 14, 1.0, tick, null);
          ctx.fillStyle = 'rgba(14, 10, 30, 0.8)';
          ctx.beginPath();
          ctx.roundRect(pos.x - 22, pos.y - 38, 44, 15, 7);
          ctx.fill();
          ctx.fillStyle = '#fde68a';
          ctx.font = 'bold 9.5px JetBrains Mono, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`Niv.${w.lvl}`, pos.x, pos.y - 27);
        }
      });
    });

    // Following Companion Spirit (Custom Illustrated Art!)
    const lead = state.team[0];
    if (lead) {
      const skin = getEquipped('skins');
      drawList.push({
        depth: companionPos.x + companionPos.y,
        fn: () => {
          const pos = toIso(companionPos.x, companionPos.y);
          window.Style3Art.drawLuminousSpirit(ctx, lead.speciesId, pos.x, pos.y + TILE_H / 2 - 14, 0.95, tick, skin.aura);
        }
      });
    }

    // Illustrated Chibi Player Avatar!
    const isMoving = !!(walkTarget || keys['arrowup'] || keys['arrowdown'] || keys['arrowleft'] || keys['arrowright'] || keys['z'] || keys['q'] || keys['s'] || keys['d']);
    drawList.push({
      depth: state.player.x + state.player.y + 0.05,
      fn: () => {
        const pos = toIso(state.player.x, state.player.y);
        window.Style3Art.drawIllustratedTrainer(
          ctx, pos.x, pos.y + TILE_H / 2,
          getEquipped('outfits'), getEquipped('hairs'),
          isMoving, playerFacing, tick
        );
      }
    });

    drawList.sort((a, b) => a.depth - b.depth);
    drawList.forEach((item) => item.fn());

    // 5. Drifting Cozy Cherry Petals / Rain & Fireflies
    weatherParticles.forEach((wp) => {
      wp.x += wp.vx; wp.y += wp.vy;
      if (wp.y > VH) { wp.y = -6; wp.x = Math.random() * VW; }
      if (wp.x < 0) wp.x = VW;
      if (zone.weather === 'petals') {
        ctx.fillStyle = 'rgba(249, 168, 212, 0.65)';
        ctx.beginPath();
        ctx.ellipse(wp.x, wp.y, wp.r, wp.r * 0.55, tick * 0.04, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
        ctx.beginPath();
        ctx.moveTo(wp.x, wp.y); ctx.lineTo(wp.x - 4, wp.y + 11); ctx.stroke();
      }
    });

    // 6. Subtle Cozy Tilt-Shift Vignette (matches Style 3!)
    const vig = ctx.createRadialGradient(VW / 2, VH / 2, VW * 0.34, VW / 2, VH / 2, VW * 0.66);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(8, 5, 20, 0.42)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, VW, VH);

    // 7. Diegetic Style 3 HUD
    drawStyle3HUD();

    // 8. Animate Battle Canvases when in battle!
    if (mode === 'battle' && battle) {
      const p = state.team[battle.activeIdx];
      const e = battle.enemyTeam[battle.enemyIdx];
      const skin = getEquipped('skins');
      bpCtx.clearRect(0, 0, 140, 140);
      beCtx.clearRect(0, 0, 140, 140);
      window.Style3Art.drawLuminousSpirit(bpCtx, p.speciesId, 70, 74, 2.0, tick, skin.aura);
      window.Style3Art.drawLuminousSpirit(beCtx, e.speciesId, 70, 74, 2.0, tick + 20, null);
    }
  }

  function updateWorld() {
    tick++;
    if (mode !== 'explore') return;

    let sx = 0, sy = 0;
    if (keys['arrowleft'] || keys['q'] || keys['a']) sx -= 1;
    if (keys['arrowright'] || keys['d']) sx += 1;
    if (keys['arrowup'] || keys['z'] || keys['w']) sy -= 1;
    if (keys['arrowdown'] || keys['s']) sy += 1;

    const spd = 0.072;
    let dx = 0, dy = 0;
    if (sx !== 0 || sy !== 0) {
      walkTarget = null;
      if (sx !== 0) playerFacing = sx > 0 ? 1 : -1;
      dx = sx + sy;
      dy = sy - sx;
      const len = Math.hypot(dx, dy) || 1;
      dx = (dx / len) * spd;
      dy = (dy / len) * spd;
    } else if (walkTarget) {
      const tx = walkTarget.x - state.player.x;
      const ty = walkTarget.y - state.player.y;
      const d = Math.hypot(tx, ty);
      if (d > 0.12) {
        dx = (tx / d) * spd;
        dy = (ty / d) * spd;
        playerFacing = dx - dy >= 0 ? 1 : -1;
      } else {
        walkTarget = null;
      }
    }

    if (dx !== 0 && !isBlocked(state.player.x + dx, state.player.y)) state.player.x += dx;
    if (dy !== 0 && !isBlocked(state.player.x, state.player.y + dy)) state.player.y += dy;

    // Smooth camera follow
    const targetCam = toIsoRaw(state.player.x, state.player.y);
    camX += (targetCam.x - camX) * 0.09;
    camY += (targetCam.y - camY) * 0.09;

    // Companion smooth follow
    const cd = Math.hypot(state.player.x - companionPos.x, state.player.y - companionPos.y);
    if (cd > 0.85) {
      companionPos.x += (state.player.x - companionPos.x) * 0.08;
      companionPos.y += (state.player.y - companionPos.y) * 0.08;
    }

    wildEntities.forEach((w) => {
      if (w.respawn > 0) { w.respawn--; return; }
      w.x = w.homeX + Math.sin(tick * 0.02 + w.phase) * 0.45;
      w.y = w.homeY + Math.cos(tick * 0.022 + w.phase) * 0.45;
    });

    nearbyAction = findNearbyInteraction();
    if (nearbyAction) {
      el.interactPill.textContent = nearbyAction.label;
      el.interactPill.classList.remove('hidden');
    } else {
      el.interactPill.classList.add('hidden');
    }
  }

  function loop() {
    updateWorld();
    drawWorld();
    requestAnimationFrame(loop);
  }

  // --- Modals (Team, Quests, Shop) ---
  function openTeam() {
    mode = 'modal';
    el.teamGrid.innerHTML = state.team
      .map((s, i) => {
        const d = spiritDisplay(s);
        return `
          <div class="team-slot ${i === 0 ? 'leader' : ''}" data-idx="${i}">
            <div style="font-size:2rem;">${d.icon}</div>
            <strong>${d.name}</strong>
            <div style="font-size:0.75rem;color:#fbbf24;">${i === 0 ? '★ Leader (te suit)' : 'Cliquer = Leader'}</div>
            <div class="mono" style="font-size:0.75rem;color:#cbd5e1;">Niv.${s.lvl} • ${s.hp}/${s.maxHp} PV</div>
            <span class="type-badge">${d.type}</span>
          </div>
        `;
      })
      .join('');
    el.teamGrid.querySelectorAll('.team-slot').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.idx);
        if (idx > 0) {
          [state.team[0], state.team[idx]] = [state.team[idx], state.team[0]];
          window.rpgAudio.playClick();
          saveState();
          openTeam();
        }
      });
    });

    const allSpecies = Object.values(window.SPIRIT_SPECIES);
    el.dexProgress.textContent = `${state.discoveredDex.length}/${allSpecies.length}`;
    el.dexGrid.innerHTML = allSpecies
      .map((sp) => {
        const seen = state.discoveredDex.includes(sp.id);
        return `<div class="dex-item ${seen ? 'seen' : ''}">
          <div style="font-size:1.3rem;">${seen ? sp.icon : '❓'}</div>
          <div>${seen ? sp.name : 'Inconnu'}</div>
        </div>`;
      })
      .join('');
    el.screenTeam.classList.remove('hidden');
  }

  function openQuests() {
    mode = 'modal';
    el.questsList.innerHTML = window.QUESTS.map((q) => {
      const done = state.completedQuests.includes(q.id);
      return `
        <div class="quest-row ${done ? 'done' : ''}">
          <div>
            <strong>${done ? '✓ ' : '✦ '}${q.title}</strong>
            <div style="font-size:0.82rem;color:#cbd5e1;">${q.desc}</div>
          </div>
          <span class="mono" style="color:${done ? '#34d399' : '#fbbf24'};font-weight:800;">
            ${done ? 'TERMINÉ' : `+${q.reward} 💎`}
          </span>
        </div>
      `;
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
        return `
          <div class="shop-card ${equipped ? 'equipped' : ''}">
            <div class="sc-icon" style="background:${item.jacket || item.color || item.aura || 'rgba(168,85,247,0.22)'}">${item.icon}</div>
            <strong style="font-size:0.9rem;">${item.name}</strong>
            <div style="font-size:0.74rem;color:#cbd5e1;">${item.desc}</div>
            <button class="sc-btn ${equipped ? 'equipped' : owned ? 'owned' : ''}" data-id="${item.id}" ${!owned && !canBuy ? 'disabled' : ''}>
              ${equipped ? '✓ Équipé' : owned ? 'Équiper' : `Acheter • ${item.price} 💎`}
            </button>
          </div>
        `;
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

  // --- Controls ---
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

  canvas.addEventListener('pointerdown', (e) => {
    if (mode !== 'explore') return;
    const rect = canvas.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * VW;
    const sy = ((e.clientY - rect.top) / rect.height) * VH;
    const g = fromIso(sx, sy);
    if (g.x >= 0 && g.y >= 0 && g.x < zone.size && g.y < zone.size) walkTarget = { x: g.x, y: g.y };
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

  // Battle & Menu buttons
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
    showDialogue('🐋', 'GUIDE BORA-EXPRESS', "Bienvenue à Séoul ! Explore la place 2.5D, synchronise des Esprits lumineux dans le parc, personnalise ton avatar à la Boutique, puis défie SORA à l'Arène !");
  }

  el.btnNewGame.addEventListener('click', () => startAdventure(false));
  el.btnContinue.addEventListener('click', () => startAdventure(true));

  const existing = loadState();
  if (existing) el.btnContinue.classList.remove('hidden');
  enterZone('seoul');
  mode = 'title';
  window.rpgAudio.stopMusic();
  requestAnimationFrame(loop);
})();
