// BORA-EXPRESS 00:00 — Main Game Controller, Canvas Backdrop & Tour Map

(() => {
  const SAVE_KEY = 'bora_express_0000_save_v1';

  const defaultState = () => ({
    currentWagon: 0,
    maxUnlocked: 0,
    solvedWagons: [],
    discoveredHotspots: {}, // { wagonId: [hotspotId, ...] }
    artifacts: [],
    minutesElapsed: 0, // starts at 00:00
    harmony: 75,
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
    wagonScene: document.getElementById('wagon-scene'),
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
    finalClock: document.getElementById('final-clock'),
    finalHarmony: document.getElementById('final-harmony'),
    finalRank: document.getElementById('final-rank'),
    finalArtifacts: document.getElementById('final-artifacts')
  };

  // --- Save / Load ---
  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (_) {}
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

  // --- Render Functions ---
  function renderHUD() {
    const wagon = window.WAGONS[state.currentWagon];
    el.hudCityBadge.textContent = `Wagon ${wagon.id + 1}/7 • ${wagon.city}`;
    el.hudClock.textContent = formatClock(state.minutesElapsed);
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
      el.wagonStatusPill.textContent = '✓ Incident résolu';
      el.wagonStatusPill.className = 'status-pill status-solved';
    } else {
      el.wagonStatusPill.textContent = '🔒 Incident actif';
      el.wagonStatusPill.className = 'status-pill status-locked';
    }

    // Buttons
    el.btnOpenPuzzle.textContent = isSolved
      ? '✓ Terminal résolu (revoir)'
      : wagon.id === 6
      ? '✦ Ouvrir le pupitre final 00:00'
      : '⚡ Ouvrir le terminal d’énigme';

    if (isSolved && wagon.id < window.WAGONS.length - 1) {
      el.btnNextWagon.classList.remove('hidden');
      el.btnNextWagon.textContent = `🚆 Avancer vers ${window.WAGONS[wagon.id + 1].city} →`;
    } else {
      el.btnNextWagon.classList.add('hidden');
    }

    // Scene SVG
    el.wagonScene.innerHTML = window.renderWagonSVG(wagon, discovered, isSolved);
    el.wagonScene.querySelectorAll('.scene-hotspot').forEach((node) => {
      const activate = () => handleHotspotClick(wagon, node.dataset.hotspot);
      node.addEventListener('click', activate);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });

    // Clues list
    el.cluesCount.textContent = `${discovered.length}/${wagon.hotspots.length}`;
    el.cluesList.innerHTML = wagon.hotspots
      .map((h) => {
        const found = discovered.includes(h.id);
        return `<li class="clue-item ${found ? '' : 'undiscovered'}">${
          found ? `✦ ${h.clue}` : '• Indice non inspecté dans le wagon…'
        }</li>`;
      })
      .join('');

    renderHUD();
    renderTrainTrack();
    renderInventory();
    bgScene.setWeather(wagon.weather);
  }

  function handleHotspotClick(wagon, hotspotId) {
    const hotspot = wagon.hotspots.find((h) => h.id === hotspotId);
    if (!hotspot) return;

    if (!state.discoveredHotspots[wagon.id]) {
      state.discoveredHotspots[wagon.id] = [];
    }
    const isNew = !state.discoveredHotspots[wagon.id].includes(hotspotId);
    if (isNew) {
      state.discoveredHotspots[wagon.id].push(hotspotId);
      state.harmony = Math.min(100, state.harmony + 2);
      state.minutesElapsed += 2;
      window.boraAudio.playClue();
      saveState();
      renderCurrentWagon();
    } else {
      window.boraAudio.playClick();
    }

    setDialogue(hotspot.speaker, hotspot.text);

    if (hotspot.opensPuzzle) {
      setTimeout(() => openPuzzleModal(), 180);
    }
  }

  function goToWagon(idx) {
    state.currentWagon = idx;
    const wagon = window.WAGONS[idx];
    setDialogue(
      `ARRIVÉE • ${wagon.city.toUpperCase()}`,
      `Tu entres dans ${wagon.title}. Inspecte les points lumineux pour récolter les indices backstage.`
    );
    saveState();
    renderCurrentWagon();
  }

  // --- Puzzle Modal ---
  function openPuzzleModal() {
    const wagon = window.WAGONS[state.currentWagon];
    el.puzzleSubtitle.textContent = `WAGON ${wagon.id + 1} • ${wagon.city.toUpperCase()}`;
    el.puzzleTitle.textContent = wagon.puzzle.title;
    el.puzzleInstructions.textContent = wagon.puzzle.instructions;
    el.puzzleModal.classList.remove('hidden');

    window.mountPuzzle(wagon, el.puzzleBody, el.puzzleFeedback, state, {
      onWrong: () => {
        state.minutesElapsed += 5;
        state.harmony = Math.max(20, state.harmony - 3);
        window.boraAudio.playError();
        saveState();
        renderHUD();
      },
      onSolve: () => {
        const firstTime = !state.solvedWagons.includes(wagon.id);
        if (firstTime) {
          state.solvedWagons.push(wagon.id);
          state.harmony = Math.min(100, state.harmony + 6);
          state.minutesElapsed += 8;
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
          }, 950);
        } else {
          window.boraAudio.playSuccess();
          setTimeout(() => {
            closePuzzleModal();
            renderCurrentWagon();
            const artMsg = wagon.artifact
              ? ` Artefact récupéré : ${wagon.artifact.icon} ${wagon.artifact.name} !`
              : '';
            setDialogue(
              'INCIDENT RÉSOLU !',
              `Bravo ! La porte vers ${window.WAGONS[wagon.id + 1].city} est déverrouillée.${artMsg}`
            );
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
        <!-- Decorative latitude/longitude lines -->
        <g stroke="rgba(192,132,252,0.12)" stroke-width="1">
          <line x1="0" y1="90" x2="800" y2="90" />
          <line x1="0" y1="180" x2="800" y2="180" />
          <line x1="0" y1="270" x2="800" y2="270" />
          <line x1="200" y1="0" x2="200" y2="360" />
          <line x1="400" y1="0" x2="400" y2="360" />
          <line x1="600" y1="0" x2="600" y2="360" />
        </g>
        <!-- Stylized Continent Glows -->
        <ellipse cx="180" cy="175" rx="95" ry="60" fill="rgba(56,189,248,0.08)" />
        <ellipse cx="400" cy="140" rx="85" ry="50" fill="rgba(168,85,247,0.1)" />
        <ellipse cx="645" cy="175" rx="95" ry="60" fill="rgba(244,114,182,0.09)" />
        <!-- Train Route -->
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

    el.finalClock.textContent = formatClock(state.minutesElapsed);
    el.finalHarmony.textContent = `${state.harmony}%`;
    el.finalRank.textContent =
      state.harmony >= 92
        ? 'Légende Bora ✦'
        : state.harmony >= 78
        ? 'Directeur·se Étoile'
        : 'Régisseur·se de Nuit';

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
    let w = 0;
    let h = 0;
    let weather = 'stars';

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.8 + 0.4,
      speed: Math.random() * 0.0005 + 0.00015,
      twinkle: Math.random() * Math.PI * 2
    }));

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: -0.0015 - Math.random() * 0.002,
      vy: 0.001 + Math.random() * 0.0025,
      size: Math.random() * 2.5 + 1,
      hue: 270 + Math.random() * 60
    }));

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    function frame() {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#050312');
      grad.addColorStop(0.55, '#12082b');
      grad.addColorStop(1, '#1e0b3a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Stars drifting smoothly (train motion)
      stars.forEach((s) => {
        s.x -= s.speed;
        if (s.x < 0) s.x = 1;
        s.twinkle += 0.03;
        const alpha = 0.4 + 0.55 * Math.sin(s.twinkle);
        ctx.fillStyle = `rgba(233, 213, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Weather / Celebration particles
      particles.forEach((p) => {
        p.x += weather === 'celebration' ? p.vx * 0.3 : p.vx;
        p.y += weather === 'celebration' ? -p.vy * 1.1 : p.vy;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        if (p.y > 1) p.y = 0;
        if (p.y < 0) p.y = 1;

        if (weather === 'snow') {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === 'rain') {
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
          ctx.lineWidth = 1;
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

    return {
      setWeather: (newWeather) => {
        weather = newWeather || 'stars';
      }
    };
  })();

  // --- Event Listeners ---
  function startGame(resume) {
    window.boraAudio.init();
    window.boraAudio.startAmbient();
    window.boraAudio.playSuccess();

    if (resume) {
      const saved = loadState();
      state = saved || defaultState();
    } else {
      state = defaultState();
      saveState();
    }

    el.titleScreen.classList.add('hidden');
    el.victoryScreen.classList.add('hidden');
    el.gameShell.classList.remove('hidden');

    const w = window.WAGONS[state.currentWagon];
    setDialogue(
      'TOUR MANAGER (RADIO)',
      `Bienvenue à bord du Bora-Express ! Il est ${formatClock(state.minutesElapsed)}. Nous approchons de ${w.city} — clique sur les points lumineux du wagon pour enquêter.`
    );
    renderCurrentWagon();
  }

  el.btnStartNew.addEventListener('click', () => startGame(false));
  el.btnContinue.addEventListener('click', () => startGame(true));
  el.btnReplay.addEventListener('click', () => startGame(false));

  el.btnOpenPuzzle.addEventListener('click', () => {
    window.boraAudio.playClick();
    openPuzzleModal();
  });

  el.btnNextWagon.addEventListener('click', () => {
    if (state.currentWagon + 1 < window.WAGONS.length) {
      window.boraAudio.playClick();
      goToWagon(state.currentWagon + 1);
    }
  });

  el.btnClosePuzzle.addEventListener('click', closePuzzleModal);
  el.puzzleModal.addEventListener('click', (e) => {
    if (e.target === el.puzzleModal) closePuzzleModal();
  });

  el.btnMap.addEventListener('click', openMapModal);
  el.btnCloseMap.addEventListener('click', () => el.mapModal.classList.add('hidden'));
  el.mapModal.addEventListener('click', (e) => {
    if (e.target === el.mapModal) el.mapModal.classList.add('hidden');
  });

  el.btnHint.addEventListener('click', () => {
    const wagon = window.WAGONS[state.currentWagon];
    window.boraAudio.playClue();
    state.minutesElapsed += 3;
    saveState();
    renderHUD();
    setDialogue('RADIO TOUR MANAGER • INDICE', wagon.hint);
  });

  el.btnSound.addEventListener('click', () => {
    const on = window.boraAudio.toggle();
    el.btnSound.textContent = on ? '🔊 Son' : '🔇 Muet';
  });

  el.btnReset.addEventListener('click', () => {
    if (confirm('Recommencer la tournée depuis Séoul (Wagon 1) ?')) {
      startGame(false);
    }
  });

  // Check for existing save on title screen
  const existing = loadState();
  if (existing && (existing.currentWagon > 0 || existing.solvedWagons.length > 0)) {
    el.btnContinue.classList.remove('hidden');
  }
})();
