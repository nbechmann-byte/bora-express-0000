// BORA-EXPRESS 00:00 — 2D Playable Wagon Engine, HUD, Tour Map & Game Loop

(() => {
  const SAVE_KEY = 'bora_express_0000_save_v2';

  const defaultState = () => ({
    currentWagon: 0,
    maxUnlocked: 0,
    solvedWagons: [],
    discoveredHotspots: {},
    collectedStars: {}, // { wagonId: [starIdx, ...] }
    artifacts: [],
    minutesElapsed: 0,
    harmony: 75,
    score: 0,
    finished: false
  });

  let state = defaultState();

  // DOM References
  const el = {
    titleScreen: document.getElementById('title-screen'),
    victoryScreen: document.getElementById('victory-screen'),
    gameShell: document.getElementById('game-shell'),
    btnStartNew: document.getElementById('btn-start-new'),
    btnContinue: document.getElementById('btn-continue'),
    btnReplay: document.getElementById('btn-replay'),
    hudCityBadge: document.getElementById('hud-city-badge'),
    hudClock: document.getElementById('hud-clock'),
    hudScore: document.getElementById('hud-score'),
    hudHarmonyFill: document.getElementById('hud-harmony-fill'),
    hudHarmonyVal: document.getElementById('hud-harmony-val'),
    btnMap: document.getElementById('btn-map'),
    btnHint: document.getElementById('btn-hint'),
    btnSound: document.getElementById('btn-sound'),
    btnReset: document.getElementById('btn-reset'),
    trainWagonsBar: document.getElementById('train-wagons-bar'),
    wagonEra: document.getElementById('wagon-era'),
    wagonTitle: document.getElementById('wagon-title'),
    wagonStatusPill: document.getElementById('wagon-status-pill'),
    wagonCanvas: document.getElementById('wagon-canvas'),
    btnInteractNearby: document.getElementById('btn-interact-nearby'),
    btnMobileAction: document.getElementById('btn-mobile-action'),
    dialogueSpeaker: document.getElementById('dialogue-speaker'),
    dialogueText: document.getElementById('dialogue-text'),
    missionDesc: document.getElementById('mission-desc'),
    btnOpenPuzzle: document.getElementById('btn-open-puzzle'),
    btnNextWagon: document.getElementById('btn-next-wagon'),
    cluesCount: document.getElementById('clues-count'),
    cluesList: document.getElementById('clues-list'),
    artifactsCount: document.getElementById('artifacts-count'),
    inventoryGrid: document.getElementById('inventory-grid'),
    puzzleModal: document.getElementById('puzzle-modal'),
    puzzleSubtitle: document.getElementById('puzzle-subtitle'),
    puzzleTitle: document.getElementById('puzzle-title'),
    puzzleInstructions: document.getElementById('puzzle-instructions'),
    puzzleBody: document.getElementById('puzzle-body'),
    puzzleFeedback: document.getElementById('puzzle-feedback'),
    btnClosePuzzle: document.getElementById('btn-close-puzzle'),
    mapModal: document.getElementById('map-modal'),
    tourMapContainer: document.getElementById('tour-map-container'),
    btnCloseMap: document.getElementById('btn-close-map'),
    finalScore: document.getElementById('final-score'),
    finalHarmony: document.getElementById('final-harmony'),
    finalRank: document.getElementById('final-rank'),
    finalArtifacts: document.getElementById('final-artifacts')
  };

  // --- Save / Load ---
  function saveState() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (typeof parsed.currentWagon === 'number') return parsed;
    } catch (_) {}
    return null;
  }

  function formatClock(totalMinutes) {
    const hrs = Math.floor(totalMinutes / 60) % 24;
    const mins = totalMinutes % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
  }

  function setDialogue(speaker, text) {
    el.dialogueSpeaker.textContent = speaker;
    el.dialogueText.textContent = text;
  }

  // --- 2D Playable Wagon Character Engine ---
  const wagonCtx = el.wagonCanvas.getContext('2d');
  const player = {
    x: 110,
    y: 335,
    vx: 0,
    vy: 0,
    speed: 4.2,
    facing: 1,
    walkCycle: 0,
    target: null
  };
  const moveKeys = { left: false, right: false, up: false, down: false };
  let nearbyHotspot = null;
  let wagonStars = [];
  let trainScroll = 0;

  function setupWagonEntities(wagonId) {
    player.x = 95;
    player.y = 335;
    player.target = null;
    const collected = state.collectedStars[wagonId] || [];
    // 4 collectible floating Harmony stars per wagon
    wagonStars = [
      { idx: 0, x: 240, y: 355, collected: collected.includes(0) },
      { idx: 1, x: 370, y: 265, collected: collected.includes(1) },
      { idx: 2, x: 525, y: 360, collected: collected.includes(2) },
      { idx: 3, x: 725, y: 345, collected: collected.includes(3) }
    ];
  }

  function isModalOpen() {
    return (
      !el.puzzleModal.classList.contains('hidden') ||
      !el.mapModal.classList.contains('hidden') ||
      !el.titleScreen.classList.contains('hidden') ||
      !el.victoryScreen.classList.contains('hidden')
    );
  }

  function triggerNearbyInteraction() {
    if (isModalOpen()) return;
    const wagon = window.WAGONS[state.currentWagon];
    if (nearbyHotspot) {
      handleHotspotInteract(wagon, nearbyHotspot);
    } else {
      openPuzzleModal();
    }
  }

  function updateAndDrawWagon() {
    const wagon = window.WAGONS[state.currentWagon];
    if (!wagon || el.gameShell.classList.contains('hidden')) {
      requestAnimationFrame(updateAndDrawWagon);
      return;
    }

    const W = el.wagonCanvas.width;
    const H = el.wagonCanvas.height;
    trainScroll += 1.6;

    // Movement only when no modal is open
    if (!isModalOpen()) {
      let dx = 0;
      let dy = 0;
      if (moveKeys.left) dx -= 1;
      if (moveKeys.right) dx += 1;
      if (moveKeys.up) dy -= 1;
      if (moveKeys.down) dy += 1;

      if (dx !== 0 || dy !== 0) {
        player.target = null;
        if (dx !== 0 && dy !== 0) { dx *= 0.707; dy *= 0.707; }
      } else if (player.target) {
        const tx = player.target.x - player.x;
        const ty = player.target.y - player.y;
        const dist = Math.hypot(tx, ty);
        if (dist > 6) {
          dx = tx / dist;
          dy = ty / dist;
        } else {
          player.target = null;
        }
      }

      if (dx !== 0 || dy !== 0) {
        player.x = Math.max(46, Math.min(W - 46, player.x + dx * player.speed));
        player.y = Math.max(255, Math.min(H - 36, player.y + dy * player.speed));
        if (Math.abs(dx) > 0.1) player.facing = dx > 0 ? 1 : -1;
        player.walkCycle += 0.22;
      }

      // Collect floating Harmony stars
      wagonStars.forEach((st) => {
        if (!st.collected && Math.hypot(player.x - st.x, player.y - st.y) < 30) {
          st.collected = true;
          if (!state.collectedStars[wagon.id]) state.collectedStars[wagon.id] = [];
          state.collectedStars[wagon.id].push(st.idx);
          state.score += 40;
          state.harmony = Math.min(100, state.harmony + 2);
          window.boraAudio.playClue();
          saveState();
          renderHUD();
        }
      });

      // Check proximity to wagon hotspots
      let closest = null;
      let bestD = 76;
      wagon.hotspots.forEach((h) => {
        const d = Math.hypot(player.x - h.x, player.y - h.y);
        if (d < bestD) {
          bestD = d;
          closest = h;
        }
      });
      nearbyHotspot = closest;

      if (nearbyHotspot) {
        el.btnInteractNearby.classList.remove('hidden');
        el.btnInteractNearby.textContent = nearbyHotspot.opensPuzzle
          ? `🎮 Lancer : ${nearbyHotspot.label} [E]`
          : `✦ Parler / Inspecter : ${nearbyHotspot.label} [E]`;
      } else {
        el.btnInteractNearby.classList.add('hidden');
      }
    }

    // --- Render 2D Train Wagon Interior ---
    const [c1, c2, c3] = wagon.palette;
    const isSolved = state.solvedWagons.includes(wagon.id);
    const discovered = state.discoveredHotspots[wagon.id] || [];

    const wallGrad = wagonCtx.createLinearGradient(0, 0, 0, H);
    wallGrad.addColorStop(0, c1);
    wallGrad.addColorStop(0.6, c2);
    wallGrad.addColorStop(1, '#090617');
    wagonCtx.fillStyle = wallGrad;
    wagonCtx.fillRect(0, 0, W, H);

    // Ceiling neon trim
    wagonCtx.fillStyle = 'rgba(0,0,0,0.45)';
    wagonCtx.fillRect(0, 0, W, 38);
    wagonCtx.strokeStyle = c3;
    wagonCtx.lineWidth = 3;
    wagonCtx.beginPath();
    wagonCtx.moveTo(30, 38);
    wagonCtx.lineTo(W - 30, 38);
    wagonCtx.stroke();

    // Panoramic Moving Windows
    [60, 440].forEach((wx) => {
      wagonCtx.save();
      wagonCtx.beginPath();
      wagonCtx.roundRect(wx, 62, 300, 145, 16);
      wagonCtx.clip();

      const skyG = wagonCtx.createLinearGradient(wx, 62, wx, 207);
      skyG.addColorStop(0, '#040210');
      skyG.addColorStop(1, c2);
      wagonCtx.fillStyle = skyG;
      wagonCtx.fillRect(wx, 62, 300, 145);

      // Moving passing stars & city lights outside window
      for (let i = 0; i < 12; i++) {
        const sx = wx + (((i * 37 - trainScroll * (0.7 + (i % 3) * 0.3)) % 300) + 300) % 300;
        const sy = 76 + (i * 19) % 85;
        wagonCtx.fillStyle = i % 2 === 0 ? '#ffffff' : '#fde68a';
        wagonCtx.beginPath();
        wagonCtx.arc(sx, sy, 1.8, 0, Math.PI * 2);
        wagonCtx.fill();
      }
      // Passing silhouette hills/buildings
      wagonCtx.fillStyle = 'rgba(8, 5, 24, 0.8)';
      for (let b = 0; b < 8; b++) {
        const bx = wx + (((b * 48 - trainScroll * 1.4) % 340) + 340) % 340 - 20;
        const bh = 25 + ((b * 17) % 35);
        wagonCtx.fillRect(bx, 207 - bh, 34, bh);
      }
      wagonCtx.restore();

      wagonCtx.strokeStyle = 'rgba(255,255,255,0.24)';
      wagonCtx.lineWidth = 3;
      wagonCtx.beginPath();
      wagonCtx.roundRect(wx, 62, 300, 145, 16);
      wagonCtx.stroke();
    });

    // City Plaque
    wagonCtx.fillStyle = 'rgba(7,5,20,0.9)';
    wagonCtx.strokeStyle = c3;
    wagonCtx.lineWidth = 1.5;
    wagonCtx.beginPath();
    wagonCtx.roundRect(352, 24, 96, 26, 13);
    wagonCtx.fill();
    wagonCtx.stroke();
    wagonCtx.fillStyle = '#f8fafc';
    wagonCtx.font = 'bold 11px Outfit, sans-serif';
    wagonCtx.textAlign = 'center';
    wagonCtx.fillText(wagon.city.toUpperCase(), 400, 41);

    // Walkable Floor & Carpet
    wagonCtx.fillStyle = '#0d0821';
    wagonCtx.fillRect(0, 236, W, H - 236);
    wagonCtx.fillStyle = 'rgba(168, 85, 247, 0.16)';
    wagonCtx.fillRect(36, 262, W - 72, H - 288);
    wagonCtx.strokeStyle = c3;
    wagonCtx.lineWidth = 2;
    wagonCtx.beginPath();
    wagonCtx.moveTo(0, 236);
    wagonCtx.lineTo(W, 236);
    wagonCtx.stroke();

    // Right Door to next wagon
    wagonCtx.fillStyle = isSolved ? 'rgba(52, 211, 153, 0.25)' : 'rgba(251, 113, 133, 0.15)';
    wagonCtx.strokeStyle = isSolved ? '#34d399' : '#fb7185';
    wagonCtx.lineWidth = 2;
    wagonCtx.fillRect(W - 26, 265, 22, 110);
    wagonCtx.strokeRect(W - 26, 265, 22, 110);

    // Collectible Floating Harmony Stars
    wagonStars.forEach((st) => {
      if (st.collected) return;
      const bob = Math.sin(trainScroll * 0.08 + st.idx) * 4;
      wagonCtx.save();
      wagonCtx.shadowColor = '#fbbf24';
      wagonCtx.shadowBlur = 12;
      wagonCtx.fillStyle = '#fde68a';
      wagonCtx.font = '18px sans-serif';
      wagonCtx.textAlign = 'center';
      wagonCtx.textBaseline = 'middle';
      wagonCtx.fillText('★', st.x, st.y + bob);
      wagonCtx.restore();
    });

    // Interactive Hotspots (Crew / Props / Mini-Game Terminal)
    wagon.hotspots.forEach((h) => {
      const found = discovered.includes(h.id);
      const isNear = nearbyHotspot && nearbyHotspot.id === h.id;
      const color = h.opensPuzzle
        ? isSolved ? '#34d399' : '#fbbf24'
        : found ? '#34d399' : '#f472b6';

      wagonCtx.save();
      const pulse = 26 + Math.sin(trainScroll * 0.08) * 3;
      wagonCtx.fillStyle = color;
      wagonCtx.globalAlpha = isNear ? 0.34 : 0.14;
      wagonCtx.beginPath();
      wagonCtx.arc(h.x, h.y, pulse, 0, Math.PI * 2);
      wagonCtx.fill();
      wagonCtx.globalAlpha = 1;

      wagonCtx.fillStyle = 'rgba(12, 7, 30, 0.9)';
      wagonCtx.strokeStyle = color;
      wagonCtx.lineWidth = isNear ? 3.5 : 2;
      wagonCtx.beginPath();
      wagonCtx.arc(h.x, h.y, 20, 0, Math.PI * 2);
      wagonCtx.fill();
      wagonCtx.stroke();

      wagonCtx.fillStyle = '#fff';
      wagonCtx.font = 'bold 16px sans-serif';
      wagonCtx.textAlign = 'center';
      wagonCtx.textBaseline = 'middle';
      wagonCtx.fillText(h.opensPuzzle ? (isSolved ? '✓' : '🎮') : found ? '✓' : '✦', h.x, h.y);

      // Label tag
      wagonCtx.fillStyle = 'rgba(7, 5, 20, 0.88)';
      wagonCtx.beginPath();
      wagonCtx.roundRect(h.x - 56, h.y - 44, 112, 20, 10);
      wagonCtx.fill();
      wagonCtx.fillStyle = isNear ? '#fde68a' : '#f8fafc';
      wagonCtx.font = '600 11px Outfit, sans-serif';
      wagonCtx.fillText(isNear ? `[E] ${h.label}` : h.label, h.x, h.y - 34);
      wagonCtx.restore();
    });

    // Click target marker
    if (player.target) {
      wagonCtx.strokeStyle = 'rgba(192, 132, 252, 0.6)';
      wagonCtx.lineWidth = 2;
      wagonCtx.beginPath();
      wagonCtx.arc(player.target.x, player.target.y, 8, 0, Math.PI * 2);
      wagonCtx.stroke();
    }

    // --- Draw Playable Character Sprite (Backstage Director + Army Bomb Lantern) ---
    const bobY = Math.sin(player.walkCycle) * 2.5;
    wagonCtx.save();
    wagonCtx.translate(player.x, player.y + bobY);

    // Soft Army Bomb purple glow aura around player
    const aura = wagonCtx.createRadialGradient(0, -8, 4, 0, -8, 44);
    aura.addColorStop(0, 'rgba(192, 132, 252, 0.42)');
    aura.addColorStop(1, 'rgba(192, 132, 252, 0)');
    wagonCtx.fillStyle = aura;
    wagonCtx.beginPath();
    wagonCtx.arc(0, -8, 44, 0, Math.PI * 2);
    wagonCtx.fill();

    // Shadow
    wagonCtx.fillStyle = 'rgba(0,0,0,0.45)';
    wagonCtx.beginPath();
    wagonCtx.ellipse(0, 14, 14, 5, 0, 0, Math.PI * 2);
    wagonCtx.fill();

    // Body (Purple Backstage Jacket)
    wagonCtx.fillStyle = '#a855f7';
    wagonCtx.beginPath();
    wagonCtx.roundRect(-10, -8, 20, 20, 7);
    wagonCtx.fill();

    // Head
    wagonCtx.fillStyle = '#fde68a';
    wagonCtx.beginPath();
    wagonCtx.arc(0, -16, 9, 0, Math.PI * 2);
    wagonCtx.fill();

    // Headphones
    wagonCtx.strokeStyle = '#f472b6';
    wagonCtx.lineWidth = 2.5;
    wagonCtx.beginPath();
    wagonCtx.arc(0, -17, 10, Math.PI, 0);
    wagonCtx.stroke();

    // Glowing Army Bomb lightstick held in hand
    const lx = player.facing * 14;
    wagonCtx.strokeStyle = '#cbd5e1';
    wagonCtx.lineWidth = 2;
    wagonCtx.beginPath();
    wagonCtx.moveTo(lx, 2);
    wagonCtx.lineTo(lx, -8);
    wagonCtx.stroke();
    wagonCtx.shadowColor = '#e879f9';
    wagonCtx.shadowBlur = 12;
    wagonCtx.fillStyle = '#f5d0fe';
    wagonCtx.beginPath();
    wagonCtx.arc(lx, -11, 5, 0, Math.PI * 2);
    wagonCtx.fill();

    wagonCtx.restore();

    requestAnimationFrame(updateAndDrawWagon);
  }

  // --- UI Renderers ---
  function renderHUD() {
    const wagon = window.WAGONS[state.currentWagon];
    el.hudCityBadge.textContent = `Wagon ${wagon.id + 1}/7 • ${wagon.city}`;
    el.hudClock.textContent = formatClock(state.minutesElapsed);
    el.hudScore.textContent = String(state.score);
    const h = Math.max(0, Math.min(100, state.harmony));
    el.hudHarmonyFill.style.width = `${h}%`;
    el.hudHarmonyVal.textContent = `${h}%`;
  }

  function renderTrainTrack() {
    el.trainWagonsBar.innerHTML = window.WAGONS.map((w, idx) => {
      const isCurrent = idx === state.currentWagon;
      const isSolved = state.solvedWagons.includes(idx);
      const isUnlocked = idx <= state.maxUnlocked;
      const classes = [
        'wagon-pill',
        isCurrent ? 'current' : '',
        isSolved ? 'solved' : '',
        isUnlocked ? 'unlocked' : 'locked'
      ].join(' ');
      const statusIcon = isSolved ? '✓' : isUnlocked ? '●' : '🔒';
      const connector = idx < window.WAGONS.length - 1 ? '<div class="wagon-connector"></div>' : '';
      return `
        <button class="${classes}" data-wagon="${idx}" ${isUnlocked ? '' : 'disabled'}>
          <span class="wagon-pill-num">${statusIcon} W${idx + 1}</span>
          <span class="wagon-pill-city">${w.city}</span>
        </button>
        ${connector}
      `;
    }).join('');

    el.trainWagonsBar.querySelectorAll('.wagon-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.wagon);
        if (idx <= state.maxUnlocked) {
          window.boraAudio.playClick();
          goToWagon(idx);
        }
      });
    });
  }

  function renderInventory() {
    const allArtifacts = window.WAGONS.filter((w) => w.artifact).map((w) => w.artifact);
    el.artifactsCount.textContent = `${state.artifacts.length}/${allArtifacts.length}`;
    el.inventoryGrid.innerHTML = allArtifacts
      .map((art) => {
        const owned = state.artifacts.includes(art.id);
        return `
          <div class="inv-slot ${owned ? 'owned' : ''}" title="${owned ? art.name : 'Artefact non récupéré'}">
            <span class="inv-icon">${owned ? art.icon : '◇'}</span>
            <span class="inv-name">${owned ? art.name : '???'}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderCurrentWagon() {
    const wagon = window.WAGONS[state.currentWagon];
    const isSolved = state.solvedWagons.includes(wagon.id);
    const discovered = state.discoveredHotspots[wagon.id] || [];

    el.wagonEra.textContent = wagon.era;
    el.wagonTitle.textContent = wagon.title;
    el.missionDesc.textContent = wagon.mission;

    if (isSolved) {
      el.wagonStatusPill.textContent = '✓ Défi réussi';
      el.wagonStatusPill.className = 'status-pill status-solved';
    } else {
      el.wagonStatusPill.textContent = '🔒 Défi actif';
      el.wagonStatusPill.className = 'status-pill status-locked';
    }

    el.btnOpenPuzzle.textContent = isSolved
      ? '↻ Rejouer le mini-jeu'
      : wagon.id === 6
      ? '🎆 Lancer le Final 00:00'
      : '🎮 Lancer le mini-jeu';

    if (isSolved && wagon.id < window.WAGONS.length - 1) {
      el.btnNextWagon.classList.remove('hidden');
      el.btnNextWagon.textContent = `🚆 Avancer vers ${window.WAGONS[wagon.id + 1].city} →`;
    } else {
      el.btnNextWagon.classList.add('hidden');
    }

    el.cluesCount.textContent = `${discovered.length}/${wagon.hotspots.length}`;
    el.cluesList.innerHTML = wagon.hotspots
      .map((h) => {
        const found = discovered.includes(h.id);
        return `<li class="clue-item ${found ? '' : 'undiscovered'}">${
          found ? `✦ ${h.clue}` : '• Approche-toi dans le wagon pour découvrir…'
        }</li>`;
      })
      .join('');

    renderHUD();
    renderTrainTrack();
    renderInventory();
    bgScene.setWeather(wagon.weather);
  }

  function handleHotspotInteract(wagon, hotspot) {
    if (!state.discoveredHotspots[wagon.id]) state.discoveredHotspots[wagon.id] = [];
    if (!state.discoveredHotspots[wagon.id].includes(hotspot.id)) {
      state.discoveredHotspots[wagon.id].push(hotspot.id);
      state.harmony = Math.min(100, state.harmony + 2);
      state.score += 30;
      state.minutesElapsed += 2;
      window.boraAudio.playClue();
      saveState();
      renderCurrentWagon();
    } else {
      window.boraAudio.playClick();
    }
    setDialogue(hotspot.speaker, hotspot.text);
    if (hotspot.opensPuzzle) {
      setTimeout(() => openPuzzleModal(), 160);
    }
  }

  function goToWagon(idx) {
    state.currentWagon = idx;
    const wagon = window.WAGONS[idx];
    setupWagonEntities(idx);
    setDialogue(
      `ARRIVÉE • ${wagon.city.toUpperCase()}`,
      `Tu entres dans ${wagon.title}. Déplace-toi dans le wagon pour ramasser les ★ et relever le défi !`
    );
    saveState();
    renderCurrentWagon();
  }

  // --- Mini-Game Modal ---
  function openPuzzleModal() {
    const wagon = window.WAGONS[state.currentWagon];
    el.puzzleSubtitle.textContent = `WAGON ${wagon.id + 1} • ${wagon.city.toUpperCase()}`;
    el.puzzleTitle.textContent = wagon.puzzle.title;
    el.puzzleInstructions.textContent = wagon.puzzle.instructions;
    el.puzzleModal.classList.remove('hidden');

    // Clear walking keys so player stops moving
    moveKeys.left = moveKeys.right = moveKeys.up = moveKeys.down = false;
    player.target = null;

    window.mountPuzzle(wagon, el.puzzleBody, el.puzzleFeedback, state, {
      onScore: (pts) => {
        state.score += pts;
        renderHUD();
      },
      onWrong: () => {
        state.minutesElapsed += 3;
        state.harmony = Math.max(20, state.harmony - 2);
        saveState();
        renderHUD();
      },
      onSolve: () => {
        const firstTime = !state.solvedWagons.includes(wagon.id);
        if (firstTime) {
          state.solvedWagons.push(wagon.id);
          state.harmony = Math.min(100, state.harmony + 6);
          state.score += 250;
          state.minutesElapsed += 6;
          if (wagon.artifact && !state.artifacts.includes(wagon.artifact.id)) {
            state.artifacts.push(wagon.artifact.id);
          }
          if (wagon.id + 1 > state.maxUnlocked && wagon.id + 1 < window.WAGONS.length) {
            state.maxUnlocked = wagon.id + 1;
          }
        }
        saveState();

        if (wagon.id === 6) {
          window.boraAudio.playFinale();
          setTimeout(() => {
            closePuzzleModal();
            showVictory();
          }, 900);
        } else {
          window.boraAudio.playSuccess();
          setTimeout(() => {
            closePuzzleModal();
            renderCurrentWagon();
            const artMsg = wagon.artifact ? ` Artefact gagné : ${wagon.artifact.icon} ${wagon.artifact.name} !` : '';
            setDialogue('DÉFI RÉUSSI !', `Super ! La porte vers ${window.WAGONS[wagon.id + 1].city} est ouverte.${artMsg}`);
          }, 950);
        }
      }
    });
  }

  function closePuzzleModal() {
    window.cleanupActivePuzzle();
    el.puzzleModal.classList.add('hidden');
  }

  // --- World Tour Map Modal ---
  function openMapModal() {
    window.boraAudio.playClick();
    const stops = [
      { id: 0, name: 'Séoul', x: 640, y: 175 },
      { id: 1, name: 'Tokyo', x: 695, y: 185 },
      { id: 2, name: 'Paris', x: 395, y: 145 },
      { id: 3, name: 'Londres', x: 365, y: 120 },
      { id: 4, name: 'New York', x: 225, y: 165 },
      { id: 5, name: 'Los Angeles', x: 130, y: 190 },
      { id: 6, name: 'Stade Mikrokosmos', x: 400, y: 295 }
    ];
    const pathD = stops.map((s, i) => `${i === 0 ? 'M' : 'L'} ${s.x} ${s.y}`).join(' ');
    const nodesMarkup = stops
      .map((s) => {
        const solved = state.solvedWagons.includes(s.id);
        const current = state.currentWagon === s.id;
        const unlocked = s.id <= state.maxUnlocked;
        const fill = solved ? '#34d399' : current ? '#f472b6' : unlocked ? '#c084fc' : '#475569';
        return `
          <g>
            ${current ? `<circle cx="${s.x}" cy="${s.y}" r="18" fill="#f472b6" fill-opacity="0.25" class="hotspot-pulse" />` : ''}
            <circle cx="${s.x}" cy="${s.y}" r="9" fill="${fill}" stroke="#ffffff" stroke-width="2" />
            <text x="${s.x}" y="${s.y - 16}" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">
              ${s.id + 1}. ${s.name}
            </text>
          </g>
        `;
      })
      .join('');

    el.tourMapContainer.innerHTML = `
      <svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg">
        <g stroke="rgba(192,132,252,0.12)" stroke-width="1">
          <line x1="0" y1="90" x2="800" y2="90" />
          <line x1="0" y1="180" x2="800" y2="180" />
          <line x1="0" y1="270" x2="800" y2="270" />
          <line x1="200" y1="0" x2="200" y2="360" />
          <line x1="400" y1="0" x2="400" y2="360" />
          <line x1="600" y1="0" x2="600" y2="360" />
        </g>
        <ellipse cx="180" cy="175" rx="95" ry="60" fill="rgba(56,189,248,0.08)" />
        <ellipse cx="400" cy="140" rx="85" ry="50" fill="rgba(168,85,247,0.1)" />
        <ellipse cx="645" cy="175" rx="95" ry="60" fill="rgba(244,114,182,0.09)" />
        <path d="${pathD}" fill="none" stroke="#c084fc" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.85" />
        ${nodesMarkup}
      </svg>
    `;
    el.mapModal.classList.remove('hidden');
  }

  // --- Victory Screen ---
  function showVictory() {
    state.finished = true;
    saveState();
    bgScene.setWeather('celebration');

    el.finalScore.textContent = String(state.score);
    el.finalHarmony.textContent = `${state.harmony}%`;
    el.finalRank.textContent =
      state.score >= 3000 ? 'Légende Bora ✦' : state.score >= 2000 ? 'Directeur·se Étoile' : 'Régisseur·se de Nuit';

    const allArtifacts = window.WAGONS.filter((w) => w.artifact).map((w) => w.artifact);
    el.finalArtifacts.innerHTML = allArtifacts
      .map((a) => `<span class="v-art-pill">${a.icon} ${a.name}</span>`)
      .join('');

    el.victoryScreen.classList.remove('hidden');
  }

  // --- Background Night Sky Canvas ---
  const bgScene = (() => {
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, weather = 'stars';
    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + 0.4,
      speed: Math.random() * 0.0005 + 0.00015, twinkle: Math.random() * 6.28
    }));
    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random(), y: Math.random(), vx: -0.0015 - Math.random() * 0.002,
      vy: 0.001 + Math.random() * 0.002, size: Math.random() * 2.5 + 1, hue: 270 + Math.random() * 60
    }));
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    resize();

    function frame() {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#050312');
      grad.addColorStop(0.55, '#12082b');
      grad.addColorStop(1, '#1e0b3a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      stars.forEach((s) => {
        s.x -= s.speed;
        if (s.x < 0) s.x = 1;
        s.twinkle += 0.03;
        ctx.fillStyle = `rgba(233, 213, 255, ${0.4 + 0.55 * Math.sin(s.twinkle)})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      particles.forEach((p) => {
        p.x += weather === 'celebration' ? p.vx * 0.3 : p.vx;
        p.y += weather === 'celebration' ? -p.vy * 1.1 : p.vy;
        if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
        if (p.y > 1) p.y = 0; if (p.y < 0) p.y = 1;

        if (weather === 'snow') {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === 'rain') {
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
          ctx.beginPath();
          ctx.moveTo(p.x * w, p.y * h);
          ctx.lineTo(p.x * w - 6, p.y * h + 14);
          ctx.stroke();
        } else if (weather === 'celebration') {
          ctx.fillStyle = `hsla(${p.hue}, 90%, 72%, 0.78)`;
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.size * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      requestAnimationFrame(frame);
    }
    frame();
    return { setWeather: (nw) => { weather = nw || 'stars'; } };
  })();

  // --- Controls: Keyboard, Click-to-Walk & Touch D-Pad ---
  window.addEventListener('keydown', (e) => {
    if (isModalOpen()) return;
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'q' || k === 'a') moveKeys.left = true;
    if (k === 'arrowright' || k === 'd') moveKeys.right = true;
    if (k === 'arrowup' || k === 'z' || k === 'w') moveKeys.up = true;
    if (k === 'arrowdown' || k === 's') moveKeys.down = true;
    if (k === 'e' || e.code === 'Space') {
      if (nearbyHotspot) {
        e.preventDefault();
        triggerNearbyInteraction();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'q' || k === 'a') moveKeys.left = false;
    if (k === 'arrowright' || k === 'd') moveKeys.right = false;
    if (k === 'arrowup' || k === 'z' || k === 'w') moveKeys.up = false;
    if (k === 'arrowdown' || k === 's') moveKeys.down = false;
  });

  // Click/Tap inside wagon canvas walks character there (and interacts if clicking a nearby hotspot!)
  el.wagonCanvas.addEventListener('pointerdown', (e) => {
    if (isModalOpen()) return;
    const rect = el.wagonCanvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * el.wagonCanvas.width;
    const cy = ((e.clientY - rect.top) / rect.height) * el.wagonCanvas.height;
    const clampedY = Math.max(255, Math.min(el.wagonCanvas.height - 36, cy));
    player.target = { x: cx, y: clampedY };

    // If tapping directly on a hotspot while already close, interact immediately
    const wagon = window.WAGONS[state.currentWagon];
    const clickedSpot = wagon.hotspots.find((h) => Math.hypot(cx - h.x, cy - h.y) < 34);
    if (clickedSpot && Math.hypot(player.x - clickedSpot.x, player.y - clickedSpot.y) < 88) {
      handleHotspotInteract(wagon, clickedSpot);
    }
  });

  // On-screen D-Pad buttons
  document.querySelectorAll('.dpad-btn').forEach((btn) => {
    const dir = btn.dataset.dir;
    const on = (e) => { e.preventDefault(); moveKeys[dir] = true; btn.classList.add('pressed'); };
    const off = () => { moveKeys[dir] = false; btn.classList.remove('pressed'); };
    btn.addEventListener('pointerdown', on);
    btn.addEventListener('pointerup', off);
    btn.addEventListener('pointerleave', off);
    btn.addEventListener('pointercancel', off);
  });

  el.btnInteractNearby.addEventListener('click', triggerNearbyInteraction);
  el.btnMobileAction.addEventListener('click', triggerNearbyInteraction);

  // --- Game Start & Standard Buttons ---
  function startGame(resume) {
    window.boraAudio.init();
    window.boraAudio.startAmbient();
    window.boraAudio.playSuccess();

    state = resume ? loadState() || defaultState() : defaultState();
    saveState();

    el.titleScreen.classList.add('hidden');
    el.victoryScreen.classList.add('hidden');
    el.gameShell.classList.remove('hidden');

    setupWagonEntities(state.currentWagon);
    const w = window.WAGONS[state.currentWagon];
    setDialogue(
      'TOUR MANAGER (RADIO)',
      `Bienvenue dans le Bora-Express ! Déplace-toi dans ${w.city} (ZQSD / Flèches ou clic), attrape les ★ dorées et lance le mini-jeu du wagon !`
    );
    renderCurrentWagon();
  }

  el.btnStartNew.addEventListener('click', () => startGame(false));
  el.btnContinue.addEventListener('click', () => startGame(true));
  el.btnReplay.addEventListener('click', () => startGame(false));
  el.btnOpenPuzzle.addEventListener('click', () => { window.boraAudio.playClick(); openPuzzleModal(); });
  el.btnNextWagon.addEventListener('click', () => {
    if (state.currentWagon + 1 < window.WAGONS.length) {
      window.boraAudio.playClick();
      goToWagon(state.currentWagon + 1);
    }
  });
  el.btnClosePuzzle.addEventListener('click', closePuzzleModal);
  el.puzzleModal.addEventListener('click', (e) => { if (e.target === el.puzzleModal) closePuzzleModal(); });
  el.btnMap.addEventListener('click', openMapModal);
  el.btnCloseMap.addEventListener('click', () => el.mapModal.classList.add('hidden'));
  el.mapModal.addEventListener('click', (e) => { if (e.target === el.mapModal) el.mapModal.classList.add('hidden'); });
  el.btnHint.addEventListener('click', () => {
    const wagon = window.WAGONS[state.currentWagon];
    window.boraAudio.playClue();
    state.minutesElapsed += 2;
    saveState();
    renderHUD();
    setDialogue('RADIO TOUR MANAGER • ASTUCE', wagon.hint);
  });
  el.btnSound.addEventListener('click', () => {
    const on = window.boraAudio.toggle();
    el.btnSound.textContent = on ? '🔊 Son' : '🔇 Muet';
  });
  el.btnReset.addEventListener('click', () => {
    if (confirm('Recommencer la tournée depuis Séoul (Wagon 1) ?')) startGame(false);
  });

  const existing = loadState();
  if (existing && (existing.currentWagon > 0 || existing.solvedWagons.length > 0)) {
    el.btnContinue.classList.remove('hidden');
  }

  requestAnimationFrame(updateAndDrawWagon);
})();
