// BORA-EXPRESS 00:00 — 7 Wagons Data & 7 Real-Time Arcade Mini-Games

window.WAGONS = [
  {
    id: 0,
    city: 'Séoul',
    era: 'Ère HYYH • Spring Day',
    title: 'Wagon 1 — Le Dortoir des Souvenirs',
    palette: ['#1e1145', '#4c1d95', '#f472b6'],
    weather: 'snow',
    mission:
      "Le vent d'hiver a dispersé les pétales Smeraldo ! Déplace la lanterne pour attraper 10 pétales lumineux tout en évitant les rafales glacées.",
    hint: "Astuce : Glisse la souris / le doigt sur l'écran (ou utilise ← →) pour déplacer la lanterne sous les pétales roses 🌸 et esquive les éclats bleus ❄️ !",
    artifact: { id: 'smeraldo', icon: '🌸', name: 'Fleur Smeraldo' },
    hotspots: [
      {
        id: 'h1-calendar', x: 165, y: 275, label: 'Calendrier',
        speaker: 'ARCHIVES DE SÉOUL',
        text: "Le 13 juin est entouré en violet. Une brise hivernale s'engouffre par la fenêtre entrouverte.",
        clue: 'Indice : Les pétales Smeraldo brillent en rose dans la neige.'
      },
      {
        id: 'h1-crew', x: 410, y: 310, label: 'Accessoiriste',
        speaker: 'MIN-JI (ACCESSOIRISTE)',
        text: "« Vite ! Nos pétales Smeraldo s'envolent ! Prends la lanterne violette au bout du wagon et rattrape-en 10 ! »",
        clue: 'Mission : Attraper 10 pétales sans geler la lanterne.'
      },
      {
        id: 'h1-terminal', x: 660, y: 295, label: 'Lanterne Smeraldo',
        speaker: 'DÉFI • CHASSE AUX PÉTALES',
        text: "Prêt·e ? Lance le mini-jeu d'adresse pour attraper les pétales Smeraldo !",
        clue: 'Mini-jeu : Chasse aux Pétales Smeraldo',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'catch_petals',
      title: 'Chasse aux Pétales Smeraldo',
      instructions: 'Déplace la lanterne (← → / Q D ou glisser souris/doigt) pour attraper 10 pétales 🌸 et éviter les rafales ❄️ !'
    }
  },
  {
    id: 1,
    city: 'Tokyo',
    era: 'Ère Wings',
    title: 'Wagon 2 — La Cabine des Miroirs',
    palette: ['#1a0b2e', '#78350f', '#fbbf24'],
    weather: 'rain',
    mission:
      "Vise avec le projecteur doré et utilise les rebonds sur les miroirs pour charger les 3 Cristaux Wings en évitant l'ombre mobile.",
    hint: "Astuce : Déplace la souris/le doigt dans la zone (ou ← →) pour orienter le rayon doré et maintenir le faisceau sur chacun des 3 cristaux !",
    artifact: { id: 'prism', icon: '🪞', name: 'Prisme Doré' },
    hotspots: [
      {
        id: 'h2-stylist', x: 185, y: 295, label: 'Styliste',
        speaker: 'HARU (STYLISTE)',
        text: "« Les broderies dorées ne s'activent que si le rayon laser charge les 3 cristaux Wings ! Attention au rideau d'ombre qui bouge. »",
        clue: 'Les 3 cristaux doivent être chargés à 100%.'
      },
      {
        id: 'h2-mirror', x: 425, y: 280, label: 'Miroir latéral',
        speaker: 'NOTE OPTIQUE',
        text: "« Les parois supérieure et latérales réfléchissent le faisceau doré : utilise les rebonds pour contourner l'obstacle ! »",
        clue: 'Le laser rebondit sur les murs dorés.'
      },
      {
        id: 'h2-terminal', x: 655, y: 300, label: 'Projecteur Wings',
        speaker: 'DÉFI • RAYON DE SCÈNE',
        text: "Prends les commandes du projecteur laser et charge les 3 cristaux Wings !",
        clue: 'Mini-jeu : Rayon de Scène (Visée & Rebonds)',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'laser_bounce',
      title: 'Rayon de Scène — Cristaux Wings',
      instructions: 'Oriente le faisceau doré (souris/doigt ou ← →) pour charger les 3 cristaux à 100% en contournant la barre d’ombre !'
    }
  },
  {
    id: 2,
    city: 'Paris',
    era: 'Ère Love Yourself : Tear',
    title: 'Wagon 3 — Le Studio Acoustique',
    palette: ['#0f172a', '#312e81', '#38bdf8'],
    weather: 'stars',
    mission:
      "La bande maîtresse de Paris est désynchronisée ! Joue le mini-jeu de rythme en temps réel et valide 12 notes lumineuses en cadence.",
    hint: "Astuce : Appuie sur D, F, J, K (ou clique/tape directement sur les 4 boutons colorés) au moment où la note traverse la ligne blanche !",
    artifact: { id: 'tape', icon: '🎵', name: 'Bande Maîtresse' },
    hotspots: [
      {
        id: 'h3-engineer', x: 195, y: 300, label: 'Ingénieur Son',
        speaker: 'LUCAS (INGÉNIEUR SON)',
        text: "« Le Stade de France ouvre bientôt ! Mets ton casque et enchaîne 12 notes en rythme sur la console pour restaurer le mixage. »",
        clue: 'Touches clavier : D • F • J • K (ou tactile).'
      },
      {
        id: 'h3-vinyl', x: 430, y: 285, label: 'Platine vinyle',
        speaker: 'PLATINE DE STUDIO',
        text: "Un tempo régulier pulse à 110 BPM. Les combos augmentent ton score et l'Harmonie !",
        clue: 'Enchaîne les combos pour booster ton score.'
      },
      {
        id: 'h3-terminal', x: 655, y: 295, label: 'Console Rythme',
        speaker: 'DÉFI • RYTHME DU STADE',
        text: "Lance la piste et frappe les notes en cadence !",
        clue: 'Mini-jeu : Rythme du Stade (4 pistes)',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'rhythm_lanes',
      title: 'Rythme du Stade — Paris',
      instructions: 'Frappe D, F, J, K (ou clique sur les 4 pads) quand les notes lumineuses atteignent la ligne cible ! Objectif : 12 notes réussies.'
    }
  },
  {
    id: 3,
    city: 'Londres',
    era: 'Ère Map of the Soul',
    title: 'Wagon 4 — Le Labyrinthe Scénique',
    palette: ['#1e1b4b', '#581c87', '#e879f9'],
    weather: 'rain',
    mission:
      "Les 4 pages de la setlist de Wembley sont tombées dans la zone d'ombre ! Infiltre l'arène, récupère les 4 orbes et esquive les faisceaux patrouilleurs.",
    hint: "Astuce : Utilise ZQSD / Flèches (ou clique/maintiens vers où aller dans le mini-jeu) pour contourner les projecteurs rouges et attraper les 4 orbes dorés !",
    artifact: { id: 'setlist', icon: '📜', name: 'Setlist Scellée' },
    hotspots: [
      {
        id: 'h4-director', x: 185, y: 295, label: 'Metteur en scène',
        speaker: 'CLAIRE (SCÉNOGRAPHE)',
        text: "« Nos 4 actes (Persona, Shadow, Ego, Encore) sont dispersés dans la salle noire ! Esquive les faisceaux de sécurité pour les récupérer. »",
        clue: '4 orbes dorés à ramasser sans toucher les ombres.'
      },
      {
        id: 'h4-model', x: 420, y: 310, label: 'Plan de Wembley',
        speaker: 'PLAN DES COULISSES',
        text: "Les faisceaux tournent à vitesse constante : attends une ouverture puis fonce vers l'orbe suivant !",
        clue: 'Observe la trajectoire des ombres avant de passer.'
      },
      {
        id: 'h4-terminal', x: 660, y: 290, label: 'Porte de l’Arène',
        speaker: 'DÉFI • LABYRINTHE DES OMBRES',
        text: "Entre dans l'arène scénique pour récupérer les 4 actes !",
        clue: 'Mini-jeu : Labyrinthe des Ombres (Infiltration)',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'shadow_maze',
      title: 'Labyrinthe des Ombres — Wembley',
      instructions: 'Déplace-toi (ZQSD / Flèches ou maintiens le curseur/doigt) pour collecter les 4 orbes dorés sans toucher les ombres rouges !'
    }
  },
  {
    id: 4,
    city: 'New York',
    era: 'Ère Dynamite • Butter',
    title: 'Wagon 5 — La Régie Haute Tension',
    palette: ['#0c1222', '#1d4ed8', '#fbbf24'],
    weather: 'city',
    mission:
      "La régie LED de New York clignote ! Verrouille les 4 jauges de puissance au bon moment quand l'aiguille passe dans la zone dorée.",
    hint: "Astuce : Appuie sur ESPACE ou clique sur VERROUILLER pile quand le curseur blanc traverse la zone dorée ! Chaque jauge devient un peu plus rapide.",
    artifact: { id: 'fuse', icon: '⚡', name: 'Fusible Néon' },
    hotspots: [
      {
        id: 'h5-tech', x: 190, y: 295, label: 'Chef Électricien',
        speaker: 'MARCUS (ÉLECTRICIEN)',
        text: "« Les 4 circuits oscillent à pleine vitesse ! Il faut des réflexes d'acier pour verrouiller chaque jauge dans la zone dorée. »",
        clue: '4 circuits à verrouiller avec précision.'
      },
      {
        id: 'h5-screen', x: 430, y: 280, label: 'Écran LED',
        speaker: 'MONITEUR DE SCÈNE',
        text: "Une fois les 4 jauges synchronisées à 100%, le mur LED Dynamite s'allumera instantanément.",
        clue: 'Zone dorée = verrouillage parfait.'
      },
      {
        id: 'h5-terminal', x: 660, y: 295, label: 'Armoire Néon',
        speaker: 'DÉFI • SURCHARGE NÉON',
        text: "Prépare ton timing et verrouille les 4 circuits !",
        clue: 'Mini-jeu : Surcharge Néon (Timing de précision)',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'timing_lock',
      title: 'Surcharge Néon — New York',
      instructions: 'Appuie sur ESPACE ou clique sur « ⚡ VERROUILLER » au moment exact où le curseur traverse la zone dorée (4 circuits) !'
    }
  },
  {
    id: 5,
    city: 'Los Angeles',
    era: 'Ère Proof • Whalien 52',
    title: 'Wagon 6 — Le Centre Army Bomb',
    palette: ['#130829', '#6d28d9', '#c084fc'],
    weather: 'stars',
    mission:
      "Pilote la baleine cosmique 52 Hz à travers 6 anneaux de fréquence en esquivant les interférences pour synchroniser les 70 000 Army Bombs !",
    hint: "Astuce : Maintiens ESPACE ou le clic/doigt pour monter, relâche pour descendre en douceur, et passe à travers 6 anneaux violets !",
    artifact: { id: 'heart52', icon: '💜', name: 'Cœur 52 Hz' },
    hotspots: [
      {
        id: 'h6-crate', x: 190, y: 300, label: 'Caisse Army Bombs',
        speaker: 'TECHNICIENNE RÉSEAU',
        text: "« Le signal Bluetooth 52 Hz doit traverser les interférences du stade ! Guide l'onde-baleine à travers 6 anneaux lumineux. »",
        clue: 'Objectif : traverser 6 anneaux de fréquence.'
      },
      {
        id: 'h6-antenna', x: 430, y: 280, label: 'Antenne 52 Hz',
        speaker: 'SIGNAL WHALIEN 52',
        text: "Maintiens la pression par petits à-coups pour garder un vol fluide au centre des anneaux.",
        clue: 'Maintenir = monter • Relâcher = descendre.'
      },
      {
        id: 'h6-terminal', x: 655, y: 295, label: 'Simulateur 52 Hz',
        speaker: 'DÉFI • VOL DE LA BALEINE',
        text: "Prends les commandes de l'onde-baleine 52 Hz !",
        clue: 'Mini-jeu : Vol de la Baleine 52 Hz (Arcade)',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'whale_glide',
      title: 'Vol de la Baleine 52 Hz — Los Angeles',
      instructions: 'Maintiens ESPACE ou le clic/doigt pour monter, relâche pour plonger. Traverse 6 anneaux lumineux sans heurter les piliers rouges !'
    }
  },
  {
    id: 6,
    city: 'Mikrokosmos',
    era: 'Grand Final • 00:00',
    title: 'Wagon 7 — La Locomotive du Stade',
    palette: ['#09041a', '#7e22ce', '#f472b6'],
    weather: 'stars',
    mission:
      "Le train arrive au Stade Mikrokosmos ! Lance tes 6 artefacts dans le ciel nocturne pour déclencher le grand feu d'artifice 00:00 !",
    hint: "Astuce : Clique/tape n'importe où dans le ciel (ou appuie sur ESPACE) pour tirer les 6 feux d'artifice d'artefacts au-dessus du stade !",
    artifact: null,
    hotspots: [
      {
        id: 'h7-window', x: 245, y: 285, label: 'Pare-brise du Stade',
        speaker: 'STADE MIKROKOSMOS',
        text: "Les gradins sont pleins à craquer. Tout le monde retient son souffle avant minuit pile !",
        clue: '70 000 fans attendent le signal final.'
      },
      {
        id: 'h7-terminal', x: 585, y: 295, label: 'Pupitre 00:00',
        speaker: 'DÉFI FINAL • FEUX D’ARTIFICE',
        text: "Ouvre le pupitre final et illumine le ciel du Stade Mikrokosmos !",
        clue: 'Mini-jeu Final : Feux d’Artifice 00:00',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'finale_fireworks',
      title: 'Grand Final — Feux d’Artifice Mikrokosmos',
      instructions: 'Clique / tape dans le ciel (ou appuie sur ESPACE) pour lancer tes 6 artefacts en feux d’artifice et illuminer les 70 000 Army Bombs !'
    }
  }
];

// Cleanup registry for active mini-game loops and event listeners
window._puzzleCleanups = [];
window.cleanupActivePuzzle = function () {
  while (window._puzzleCleanups.length) {
    const fn = window._puzzleCleanups.pop();
    try { fn(); } catch (_) {}
  }
};

function regCleanup(fn) {
  window._puzzleCleanups.push(fn);
}

// Mounts the playable arcade mini-game inside #puzzle-body
window.mountPuzzle = function (wagon, container, feedbackEl, state, callbacks) {
  window.cleanupActivePuzzle();
  feedbackEl.textContent = '';
  feedbackEl.className = 'puzzle-feedback';
  const p = wagon.puzzle;

  const setFeedback = (msg, ok) => {
    feedbackEl.textContent = msg;
    feedbackEl.className = 'puzzle-feedback ' + (ok ? 'feedback-ok' : 'feedback-err');
  };

  // =========================================================================
  // 1. SÉOUL — CATCH SMERALDO PETALS (Action Catch & Dodge)
  // =========================================================================
  if (p.type === 'catch_petals') {
    const TARGET = 10;
    let caught = 0;
    let lives = 3;
    let solved = false;
    let basketX = 290;
    const basketW = 86;
    const keys = { left: false, right: false };
    const items = [];
    let spawnTick = 0;

    container.innerHTML = `
      <div class="mini-hud">
        <span>Pétales : <strong id="m1-count" class="mono" style="color:#f472b6;">0 / ${TARGET}</strong></span>
        <span>Bouclier : <strong id="m1-lives" class="mono" style="color:#38bdf8;">♥♥♥</strong></span>
      </div>
      <canvas id="mini-c" class="mini-canvas" width="580" height="320"></canvas>
    `;

    const canvas = container.querySelector('#mini-c');
    const ctx = canvas.getContext('2d');
    const countEl = container.querySelector('#m1-count');
    const livesEl = container.querySelector('#m1-lives');

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'q' || e.key === 'Q') keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'q' || e.key === 'Q') keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    regCleanup(() => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    });

    const movePointer = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      const rel = ((clientX - rect.left) / rect.width) * canvas.width;
      basketX = Math.max(basketW / 2, Math.min(canvas.width - basketW / 2, rel));
    };
    canvas.addEventListener('pointermove', (e) => movePointer(e.clientX));
    canvas.addEventListener('pointerdown', (e) => movePointer(e.clientX));

    let raf = 0;
    const loop = () => {
      if (keys.left) basketX = Math.max(basketW / 2, basketX - 7);
      if (keys.right) basketX = Math.min(canvas.width - basketW / 2, basketX + 7);

      spawnTick++;
      if (spawnTick % 26 === 0 && !solved) {
        const isIce = Math.random() < 0.34;
        items.push({
          x: 30 + Math.random() * (canvas.width - 60),
          y: -15,
          vy: isIce ? 3.4 + Math.random() * 1.4 : 2.5 + Math.random() * 1.3,
          vx: (Math.random() - 0.5) * 1.2,
          ice: isIce,
          rot: Math.random() * 6
        });
      }

      // Background
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#0c0622');
      g.addColorStop(1, '#221048');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update items
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.x += it.vx;
        it.y += it.vy;
        it.rot += 0.05;

        // Draw item
        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.rotate(it.rot);
        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(it.ice ? '❄️' : '🌸', 0, 0);
        ctx.restore();

        // Collision with lantern basket
        if (!solved && it.y > canvas.height - 54 && it.y < canvas.height - 14 && Math.abs(it.x - basketX) < basketW * 0.56) {
          items.splice(i, 1);
          if (it.ice) {
            lives--;
            livesEl.textContent = '♥'.repeat(Math.max(0, lives)) || '✕';
            window.boraAudio.playError();
            if (lives <= 0) {
              lives = 3;
              caught = Math.max(0, caught - 3);
              countEl.textContent = `${caught} / ${TARGET}`;
              livesEl.textContent = '♥♥♥';
              setFeedback('Lanterne givrée ! Tu perds 3 pétales, continue !', false);
              callbacks.onWrong();
            }
          } else {
            caught++;
            countEl.textContent = `${caught} / ${TARGET}`;
            window.boraAudio.playClue();
            callbacks.onScore(50);
            if (caught >= TARGET) {
              solved = true;
              setFeedback('✦ Superbe ! Tous les pétales Smeraldo sont réunis !', true);
              callbacks.onSolve();
            }
          }
          continue;
        }
        if (it.y > canvas.height + 24) items.splice(i, 1);
      }

      // Draw purple lantern basket
      ctx.save();
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.roundRect(basketX - basketW / 2, canvas.height - 38, basketW, 20, 10);
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(basketX, canvas.height - 38, 10, Math.PI, 0);
      ctx.fill();
      ctx.restore();

      if (!solved) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    regCleanup(() => cancelAnimationFrame(raf));
    return;
  }

  // =========================================================================
  // 2. TOKYO — LASER BOUNCE (Aim & Bounce Spotlight)
  // =========================================================================
  if (p.type === 'laser_bounce') {
    let angle = -Math.PI * 0.35; // aim upward
    let solved = false;
    let t = 0;
    const keys = { left: false, right: false };
    const emitter = { x: 290, y: 300 };
    const crystals = [
      { x: 115, y: 95, charge: 0 },
      { x: 290, y: 75, charge: 0 },
      { x: 475, y: 110, charge: 0 }
    ];

    container.innerHTML = `
      <div class="mini-hud">
        <span>Cristaux Wings chargés : <strong id="m2-count" class="mono" style="color:#fbbf24;">0 / 3</strong></span>
        <span>Oriente le faisceau avec la souris ou ← →</span>
      </div>
      <canvas id="mini-c" class="mini-canvas" width="580" height="320"></canvas>
    `;
    const canvas = container.querySelector('#mini-c');
    const ctx = canvas.getContext('2d');
    const countEl = container.querySelector('#m2-count');

    const aimFromPoint = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const px = ((clientX - rect.left) / rect.width) * canvas.width;
      const py = ((clientY - rect.top) / rect.height) * canvas.height;
      angle = Math.atan2(py - emitter.y, px - emitter.x);
      if (angle > -0.15) angle = -0.15;
      if (angle < -Math.PI + 0.15) angle = -Math.PI + 0.15;
    };
    canvas.addEventListener('pointermove', (e) => aimFromPoint(e.clientX, e.clientY));
    canvas.addEventListener('pointerdown', (e) => aimFromPoint(e.clientX, e.clientY));

    const onKD = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'q' || e.key === 'a') keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') keys.right = true;
    };
    const onKU = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'q' || e.key === 'a') keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
    };
    window.addEventListener('keydown', onKD);
    window.addEventListener('keyup', onKU);
    regCleanup(() => {
      window.removeEventListener('keydown', onKD);
      window.removeEventListener('keyup', onKU);
    });

    let raf = 0;
    const loop = () => {
      t += 0.03;
      if (keys.left) angle = Math.max(-Math.PI + 0.18, angle - 0.035);
      if (keys.right) angle = Math.min(-0.18, angle + 0.035);

      // Moving shadow blocker
      const barX = 290 + Math.sin(t * 1.3) * 165;
      const barY = 185;
      const barW = 120;
      const barH = 14;

      // Clear
      ctx.fillStyle = '#090418';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Reflective wall borders (left, top, right)
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(2, canvas.height);
      ctx.lineTo(2, 2);
      ctx.lineTo(canvas.width - 2, 2);
      ctx.lineTo(canvas.width - 2, canvas.height);
      ctx.stroke();

      // Raycast with up to 2 bounces
      let rx = emitter.x;
      let ry = emitter.y;
      let dx = Math.cos(angle);
      let dy = Math.sin(angle);
      const pts = [{ x: rx, y: ry }];
      let bounces = 0;
      const step = 4;

      for (let s = 0; s < 260; s++) {
        rx += dx * step;
        ry += dy * step;

        // Shadow bar hit?
        if (rx > barX - barW / 2 && rx < barX + barW / 2 && ry > barY - barH / 2 && ry < barY + barH / 2) {
          pts.push({ x: rx, y: ry });
          break;
        }
        // Wall bounces
        if (rx <= 4 || rx >= canvas.width - 4) {
          pts.push({ x: rx, y: ry });
          dx = -dx;
          bounces++;
          if (bounces > 2) break;
        }
        if (ry <= 4) {
          pts.push({ x: rx, y: ry });
          dy = -dy;
          bounces++;
          if (bounces > 2) break;
        }
        if (ry >= canvas.height) {
          pts.push({ x: rx, y: ry });
          break;
        }

        // Check crystal charge
        crystals.forEach((c) => {
          if (Math.hypot(rx - c.x, ry - c.y) < 24 && c.charge < 100) {
            c.charge = Math.min(100, c.charge + 2.2);
            if (c.charge >= 100) {
              window.boraAudio.playClue();
              callbacks.onScore(100);
            }
          }
        });
      }
      pts.push({ x: rx, y: ry });

      // Draw golden beam
      ctx.save();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3.5;
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.stroke();
      ctx.restore();

      // Draw moving shadow bar
      ctx.fillStyle = '#311042';
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(barX - barW / 2, barY - barH / 2, barW, barH, 6);
      ctx.fill();
      ctx.stroke();

      // Draw crystals
      let chargedCount = 0;
      crystals.forEach((c) => {
        if (c.charge >= 100) chargedCount++;
        ctx.save();
        ctx.beginPath();
        ctx.arc(c.x, c.y, 20, 0, Math.PI * 2);
        ctx.fillStyle = c.charge >= 100 ? 'rgba(52, 211, 153, 0.35)' : 'rgba(251, 191, 36, 0.14)';
        ctx.fill();
        ctx.strokeStyle = c.charge >= 100 ? '#34d399' : '#fbbf24';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Charge arc
        ctx.beginPath();
        ctx.arc(c.x, c.y, 25, -Math.PI / 2, -Math.PI / 2 + (c.charge / 100) * Math.PI * 2);
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#fff';
        ctx.font = '16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.charge >= 100 ? '✓' : '💎', c.x, c.y);
        ctx.restore();
      });

      // Draw emitter
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(emitter.x, emitter.y, 14, 0, Math.PI * 2);
      ctx.fill();

      countEl.textContent = `${chargedCount} / 3`;
      if (chargedCount === 3 && !solved) {
        solved = true;
        setFeedback('✦ Les 3 Cristaux Wings brillent ! Le Prisme Doré est à toi !', true);
        callbacks.onSolve();
      }
      if (!solved) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    regCleanup(() => cancelAnimationFrame(raf));
    return;
  }

  // =========================================================================
  // 3. PARIS — 4-LANE RHYTHM GAME (Falling Notes!)
  // =========================================================================
  if (p.type === 'rhythm_lanes') {
    const TARGET = 12;
    const laneColors = ['#a855f7', '#ec4899', '#38bdf8', '#fbbf24'];
    const laneKeys = ['d', 'f', 'j', 'k'];
    const laneLabels = ['D', 'F', 'J', 'K'];
    let hits = 0;
    let combo = 0;
    let solved = false;
    let tick = 0;
    const notes = [];
    const hitEffects = [];
    const hitY = 255;

    container.innerHTML = `
      <div class="mini-hud">
        <span>Notes validées : <strong id="m3-hits" class="mono" style="color:#34d399;">0 / ${TARGET}</strong></span>
        <span>Combo : <strong id="m3-combo" class="mono" style="color:#fbbf24;">x0</strong></span>
      </div>
      <canvas id="mini-c" class="mini-canvas" width="580" height="300"></canvas>
      <div class="rhythm-keys">
        ${laneLabels
          .map(
            (l, i) => `
          <button class="rhythm-key-btn pad-${i}" data-lane="${i}">
            ${l} • Piste ${i + 1}
          </button>
        `
          )
          .join('')}
      </div>
    `;

    const canvas = container.querySelector('#mini-c');
    const ctx = canvas.getContext('2d');
    const hitsEl = container.querySelector('#m3-hits');
    const comboEl = container.querySelector('#m3-combo');
    const padBtns = container.querySelectorAll('.rhythm-key-btn');
    const laneW = canvas.width / 4;

    const triggerLane = (lane) => {
      if (solved) return;
      const btn = padBtns[lane];
      if (btn) {
        btn.classList.add('hit');
        setTimeout(() => btn.classList.remove('hit'), 110);
      }

      // Find closest note in that lane near hitY
      let bestIdx = -1;
      let bestDist = 999;
      notes.forEach((n, idx) => {
        if (n.lane === lane) {
          const d = Math.abs(n.y - hitY);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = idx;
          }
        }
      });

      if (bestIdx !== -1 && bestDist < 42) {
        notes.splice(bestIdx, 1);
        hits++;
        combo++;
        hitsEl.textContent = `${hits} / ${TARGET}`;
        comboEl.textContent = `x${combo}`;
        window.boraAudio.playSynthPad(lane);
        callbacks.onScore(bestDist < 18 ? 100 : 60);
        hitEffects.push({
          x: lane * laneW + laneW / 2,
          y: hitY,
          text: bestDist < 18 ? 'PARFAIT!' : 'BIEN!',
          color: laneColors[lane],
          life: 26
        });
        if (hits >= TARGET) {
          solved = true;
          setFeedback('✦ Mixage parfait ! La Bande Maîtresse de Paris est restaurée !', true);
          callbacks.onSolve();
        }
      } else {
        combo = 0;
        comboEl.textContent = 'x0';
        window.boraAudio.playError();
        hitEffects.push({
          x: lane * laneW + laneW / 2,
          y: hitY,
          text: 'RATÉ',
          color: '#fb7185',
          life: 20
        });
      }
    };

    padBtns.forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        triggerLane(Number(btn.dataset.lane));
      });
    });

    const onKD = (e) => {
      const idx = laneKeys.indexOf(e.key.toLowerCase());
      if (idx !== -1) {
        e.preventDefault();
        triggerLane(idx);
      }
    };
    window.addEventListener('keydown', onKD);
    regCleanup(() => window.removeEventListener('keydown', onKD));

    let raf = 0;
    const loop = () => {
      tick++;
      if (tick % 32 === 0 && !solved) {
        notes.push({
          lane: Math.floor(Math.random() * 4),
          y: -16,
          vy: 3.6
        });
      }

      ctx.fillStyle = '#070418';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Lanes
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.05)';
        ctx.fillRect(i * laneW, 0, laneW, canvas.height);
        ctx.strokeStyle = 'rgba(192,132,252,0.16)';
        ctx.beginPath();
        ctx.moveTo(i * laneW, 0);
        ctx.lineTo(i * laneW, canvas.height);
        ctx.stroke();

        // Target ring
        ctx.strokeStyle = laneColors[i];
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(i * laneW + laneW / 2, hitY, 20, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Hit line
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, hitY);
      ctx.lineTo(canvas.width, hitY);
      ctx.stroke();

      // Notes
      for (let i = notes.length - 1; i >= 0; i--) {
        const n = notes[i];
        n.y += n.vy;
        const cx = n.lane * laneW + laneW / 2;
        ctx.save();
        ctx.shadowColor = laneColors[n.lane];
        ctx.shadowBlur = 14;
        ctx.fillStyle = laneColors[n.lane];
        ctx.beginPath();
        ctx.arc(cx, n.y, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(laneLabels[n.lane], cx, n.y);
        ctx.restore();

        if (n.y > canvas.height + 20) {
          notes.splice(i, 1);
          combo = 0;
          comboEl.textContent = 'x0';
        }
      }

      // Hit popups
      for (let i = hitEffects.length - 1; i >= 0; i--) {
        const ef = hitEffects[i];
        ef.y -= 1.2;
        ef.life--;
        ctx.fillStyle = ef.color;
        ctx.font = 'bold 14px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(ef.text, ef.x, ef.y - 22);
        if (ef.life <= 0) hitEffects.splice(i, 1);
      }

      if (!solved) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    regCleanup(() => cancelAnimationFrame(raf));
    return;
  }

  // =========================================================================
  // 4. LONDRES — SHADOW MAZE (Top-Down Stealth Arcade)
  // =========================================================================
  if (p.type === 'shadow_maze') {
    let solved = false;
    const player = { x: 46, y: 160, r: 12, speed: 3.8 };
    let pointerTarget = null;
    const keys = {};
    const orbs = [
      { x: 170, y: 60, name: 'Persona', got: false },
      { x: 350, y: 260, name: 'Shadow', got: false },
      { x: 490, y: 65, name: 'Ego', got: false },
      { x: 525, y: 255, name: 'Encore', got: false }
    ];
    const walls = [
      { x: 115, y: 0, w: 18, h: 195 },
      { x: 255, y: 120, w: 18, h: 200 },
      { x: 405, y: 0, w: 18, h: 205 }
    ];
    const shadows = [
      { x: 195, y: 160, vx: 0, vy: 2.3, r: 22 },
      { x: 335, y: 110, vx: 0, vy: -2.6, r: 22 },
      { x: 470, y: 160, vx: 0, vy: 2.8, r: 22 }
    ];

    container.innerHTML = `
      <div class="mini-hud">
        <span>Actes récupérés : <strong id="m4-count" class="mono" style="color:#fbbf24;">0 / 4</strong></span>
        <span>ZQSD / Flèches ou maintiens clic/doigt pour te déplacer</span>
      </div>
      <canvas id="mini-c" class="mini-canvas" width="580" height="320"></canvas>
    `;
    const canvas = container.querySelector('#mini-c');
    const ctx = canvas.getContext('2d');
    const countEl = container.querySelector('#m4-count');

    const onKD = (e) => { keys[e.key.toLowerCase()] = true; };
    const onKU = (e) => { keys[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', onKD);
    window.addEventListener('keyup', onKU);
    regCleanup(() => {
      window.removeEventListener('keydown', onKD);
      window.removeEventListener('keyup', onKU);
    });

    const setPtr = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerTarget = {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height
      };
    };
    canvas.addEventListener('pointerdown', setPtr);
    canvas.addEventListener('pointermove', (e) => { if (e.buttons > 0 || e.pointerType === 'touch') setPtr(e); });
    canvas.addEventListener('pointerup', () => { pointerTarget = null; });

    const hitsWall = (nx, ny) =>
      walls.some((w) => nx + player.r > w.x && nx - player.r < w.x + w.w && ny + player.r > w.y && ny - player.r < w.y + w.h);

    let raf = 0;
    const loop = () => {
      let vx = 0;
      let vy = 0;
      if (keys['arrowleft'] || keys['q'] || keys['a']) vx -= 1;
      if (keys['arrowright'] || keys['d']) vx += 1;
      if (keys['arrowup'] || keys['z'] || keys['w']) vy -= 1;
      if (keys['arrowdown'] || keys['s']) vy += 1;

      if (vx === 0 && vy === 0 && pointerTarget) {
        const dx = pointerTarget.x - player.x;
        const dy = pointerTarget.y - player.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 6) {
          vx = dx / dist;
          vy = dy / dist;
        }
      } else if (vx !== 0 && vy !== 0) {
        vx *= 0.707;
        vy *= 0.707;
      }

      const nx = Math.max(16, Math.min(canvas.width - 16, player.x + vx * player.speed));
      if (!hitsWall(nx, player.y)) player.x = nx;
      const ny = Math.max(16, Math.min(canvas.height - 16, player.y + vy * player.speed));
      if (!hitsWall(player.x, ny)) player.y = ny;

      ctx.fillStyle = '#080418';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Walls
      ctx.fillStyle = '#2d1657';
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 1.5;
      walls.forEach((w) => {
        ctx.fillRect(w.x, w.y, w.w, w.h);
        ctx.strokeRect(w.x, w.y, w.w, w.h);
      });

      // Patrolling shadows
      shadows.forEach((s) => {
        s.y += s.vy;
        if (s.y < 32 || s.y > canvas.height - 32) s.vy = -s.vy;

        const radG = ctx.createRadialGradient(s.x, s.y, 4, s.x, s.y, s.r);
        radG.addColorStop(0, 'rgba(251, 113, 133, 0.85)');
        radG.addColorStop(1, 'rgba(251, 113, 133, 0.08)');
        ctx.fillStyle = radG;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (!solved && Math.hypot(player.x - s.x, player.y - s.y) < player.r + s.r - 4) {
          player.x = 46;
          player.y = 160;
          pointerTarget = null;
          window.boraAudio.playError();
          setFeedback('Repéré par une ombre ! Retour à l’entrée (+5 min).', false);
          callbacks.onWrong();
        }
      });

      // Orbs
      let gotCount = 0;
      orbs.forEach((o) => {
        if (!o.got && Math.hypot(player.x - o.x, player.y - o.y) < 22) {
          o.got = true;
          window.boraAudio.playClue();
          callbacks.onScore(90);
        }
        if (o.got) {
          gotCount++;
          return;
        }
        ctx.save();
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(o.x, o.y, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef3c7';
        ctx.font = 'bold 11px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(o.name, o.x, o.y - 16);
        ctx.restore();
      });

      // Player sprite
      ctx.save();
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#e9d5ff';
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      countEl.textContent = `${gotCount} / 4`;
      if (gotCount === 4 && !solved) {
        solved = true;
        setFeedback('✦ Les 4 actes de Wembley sont réunis ! Setlist scellée !', true);
        callbacks.onSolve();
      }
      if (!solved) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    regCleanup(() => cancelAnimationFrame(raf));
    return;
  }

  // =========================================================================
  // 5. NEW YORK — TIMING LOCK (4 Precision Skill Gauges)
  // =========================================================================
  if (p.type === 'timing_lock') {
    const gauges = [
      { label: 'CIRCUIT A', pos: 0.1, dir: 1, speed: 0.015, zoneStart: 0.36, zoneW: 0.28, locked: false },
      { label: 'CIRCUIT B', pos: 0.8, dir: -1, speed: 0.019, zoneStart: 0.42, zoneW: 0.24, locked: false },
      { label: 'CIRCUIT C', pos: 0.2, dir: 1, speed: 0.023, zoneStart: 0.32, zoneW: 0.2, locked: false },
      { label: 'CIRCUIT D', pos: 0.6, dir: -1, speed: 0.027, zoneStart: 0.44, zoneW: 0.18, locked: false }
    ];
    let currentIdx = 0;
    let solved = false;

    container.innerHTML = `
      <div class="mini-hud">
        <span>Circuits verrouillés : <strong id="m5-count" class="mono" style="color:#34d399;">0 / 4</strong></span>
        <span>Appuie sur ESPACE ou le bouton ci-dessous</span>
      </div>
      <canvas id="mini-c" class="mini-canvas" width="580" height="250"></canvas>
      <div class="mini-controls-row">
        <button id="btn-lock-gauge" class="btn btn-primary btn-lg">⚡ VERROUILLER [ESPACE]</button>
      </div>
    `;

    const canvas = container.querySelector('#mini-c');
    const ctx = canvas.getContext('2d');
    const countEl = container.querySelector('#m5-count');
    const lockBtn = container.querySelector('#btn-lock-gauge');

    const tryLock = () => {
      if (solved || currentIdx >= gauges.length) return;
      const g = gauges[currentIdx];
      if (g.pos >= g.zoneStart && g.pos <= g.zoneStart + g.zoneW) {
        g.locked = true;
        currentIdx++;
        countEl.textContent = `${currentIdx} / 4`;
        window.boraAudio.playClue();
        callbacks.onScore(100);
        if (currentIdx === gauges.length) {
          solved = true;
          setFeedback('✦ 100% de puissance stable ! Les écrans LED de New York brillent !', true);
          callbacks.onSolve();
        }
      } else {
        window.boraAudio.playError();
        setFeedback('Trop tôt ou trop tard ! Vise la bande dorée !', false);
        callbacks.onWrong();
      }
    };

    lockBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); tryLock(); });
    const onKD = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        tryLock();
      }
    };
    window.addEventListener('keydown', onKD);
    regCleanup(() => window.removeEventListener('keydown', onKD));

    let raf = 0;
    const loop = () => {
      ctx.fillStyle = '#070418';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      gauges.forEach((g, i) => {
        const y = 30 + i * 54;
        const x0 = 115;
        const barW = 430;

        if (i === currentIdx && !g.locked) {
          g.pos += g.dir * g.speed;
          if (g.pos >= 1) { g.pos = 1; g.dir = -1; }
          if (g.pos <= 0) { g.pos = 0; g.dir = 1; }
        }

        // Label
        ctx.fillStyle = g.locked ? '#34d399' : i === currentIdx ? '#f8fafc' : '#64748b';
        ctx.font = 'bold 12px JetBrains Mono, monospace';
        ctx.fillText(g.label, 18, y + 20);

        // Track
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.beginPath();
        ctx.roundRect(x0, y, barW, 28, 8);
        ctx.fill();

        // Sweet spot
        ctx.fillStyle = g.locked ? 'rgba(52,211,153,0.45)' : 'rgba(251,191,36,0.45)';
        ctx.fillRect(x0 + g.zoneStart * barW, y, g.zoneW * barW, 28);

        // Needle
        const nx = x0 + g.pos * barW;
        ctx.fillStyle = g.locked ? '#34d399' : '#ffffff';
        ctx.fillRect(nx - 4, y - 4, 8, 36);
      });

      if (!solved) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    regCleanup(() => cancelAnimationFrame(raf));
    return;
  }

  // =========================================================================
  // 6. LOS ANGELES — WHALE 52 HZ GLIDER (Wave/Flappy Arcade)
  // =========================================================================
  if (p.type === 'whale_glide') {
    const TARGET = 6;
    let passed = 0;
    let solved = false;
    let holding = false;
    const whale = { x: 110, y: 155, vy: 0 };
    const obstacles = [];
    let tick = 0;

    container.innerHTML = `
      <div class="mini-hud">
        <span>Anneaux 52 Hz : <strong id="m6-count" class="mono" style="color:#c084fc;">0 / ${TARGET}</strong></span>
        <span>Maintiens ESPACE ou clic/doigt pour monter</span>
      </div>
      <canvas id="mini-c" class="mini-canvas" width="580" height="300"></canvas>
    `;

    const canvas = container.querySelector('#mini-c');
    const ctx = canvas.getContext('2d');
    const countEl = container.querySelector('#m6-count');

    const startHold = () => { holding = true; };
    const endHold = () => { holding = false; };
    canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); startHold(); });
    window.addEventListener('pointerup', endHold);
    const onKD = (e) => { if (e.code === 'Space') { e.preventDefault(); startHold(); } };
    const onKU = (e) => { if (e.code === 'Space') endHold(); };
    window.addEventListener('keydown', onKD);
    window.addEventListener('keyup', onKU);
    regCleanup(() => {
      window.removeEventListener('pointerup', endHold);
      window.removeEventListener('keydown', onKD);
      window.removeEventListener('keyup', onKU);
    });

    const resetRun = () => {
      whale.y = 150;
      whale.vy = 0;
      obstacles.length = 0;
      passed = 0;
      countEl.textContent = `0 / ${TARGET}`;
      window.boraAudio.playError();
      setFeedback('Interférence touchée ! On relance l’onde 52 Hz !', false);
      callbacks.onWrong();
    };

    let raf = 0;
    const loop = () => {
      tick++;
      whale.vy += holding ? -0.34 : 0.28;
      whale.vy = Math.max(-4.5, Math.min(4.5, whale.vy));
      whale.y += whale.vy;
      if (whale.y < 20) { whale.y = 20; whale.vy = 0; }
      if (whale.y > canvas.height - 20) { whale.y = canvas.height - 20; whale.vy = 0; }

      if (tick % 85 === 0 && !solved) {
        const gapY = 75 + Math.random() * 150;
        obstacles.push({ x: canvas.width + 30, gapY, gapH: 105, scored: false });
      }

      const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bg.addColorStop(0, '#07041a');
      bg.addColorStop(1, '#1b0c3b');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.x -= 3.1;

        // Top & bottom interference pillars
        const topH = o.gapY - o.gapH / 2;
        const botY = o.gapY + o.gapH / 2;
        ctx.fillStyle = 'rgba(251, 113, 133, 0.35)';
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 2;
        ctx.fillRect(o.x - 14, 0, 28, topH);
        ctx.strokeRect(o.x - 14, 0, 28, topH);
        ctx.fillRect(o.x - 14, botY, 28, canvas.height - botY);
        ctx.strokeRect(o.x - 14, botY, 28, canvas.height - botY);

        // Glowing 52 Hz Ring in the gap
        ctx.strokeStyle = o.scored ? '#34d399' : '#c084fc';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(o.x, o.gapY, 10, o.gapH * 0.38, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Collision check
        if (Math.abs(whale.x - o.x) < 22) {
          if (whale.y - 12 < topH || whale.y + 12 > botY) {
            resetRun();
            break;
          } else if (!o.scored) {
            o.scored = true;
            passed++;
            countEl.textContent = `${passed} / ${TARGET}`;
            window.boraAudio.playClue();
            callbacks.onScore(80);
            if (passed >= TARGET) {
              solved = true;
              setFeedback('✦ Fréquence 52 Hz verrouillée ! Les 70 000 Army Bombs brillent !', true);
              callbacks.onSolve();
            }
          }
        }
        if (o.x < -40) obstacles.splice(i, 1);
      }

      // Draw Cosmic Whale
      ctx.save();
      ctx.translate(whale.x, whale.y);
      ctx.rotate(whale.vy * 0.06);
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 16;
      ctx.font = '28px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🐋', 0, 0);
      ctx.restore();

      if (!solved) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    regCleanup(() => cancelAnimationFrame(raf));
    return;
  }

  // =========================================================================
  // 7. MIKROKOSMOS — INTERACTIVE FIREWORKS FINALE
  // =========================================================================
  if (p.type === 'finale_fireworks') {
    const artifacts = window.WAGONS.filter((w) => w.artifact).map((w) => w.artifact);
    let launched = 0;
    let solved = false;
    const bursts = [];

    container.innerHTML = `
      <div class="mini-hud">
        <span>Artefacts lancés : <strong id="m7-count" class="mono" style="color:#fbbf24;">0 / ${artifacts.length}</strong></span>
        <span>Clique dans le ciel ou appuie sur ESPACE !</span>
      </div>
      <canvas id="mini-c" class="mini-canvas" width="580" height="300"></canvas>
    `;
    const canvas = container.querySelector('#mini-c');
    const ctx = canvas.getContext('2d');
    const countEl = container.querySelector('#m7-count');

    const launchAt = (x, y) => {
      if (solved || launched >= artifacts.length) return;
      const art = artifacts[launched];
      launched++;
      countEl.textContent = `${launched} / ${artifacts.length}`;
      window.boraAudio.playSynthPad(launched % 4);
      callbacks.onScore(150);

      const colors = ['#c084fc', '#f472b6', '#fbbf24', '#38bdf8'];
      const color = colors[launched % colors.length];
      const parts = Array.from({ length: 34 }, (_, i) => {
        const a = (i / 34) * Math.PI * 2;
        const spd = 1.8 + Math.random() * 2.8;
        return { x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 55, color };
      });
      bursts.push({ parts, label: `${art.icon} ${art.name}`, x, y, life: 55 });

      if (launched >= artifacts.length) {
        solved = true;
        setFeedback('✦ 00:00 ! Tout le Stade Mikrokosmos s’illumine en violet !', true);
        setTimeout(() => callbacks.onSolve(), 1100);
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      launchAt(
        ((e.clientX - rect.left) / rect.width) * canvas.width,
        ((e.clientY - rect.top) / rect.height) * canvas.height * 0.72
      );
    });
    const onKD = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        launchAt(90 + Math.random() * 400, 60 + Math.random() * 120);
      }
    };
    window.addEventListener('keydown', onKD);
    regCleanup(() => window.removeEventListener('keydown', onKD));

    let raf = 0;
    const loop = () => {
      ctx.fillStyle = 'rgba(7, 4, 24, 0.28)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Stadium crowd lightsticks glowing brighter as you launch
      const litRatio = launched / artifacts.length;
      for (let i = 0; i < 42; i++) {
        const cx = 18 + (i * 13.5);
        const cy = 268 + Math.sin(i * 1.7) * 14;
        ctx.fillStyle = i / 42 < litRatio ? '#c084fc' : 'rgba(255,255,255,0.12)';
        ctx.beginPath();
        ctx.arc(cx, cy, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life--;
        b.parts.forEach((pt) => {
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.vy += 0.04;
          ctx.fillStyle = pt.color;
          ctx.globalAlpha = Math.max(0, b.life / 55);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.6, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = Math.max(0, b.life / 55);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 13px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(b.label, b.x, b.y);
        ctx.globalAlpha = 1;
        if (b.life <= 0) bursts.splice(i, 1);
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    regCleanup(() => cancelAnimationFrame(raf));
  }
};
