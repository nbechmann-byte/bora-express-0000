// STARLIGHT SPIRITS — 2.5D Isometric Diorama Engine & Turn-Based Pokémon-Like RPG

(() => {
  const SAVE_KEY = 'starlight_spirits_iso_rpg_v1';
  const canvas = document.getElementById('iso-canvas');
  const ctx = canvas.getContext('2d');
  const VW = canvas.width;  // 960
  const VH = canvas.height; // 540

  // Isometric Diorama Projection Constants
  const TILE_W = 68;
  const TILE_H = 34;
  const ORIGIN_X = VW / 2;
  const ORIGIN_Y = 126;

  function toIso(gx, gy) {
    return {
      x: ORIGIN_X + (gx - gy) * (TILE_W / 2),
      y: ORIGIN_Y + (gx + gy) * (TILE_H / 2)
    };
  }

  function fromIso(sx, sy) {
    const dx = sx - ORIGIN_X;
    const dy = sy - ORIGIN_Y;
    const gx = (dx / (TILE_W / 2) + dy / (TILE_H / 2)) / 2;
    const gy = (dy / (TILE_H / 2) - dx / (TILE_W / 2)) / 2;
    return { x: gx, y: gy };
  }

  // DOM References
  const el = {
    hudZoneBadge: document.getElementById('hud-zone-badge'),
    hudGems: document.getElementById('hud-gems'),
    hudBadges: document.getElementById('hud-badges'),
    hudDex: document.getElementById('hud-dex'),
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
    bPlayerVisual: document.getElementById('b-player-visual'),
    bEnemyVisual: document.getElementById('b-enemy-visual'),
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
      speciesId,
      lvl,
      xp: 0,
      xpNext: lvl * 35,
      hp: maxHp,
      maxHp,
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
    player: { x: 5, y: 8 },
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
    refreshTopHUD();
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

  function refreshTopHUD() {
    const z = window.ZONES[state.zoneId];
    el.hudZoneBadge.textContent = z.name;
    el.hudGems.textContent = String(state.gems);
    el.shopGems.textContent = String(state.gems);
    el.hudBadges.textContent = `${state.badges.length}/2`;
    el.hudDex.textContent = `${state.discoveredDex.length}/8`;
  }

  // --- World Exploration State ---
  let mode = 'title'; // 'title' | 'explore' | 'dialogue' | 'battle' | 'modal'
  let zone = window.ZONES.seoul;
  let wildEntities = [];
  let companionPos = { x: 5, y: 8.7 };
  let walkTarget = null;
  let nearbyAction = null;
  let tick = 0;
  const keys = {};

  // Ambient drifting petals / rain
  const weatherParticles = Array.from({ length: 42 }, () => ({
    x: Math.random() * VW,
    y: Math.random() * VH,
    vx: -0.6 - Math.random() * 0.6,
    vy: 0.7 + Math.random() * 0.9,
    r: 2 + Math.random() * 2.5
  }));

  function enterZone(zoneId, customSpawn = null) {
    state.zoneId = zoneId;
    zone = window.ZONES[zoneId];
    const sp = customSpawn || zone.spawn;
    state.player.x = sp.x;
    state.player.y = sp.y;
    companionPos.x = sp.x;
    companionPos.y = sp.y + 0.65;
    walkTarget = null;

    wildEntities = zone.wildSpawns.map((w, i) => ({
      id: `wild_${zoneId}_${i}`,
      species: w.species,
      lvl: w.lvl,
      homeX: w.x,
      homeY: w.y,
      x: w.x,
      y: w.y,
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
      if (gx > b.x - 0.35 && gx < b.x + b.w - 0.15 && gy > b.y - 0.35 && gy < b.y + b.h - 0.15) {
        return true;
      }
    }
    for (const p of zone.props) {
      if (Math.hypot(gx - p.x, gy - p.y) < 0.55) return true;
    }
    return false;
  }

  function findNearbyInteraction() {
    const px = state.player.x;
    const py = state.player.y;

    // 1. Wild Spirits
    for (const w of wildEntities) {
      if (w.respawn > 0) continue;
      if (Math.hypot(px - w.x, py - w.y) < 1.15) {
        const sp = window.SPIRIT_SPECIES[w.species];
        return { label: `🎵 Rencontrer ${sp.name} (Niv.${w.lvl}) [E]`, run: () => startWildBattle(w) };
      }
    }
    // 2. NPCs
    for (const npc of zone.npcs) {
      if (Math.hypot(px - npc.x, py - npc.y) < 1.25) {
        return { label: `💬 Parler à ${npc.name.split(' ')[0]} [E]`, run: () => showDialogue(npc.icon, npc.name, npc.text) };
      }
    }
    // 3. Buildings / Heal Pillars
    for (const b of zone.buildings) {
      const cx = b.x + b.w / 2 - 0.5;
      const cy = b.y + b.h / 2 - 0.5;
      if (Math.hypot(px - cx, py - cy) < Math.max(b.w, b.h) * 0.85 + 0.7) {
        return { label: `${b.label} [E]`, run: () => triggerBuildingAction(b.interact) };
      }
    }
    for (const p of zone.props) {
      if (p.interact && Math.hypot(px - p.x, py - p.y) < 1.2) {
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
      showDialogue('☕', 'CAFÉ / BORNE STARLIGHT', 'Toute ton équipe d’Esprits Musicaux a récupéré 100% de ses PV dans une douce mélodie !');
    } else if (act === 'shop') {
      openShop();
    } else if (act === 'train_tokyo') {
      if (!state.badges.includes('Badge de Séoul')) {
        showDialogue('🚆', 'QUAI BORA-EXPRESS', "« Le train pour Tokyo part dès que tu obtiens le Badge de Séoul ! Va défier SORA à l'Arène de Séoul (en haut à droite). »");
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
        '🏟️',
        champ.name,
        alreadyWon
          ? `« Tu as déjà remporté le ${champ.badge} ! Veux-tu tenter le Mode Rappel (Difficile) pour gagner +120 💎 ? »`
          : champ.intro,
        [
          { label: alreadyWon ? '🔥 Mode Rappel (+120 💎)' : '⚔️ Défier le Champion !', primary: true, onClick: () => { closeDialogue(); startChampionBattle(champ, alreadyWon); } },
          { label: 'Plus tard', onClick: closeDialogue }
        ]
      );
    }
  }

  // --- Dialogue Box ---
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
      btn.addEventListener('click', () => {
        window.rpgAudio.playClick();
        b.onClick();
      });
      el.dlgActions.appendChild(btn);
    });
    el.dialogueOverlay.classList.remove('hidden');
  }

  function closeDialogue() {
    el.dialogueOverlay.classList.add('hidden');
    mode = 'explore';
  }

  // --- Quests ---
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
  // TURN-BASED RPG BATTLE ENGINE (Duo Accord + Timing Bonus + Encore + Synchro)
  // =========================================================================
  let battle = null;
  let timingAnim = null;
  let syncAnim = null;

  function startWildBattle(wildEnt) {
    const enemy = makeSpirit(wildEnt.species, wildEnt.lvl);
    battle = {
      isChampion: false,
      hardMode: false,
      wildEnt,
      champ: null,
      enemyTeam: [enemy],
      enemyIdx: 0,
      activeIdx: Math.max(0, state.team.findIndex((s) => s.hp > 0)),
      encore: 0,
      lastMoveType: null,
      busy: false
    };
    if (battle.activeIdx < 0) {
      state.team.forEach((s) => (s.hp = s.maxHp));
      battle.activeIdx = 0;
    }
    openBattleUI(`RENCONTRE SAUVAGE • ${zone.name.toUpperCase()}`);
  }

  function startChampionBattle(champ, hardMode) {
    const bonusLvl = hardMode ? 2 : 0;
    battle = {
      isChampion: true,
      hardMode,
      wildEnt: null,
      champ,
      enemyTeam: champ.team.map((t) => makeSpirit(t.species, t.lvl + bonusLvl)),
      enemyIdx: 0,
      activeIdx: Math.max(0, state.team.findIndex((s) => s.hp > 0)),
      encore: 0,
      lastMoveType: null,
      busy: false
    };
    if (battle.activeIdx < 0) {
      state.team.forEach((s) => (s.hp = s.maxHp));
      battle.activeIdx = 0;
    }
    openBattleUI(`ARÈNE • ${champ.name.toUpperCase()}`);
  }

  function openBattleUI(banner) {
    mode = 'battle';
    walkTarget = null;
    el.interactPill.classList.add('hidden');
    el.battleBanner.textContent = banner;
    el.screenBattle.classList.remove('hidden');
    window.rpgAudio.startMusic('battle');
    renderBattleState(`Un duel musical commence ! Choisis une attaque ou synchronise l'Esprit.`);
  }

  function renderBattleState(logText) {
    if (!battle) return;
    const p = state.team[battle.activeIdx];
    const e = battle.enemyTeam[battle.enemyIdx];
    const pd = spiritDisplay(p);
    const ed = spiritDisplay(e);
    const skin = getEquipped('skins');

    el.bPlayerVisual.textContent = pd.icon;
    el.bPlayerVisual.style.borderColor = skin.aura || pd.color;
    el.bPlayerVisual.style.boxShadow = `0 0 28px ${skin.aura || pd.color}`;
    el.bPName.textContent = pd.name;
    el.bPType.textContent = pd.type;
    el.bPLvl.textContent = `Niv. ${p.lvl}`;
    el.bPHpFill.style.width = `${Math.max(0, (p.hp / p.maxHp) * 100)}%`;
    el.bPHpText.textContent = `${p.hp} / ${p.maxHp} PV`;
    el.bPXpFill.style.width = `${Math.min(100, (p.xp / p.xpNext) * 100)}%`;

    el.bEnemyVisual.textContent = ed.icon;
    el.bEnemyVisual.style.borderColor = ed.color;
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

    // Render 3 Moves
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

    // Optional Paper-Mario Rhythm Timing Bonus!
    startTimingChallenge((critBonus) => {
      executeAttack(move, critBonus);
    });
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
      const inSweet = pressed && pos >= 38 && pos <= 62;
      onDone(inSweet ? 1.25 : 1.0);
    };

    const onHit = () => finish(true);
    el.btnTimingHit.onclick = onHit;
    const onKey = (ev) => {
      if (ev.code === 'Space') {
        ev.preventDefault();
        window.removeEventListener('keydown', onKey);
        finish(true);
      }
    };
    window.addEventListener('keydown', onKey);

    const step = () => {
      pos += 2.3;
      el.twNeedle.style.left = `${Math.min(96, pos)}%`;
      if (pos >= 100) {
        window.removeEventListener('keydown', onKey);
        finish(false);
        return;
      }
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

    el.bEnemyVisual.classList.add('shake');
    setTimeout(() => el.bEnemyVisual.classList.remove('shake'), 280);
    if (critBonus > 1 || typeMult > 1) window.rpgAudio.playCrit();
    else window.rpgAudio.playHit();

    const extras = [];
    if (critBonus > 1) extras.push('PARFAIT +25%!');
    if (isDuo) extras.push('ACCORD DUO!');
    if (typeMult > 1) extras.push('SUPER EFFICACE!');

    renderBattleState(`${pd.name} lance ${move.name} (${dmg} dégâts) ${extras.join(' ')}`);

    if (e.hp <= 0) {
      setTimeout(handleEnemyDefeated, 800);
    } else {
      setTimeout(enemyTurn, 850);
    }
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
    el.bEnemyVisual.classList.add('shake');
    setTimeout(() => el.bEnemyVisual.classList.remove('shake'), 320);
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
    const hpFactor = 1 - e.hp / e.maxHp; // Easier when weakened!
    const tolerance = 14 + hpFactor * 16 + (state.syncBoosts > 0 ? 8 : 0);

    const resolve = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(syncAnim);
      el.synchroWidget.classList.add('hidden');
      const diff = Math.abs(size - 54);
      if (diff <= tolerance) {
        if (state.syncBoosts > 0) state.syncBoosts--;
        window.rpgAudio.playCapture();
        if (!state.discoveredDex.includes(e.speciesId)) state.discoveredDex.push(e.speciesId);
        if (state.team.length < 4) {
          e.hp = e.maxHp;
          state.team.push(e);
        }
        state.gems += 35;
        checkQuest('q_capture');
        if (battle.wildEnt) battle.wildEnt.respawn = 450;
        renderBattleState(`✦ SYNCHRO RÉUSSIE ! ${spiritDisplay(e).name} rejoint ton équipe (+35 💎) !`);
        saveState();
        setTimeout(closeBattle, 1300);
      } else {
        window.rpgAudio.playError();
        renderBattleState(`Synchronisation manquée ! Affaiblis encore ${spiritDisplay(e).name} et réessaie.`);
        setTimeout(enemyTurn, 900);
      }
    };

    el.btnSyncTap.onclick = resolve;
    const step = () => {
      size -= 1.35;
      el.syncMoving.style.width = `${Math.max(20, size)}px`;
      el.syncMoving.style.height = `${Math.max(20, size)}px`;
      if (size <= 24) {
        resolve();
        return;
      }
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
    el.bPlayerVisual.classList.add('shake');
    setTimeout(() => el.bPlayerVisual.classList.remove('shake'), 280);
    window.rpgAudio.playHit();

    if (p.hp <= 0) {
      const nextAlive = state.team.findIndex((s) => s.hp > 0);
      if (nextAlive !== -1) {
        battle.activeIdx = nextAlive;
        battle.busy = false;
        renderBattleState(`${spiritDisplay(p).name} est épuisé ! ${spiritDisplay(state.team[nextAlive]).name} prend le relais !`);
      } else {
        renderBattleState('Ton équipe est épuisée… Retour au Café Starlight pour te reposer !');
        setTimeout(() => {
          state.team.forEach((s) => (s.hp = s.maxHp));
          closeBattle();
        }, 1400);
      }
    } else {
      battle.busy = false;
      renderBattleState(`${ed.name} utilise ${move.name} (${dmg} dégâts) ! À ton tour !`);
    }
  }

  function handleEnemyDefeated() {
    if (!battle) return;
    const defeated = battle.enemyTeam[battle.enemyIdx];
    // Shared Team XP (Modern Pokémon comfort!)
    const xpGain = 22 + defeated.lvl * 10;
    let evoMsg = '';
    state.team.forEach((s) => {
      s.xp += xpGain;
      while (s.xp >= s.xpNext) {
        s.xp -= s.xpNext;
        s.lvl++;
        s.xpNext = s.lvl * 35;
        s.maxHp += 4;
        s.hp = s.maxHp;
        s.atk += 2;
        s.def += 1;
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

    // Battle Won!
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
  // 2.5D ISOMETRIC DIORAMA RENDERER (Style 3!)
  // =========================================================================
  function drawIsoTile(gx, gy, fill, stroke = 'rgba(255,255,255,0.06)') {
    const p = toIso(gx, gy);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + TILE_W / 2, p.y + TILE_H / 2);
    ctx.lineTo(p.x, p.y + TILE_H);
    ctx.lineTo(p.x - TILE_W / 2, p.y + TILE_H / 2);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function drawIsoBuilding(b) {
    const pTop = toIso(b.x, b.y);
    const pRight = toIso(b.x + b.w, b.y);
    const pBot = toIso(b.x + b.w, b.y + b.h);
    const pLeft = toIso(b.x, b.y + b.h);
    const h = b.height;

    // Left Wall
    ctx.fillStyle = b.wall;
    ctx.beginPath();
    ctx.moveTo(pLeft.x, pLeft.y);
    ctx.lineTo(pBot.x, pBot.y);
    ctx.lineTo(pBot.x, pBot.y - h);
    ctx.lineTo(pLeft.x, pLeft.y - h);
    ctx.closePath();
    ctx.fill();

    // Right Wall (slightly darker for 3D depth)
    ctx.fillStyle = 'rgba(10, 6, 26, 0.55)';
    ctx.beginPath();
    ctx.moveTo(pBot.x, pBot.y);
    ctx.lineTo(pRight.x, pRight.y);
    ctx.lineTo(pRight.x, pRight.y - h);
    ctx.lineTo(pBot.x, pBot.y - h);
    ctx.closePath();
    ctx.fill();

    // Warm Glowing Windows
    ctx.fillStyle = '#fde68a';
    const mxL = (pLeft.x + pBot.x) / 2;
    const myL = (pLeft.y + pBot.y) / 2 - h * 0.45;
    ctx.fillRect(mxL - 7, myL - 6, 14, 12);

    // Roof
    ctx.fillStyle = b.roof;
    ctx.beginPath();
    ctx.moveTo(pTop.x, pTop.y - h);
    ctx.lineTo(pRight.x, pRight.y - h);
    ctx.lineTo(pBot.x, pBot.y - h);
    ctx.lineTo(pLeft.x, pLeft.y - h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Floating Label Tag
    const cx = (pTop.x + pBot.x) / 2;
    const cy = (pTop.y + pBot.y) / 2 - h - 14;
    ctx.fillStyle = 'rgba(8, 4, 22, 0.88)';
    ctx.beginPath();
    ctx.roundRect(cx - 58, cy - 11, 116, 20, 10);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 10.5px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, cx, cy + 3);
  }

  function drawIsoProp(p) {
    const pos = toIso(p.x, p.y);
    const cx = pos.x;
    const cy = pos.y + TILE_H / 2;

    if (p.type === 'tree') {
      // Cherry Blossom Diorama Tree
      ctx.fillStyle = '#5c3a21';
      ctx.fillRect(cx - 4, cy - 22, 8, 22);
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(cx, cy - 30, 18, 0, Math.PI * 2);
      ctx.arc(cx - 12, cy - 22, 12, 0, Math.PI * 2);
      ctx.arc(cx + 12, cy - 22, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbcfe8';
      ctx.beginPath();
      ctx.arc(cx - 4, cy - 34, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.type === 'lamp') {
      // Warm Glowing Streetlamp
      const glow = ctx.createRadialGradient(cx, cy - 4, 4, cx, cy - 4, 46);
      glow.addColorStop(0, 'rgba(251, 191, 36, 0.35)');
      glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - 30);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(cx, cy - 32, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.type === 'fountain') {
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 26, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 2, 20, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      const rip = 6 + (tick % 30) * 0.45;
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 2, rip, rip * 0.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (p.type === 'heal_pillar') {
      ctx.save();
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.roundRect(cx - 8, cy - 28, 16, 28, 6);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('♥', cx, cy - 11);
      ctx.restore();
    }
  }

  function drawChibiAvatar(gx, gy) {
    const pos = toIso(gx, gy);
    const cx = pos.x;
    const cy = pos.y + TILE_H / 2;
    const outfit = getEquipped('outfits');
    const hair = getEquipped('hairs');
    const bob = walkTarget || keys['arrowup'] || keys['arrowdown'] || keys['arrowleft'] || keys['arrowright'] || keys['z'] || keys['q'] || keys['s'] || keys['d']
      ? Math.abs(Math.sin(tick * 0.25)) * 4
      : 0;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 2, 12, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Outfit Jacket
    ctx.fillStyle = outfit.jacket;
    ctx.strokeStyle = outfit.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - 10, cy - 20 - bob, 20, 18, 7);
    ctx.fill();
    ctx.stroke();

    // Chibi Head
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(cx, cy - 28 - bob, 10, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = hair.color;
    ctx.beginPath();
    ctx.arc(cx, cy - 30 - bob, 10.5, Math.PI, 0);
    ctx.fill();

    // Headphones
    ctx.strokeStyle = outfit.accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy - 29 - bob, 11.5, Math.PI, 0);
    ctx.stroke();
  }

  function drawWorld() {
    // 1. Night Sky
    const sky = ctx.createLinearGradient(0, 0, 0, VH);
    sky.addColorStop(0, zone.skyTop);
    sky.addColorStop(1, zone.skyBot);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, VW, VH);

    // 2. Elevated Bora-Express Train passing gently along top edge!
    const trainX = ((tick * 1.4) % (VW + 360)) - 220;
    ctx.fillStyle = 'rgba(168, 85, 247, 0.25)';
    ctx.fillRect(0, 44, VW, 4);
    ctx.save();
    ctx.shadowColor = '#c084fc';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#7e22ce';
    ctx.beginPath();
    ctx.roundRect(trainX, 24, 190, 22, 10);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    for (let i = 0; i < 5; i++) ctx.fillRect(trainX + 16 + i * 32, 30, 18, 8);
    ctx.restore();

    // 3. Diorama 3D Base Rim
    const bL = toIso(0, zone.size);
    const bB = toIso(zone.size, zone.size);
    const bR = toIso(zone.size, 0);
    ctx.fillStyle = '#120a2c';
    ctx.beginPath();
    ctx.moveTo(bL.x, bL.y);
    ctx.lineTo(bB.x, bB.y);
    ctx.lineTo(bB.x, bB.y + 20);
    ctx.lineTo(bL.x, bL.y + 20);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0a051c';
    ctx.beginPath();
    ctx.moveTo(bB.x, bB.y);
    ctx.lineTo(bR.x, bR.y);
    ctx.lineTo(bR.x, bR.y + 20);
    ctx.lineTo(bB.x, bB.y + 20);
    ctx.closePath();
    ctx.fill();

    // 4. Isometric Floor Tiles
    for (let gx = 0; gx < zone.size; gx++) {
      for (let gy = 0; gy < zone.size; gy++) {
        const isPath = gx === 5 || gy === 5;
        const isPark = gx >= 6 && gy >= 3 && gy <= 8 && !isPath;
        const col = isPath ? zone.pathTile : isPark ? zone.parkTile : (gx + gy) % 2 === 0 ? zone.tileA : zone.tileB;
        drawIsoTile(gx, gy, col);
      }
    }

    // 5. Depth-Sorted 2.5D Render Queue (Painter's Algorithm by x + y)
    const drawList = [];

    zone.buildings.forEach((b) => {
      drawList.push({ depth: b.x + b.w - 0.5 + b.y + b.h - 0.5, fn: () => drawIsoBuilding(b) });
    });
    zone.props.forEach((p) => {
      drawList.push({ depth: p.x + p.y, fn: () => drawIsoProp(p) });
    });
    zone.npcs.forEach((npc) => {
      drawList.push({
        depth: npc.x + npc.y,
        fn: () => {
          const pos = toIso(npc.x, npc.y);
          ctx.fillStyle = 'rgba(0,0,0,0.4)';
          ctx.beginPath();
          ctx.ellipse(pos.x, pos.y + TILE_H / 2 + 2, 11, 5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = '24px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(npc.icon, pos.x, pos.y + TILE_H / 2 - 8 + Math.sin(tick * 0.08) * 2);
        }
      });
    });

    // Wild Spirits visible on the map!
    wildEntities.forEach((w) => {
      if (w.respawn > 0) return;
      const sp = window.SPIRIT_SPECIES[w.species];
      drawList.push({
        depth: w.x + w.y,
        fn: () => {
          const pos = toIso(w.x, w.y);
          const bob = Math.sin(tick * 0.1 + w.phase) * 5;
          ctx.save();
          ctx.shadowColor = sp.color;
          ctx.shadowBlur = 14;
          ctx.font = '24px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(sp.icon, pos.x, pos.y + TILE_H / 2 - 10 + bob);
          ctx.fillStyle = '#fde68a';
          ctx.font = 'bold 10px JetBrains Mono, monospace';
          ctx.fillText(`♪ Niv.${w.lvl}`, pos.x, pos.y + TILE_H / 2 - 34 + bob);
          ctx.restore();
        }
      });
    });

    // Following Companion Spirit!
    const lead = state.team[0];
    if (lead) {
      const ld = spiritDisplay(lead);
      const skin = getEquipped('skins');
      drawList.push({
        depth: companionPos.x + companionPos.y,
        fn: () => {
          const pos = toIso(companionPos.x, companionPos.y);
          const bob = Math.sin(tick * 0.12) * 4;
          ctx.save();
          ctx.shadowColor = skin.aura || ld.color;
          ctx.shadowBlur = 16;
          ctx.font = '22px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(ld.icon, pos.x, pos.y + TILE_H / 2 - 12 + bob);
          ctx.restore();
        }
      });
    }

    // Player Avatar
    drawList.push({
      depth: state.player.x + state.player.y + 0.05,
      fn: () => drawChibiAvatar(state.player.x, state.player.y)
    });

    drawList.sort((a, b) => a.depth - b.depth);
    drawList.forEach((item) => item.fn());

    // 6. Cozy Drifting Cherry Petals / Rain
    weatherParticles.forEach((wp) => {
      wp.x += wp.vx;
      wp.y += wp.vy;
      if (wp.y > VH) { wp.y = -6; wp.x = Math.random() * VW; }
      if (wp.x < 0) wp.x = VW;
      if (zone.weather === 'petals') {
        ctx.fillStyle = 'rgba(244, 114, 182, 0.55)';
        ctx.beginPath();
        ctx.ellipse(wp.x, wp.y, wp.r, wp.r * 0.55, tick * 0.04, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
        ctx.beginPath();
        ctx.moveTo(wp.x, wp.y);
        ctx.lineTo(wp.x - 4, wp.y + 11);
        ctx.stroke();
      }
    });
  }

  // --- Main Loop ---
  function updateWorld() {
    tick++;
    if (mode !== 'explore') return;

    // Movement in isometric screen directions
    let sx = 0, sy = 0;
    if (keys['arrowleft'] || keys['q'] || keys['a']) sx -= 1;
    if (keys['arrowright'] || keys['d']) sx += 1;
    if (keys['arrowup'] || keys['z'] || keys['w']) sy -= 1;
    if (keys['arrowdown'] || keys['s']) sy += 1;

    const spd = 0.072;
    let dx = 0, dy = 0;
    if (sx !== 0 || sy !== 0) {
      walkTarget = null;
      // Convert screen direction to isometric grid vector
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
      } else {
        walkTarget = null;
      }
    }

    if (dx !== 0 && !isBlocked(state.player.x + dx, state.player.y)) state.player.x += dx;
    if (dy !== 0 && !isBlocked(state.player.x, state.player.y + dy)) state.player.y += dy;

    // Companion smooth follow behind player
    const cd = Math.hypot(state.player.x - companionPos.x, state.player.y - companionPos.y);
    if (cd > 0.85) {
      companionPos.x += (state.player.x - companionPos.x) * 0.08;
      companionPos.y += (state.player.y - companionPos.y) * 0.08;
    }

    // Wild spirits gentle wandering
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

  // =========================================================================
  // TEAM, QUESTS & AVATAR SHOP MODALS
  // =========================================================================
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
    refreshTopHUD();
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
          if (state.gems >= item.price) {
            state.gems -= item.price;
            state[item.consumable] = (state[item.consumable] || 0) + 1;
            window.rpgAudio.playHeal();
          }
        } else if (state.owned.includes(item.id)) {
          state.equipped[shopCat] = item.id;
          window.rpgAudio.playClick();
        } else if (state.gems >= item.price) {
          state.gems -= item.price;
          state.owned.push(item.id);
          state.equipped[shopCat] = item.id;
          window.rpgAudio.playCapture();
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

  // --- Controls & Event Wiring ---
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    keys[k] = true;
    if ((k === 'e' || e.code === 'Space') && !e.repeat) {
      if (mode === 'explore' && nearbyAction) {
        e.preventDefault();
        nearbyAction.run();
      } else if (mode === 'dialogue') {
        e.preventDefault();
        const firstBtn = el.dlgActions.querySelector('button');
        if (firstBtn) firstBtn.click();
      }
    }
    if (k === 'escape' && mode === 'modal') closeModals();
  });
  window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

  canvas.addEventListener('pointerdown', (e) => {
    if (mode !== 'explore') return;
    const rect = canvas.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * VW;
    const sy = ((e.clientY - rect.top) / rect.height) * VH;
    const g = fromIso(sx, sy);
    if (g.x >= 0 && g.y >= 0 && g.x < zone.size && g.y < zone.size) {
      walkTarget = { x: g.x, y: g.y };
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
    btn.addEventListener('pointerup', off);
    btn.addEventListener('pointerleave', off);
    btn.addEventListener('pointercancel', off);
  });

  // Battle tool buttons
  el.btnBEncore.addEventListener('click', triggerEncoreUltimate);
  el.btnBSynchro.addEventListener('click', startSynchroCapture);
  el.btnBSwitch.addEventListener('click', () => {
    if (!battle || battle.busy || state.team.length <= 1) return;
    const next = (battle.activeIdx + 1) % state.team.length;
    if (state.team[next].hp > 0) {
      battle.activeIdx = next;
      window.rpgAudio.playClick();
      renderBattleState(`Relais ! ${spiritDisplay(state.team[next]).name} entre en scène !`);
    }
  });
  el.btnBPotion.addEventListener('click', () => {
    if (!battle || battle.busy || state.potions <= 0) return;
    battle.busy = true;
    state.potions--;
    const p = state.team[battle.activeIdx];
    p.hp = Math.min(p.maxHp, p.hp + 25);
    window.rpgAudio.playHeal();
    saveState();
    renderBattleState(`Potion d'Harmonie utilisée ! ${spiritDisplay(p).name} récupère +25 PV !`);
    setTimeout(enemyTurn, 800);
  });
  el.btnBFlee.addEventListener('click', () => {
    if (!battle || battle.busy || battle.isChampion) return;
    window.rpgAudio.playClick();
    closeBattle();
  });

  // Header & Modal Buttons
  el.btnTeam.addEventListener('click', () => { if (mode === 'explore' || mode === 'modal') { closeModals(); openTeam(); } });
  el.btnQuests.addEventListener('click', () => { if (mode === 'explore' || mode === 'modal') { closeModals(); openQuests(); } });
  el.btnShop.addEventListener('click', () => { if (mode === 'explore' || mode === 'modal') { closeModals(); openShop(); } });
  el.btnCloseTeam.addEventListener('click', closeModals);
  el.btnCloseQuests.addEventListener('click', closeModals);
  el.btnCloseShop.addEventListener('click', closeModals);
  el.btnDemoGems.addEventListener('click', () => {
    state.gems += 500;
    window.rpgAudio.playHeal();
    saveState();
    renderShop();
  });
  el.shopTabs.querySelectorAll('.tab-btn').forEach((tab) => {
    tab.addEventListener('click', () => {
      el.shopTabs.querySelectorAll('.tab-btn').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      shopCat = tab.dataset.cat;
      renderShop();
    });
  });
  el.btnSound.addEventListener('click', () => {
    const on = window.rpgAudio.toggle();
    el.btnSound.textContent = on ? '🔊' : '🔇';
  });

  // Start / Continue
  function startAdventure(resume) {
    window.rpgAudio.init();
    if (resume) {
      const saved = loadState();
      if (saved) state = saved;
    } else {
      state = defaultState();
      saveState();
    }
    el.screenTitle.classList.add('hidden');
    mode = 'explore';
    enterZone(state.zoneId, state.player);
    showDialogue(
      '🐋',
      'GUIDE BORA-EXPRESS',
      "Bienvenue à Séoul ! Explore la ville 2.5D, capture des Esprits Musicaux visibles dans le parc, personnalise ton avatar à la Boutique, puis défie SORA à l'Arène !"
    );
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
