// BORA-EXPRESS 00:00 — Data for the 7 Wagons, Interactive Hotspots & Unique Puzzles

window.WAGONS = [
  {
    id: 0,
    city: 'Séoul',
    era: 'Ère HYYH • Spring Day',
    title: 'Wagon 1 — Le Dortoir des Souvenirs',
    palette: ['#1e1145', '#4c1d95', '#f472b6'],
    weather: 'snow',
    mission:
      "La mallette contenant la fleur Smeraldo et le billet de départ est verrouillée par un cadenas à 4 chiffres. Explore le wagon pour retrouver la date fondatrice.",
    hint: "Radio Tour Manager : « Assemble les 4 chiffres trouvés sur le calendrier, le billet de train, le polaroïd et le carnet : 0 - 6 - 1 - 3. »",
    artifact: { id: 'smeraldo', icon: '🌸', name: 'Fleur Smeraldo' },
    hotspots: [
      {
        id: 'h1-calendar',
        x: 150, y: 120, r: 34,
        label: 'Calendrier mural',
        speaker: 'CALENDRIER D’ARCHIVES',
        text: "Le mois de JUIN (06) est entouré à l’encre violette avec la mention : « Le jour où le train a quitté la gare pour la première fois. »",
        clue: 'Chiffres 1 & 2 : le mois de juin → 06'
      },
      {
        id: 'h1-polaroid',
        x: 340, y: 210, r: 34,
        label: 'Polaroïd sur la table',
        speaker: 'PHOTO POLAROÏD',
        text: "Sept silhouettes face à l’océan au lever du jour. Au dos, une note griffonnée : « Un seul cœur pour sept voyageurs (chiffre 1). »",
        clue: 'Chiffre 3 : « Un seul cœur » → 1'
      },
      {
        id: 'h1-ticket',
        x: 540, y: 145, r: 34,
        label: 'Billet de train ancien',
        speaker: 'BILLET BORA-EXPRESS',
        text: "Billet composté voie n°3 : « Départ le 13 du mois, minuit pile. Ne manquez pas le printemps. »",
        clue: 'Chiffres 3 & 4 : le jour du départ → 13'
      },
      {
        id: 'h1-case',
        x: 685, y: 275, r: 38,
        label: 'Mallette verrouillée',
        speaker: 'MALLETTE SMERALDO',
        text: "Un cadenas doré à 4 rouleaux bloque l’ouverture. Clique sur « Ouvrir le terminal d’énigme » pour entrer le code.",
        clue: 'Terminal : Cadenas à 4 chiffres sur la mallette',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'padlock',
      title: 'Cadenas de la Mallette Smeraldo',
      instructions: 'Règle les 4 rouleaux sur la date secrète (MMJJ) révélée par les indices du wagon.',
      code: [0, 6, 1, 3]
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
      "Les 4 miroirs-prismes de la cabine costumes sont désalignés. Aligne le faisceau doré pour révéler la broderie d’ouverture du concert de Tokyo.",
    hint: "Radio Tour Manager : « Oriente les 4 miroirs sur les angles notés dans le carnet du styliste : 45°, 135°, 45° et 90°. »",
    artifact: { id: 'prism', icon: '🪞', name: 'Prisme Doré' },
    hotspots: [
      {
        id: 'h2-sketch',
        x: 170, y: 260, r: 34,
        label: 'Carnet de croquis',
        speaker: 'CARNET DU STYLISTE',
        text: "Croquis d’une veste brodée d’ailes dorées. En marge : « Miroir 1 = 45° • Miroir 2 = 135° pour traverser la salle. »",
        clue: 'Miroirs 1 & 2 : 45° et 135°'
      },
      {
        id: 'h2-costume',
        x: 410, y: 175, r: 38,
        label: 'Portant de costumes',
        speaker: 'COSTUME DE SCÈNE',
        text: "Le tissu noir scintille dès qu’un rayon doré le frôle. Une étiquette indique : « Miroir 3 = 45° • Miroir 4 = 90° vers le buste. »",
        clue: 'Miroirs 3 & 4 : 45° et 90°'
      },
      {
        id: 'h2-lamp',
        x: 640, y: 130, r: 34,
        label: 'Projecteur principal',
        speaker: 'CONSOLE OPTIQUE',
        text: "Le faisceau est prêt, mais les 4 miroirs doivent être calibrés au degré près. Ouvre le terminal pour les orienter.",
        clue: 'Terminal : Orientation des 4 miroirs optiques',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'mirrors',
      title: 'Alignement des 4 Prismes Dorés',
      instructions: 'Clique sur chaque miroir pour le faire pivoter de 45° jusqu’à aligner parfaitement le faisceau doré.',
      targets: [45, 135, 45, 90]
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
      "Des interférences nocturnes ont brouillé la bande-son des répétitions avant le Stade de France. Reproduis la séquence harmonique sur le synthétiseur.",
    hint: "Radio Tour Manager : « Appuie sur “Écouter la séquence” puis reproduis les 5 touches lumineuses dans le même ordre : Violet, Bleu, Rose, Or, Bleu. »",
    artifact: { id: 'tape', icon: '🎵', name: 'Bande Maîtresse' },
    hotspots: [
      {
        id: 'h3-vinyl',
        x: 165, y: 200, r: 34,
        label: 'Platine vinyle',
        speaker: 'INGÉNIEUR SON (NOTE)',
        text: "« La bande maîtresse se déverrouille uniquement si on joue l’arpège de 5 notes sur le synthé néon. »",
        clue: 'L’arpège de sécurité comporte 5 notes'
      },
      {
        id: 'h3-sheet',
        x: 415, y: 135, r: 34,
        label: 'Partition annotée',
        speaker: 'PARTITION DE PARIS',
        text: "Des couleurs sont surlignées sur la portée : Sol (Violet) → Ré (Bleu) → Si (Rose) → Sol aigu (Or) → Ré (Bleu).",
        clue: 'Couleurs : Violet → Bleu → Rose → Or → Bleu'
      },
      {
        id: 'h3-console',
        x: 635, y: 245, r: 38,
        label: 'Synthétiseur néon',
        speaker: 'CONSOLE DE MIXAGE',
        text: "Les 4 pads lumineux attendent ta séquence. Ouvre le terminal pour réaccorder le studio !",
        clue: 'Terminal : Synthétiseur harmonique à 4 pads',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'synth',
      title: 'Recalibrage du Synthétiseur de Paris',
      instructions: 'Écoute l’arpège lumineux puis reproduis exactement les 5 notes dans l’ordre.',
      sequence: [0, 2, 1, 3, 2]
    }
  },
  {
    id: 3,
    city: 'Londres',
    era: 'Ère Map of the Soul',
    title: 'Wagon 4 — La Bibliothèque Scénique',
    palette: ['#1e1b4b', '#581c87', '#e879f9'],
    weather: 'rain',
    mission:
      "Les feuillets de la setlist de Wembley se sont éparpillés ! Remets les 4 actes du spectacle dans l’ordre narratif exact.",
    hint: "Radio Tour Manager : « L’ordre narratif de Map of the Soul est : 1. Persona (Ouverture) → 2. Shadow (Tension) → 3. Ego (Révélation) → 4. Mikrokosmos (Encore). »",
    artifact: { id: 'setlist', icon: '📜', name: 'Setlist Scellée' },
    hotspots: [
      {
        id: 'h4-letter',
        x: 180, y: 160, r: 34,
        label: 'Lettre du metteur en scène',
        speaker: 'METTEUR EN SCÈNE',
        text: "« Le show s’ouvre toujours sur le masque que l’on montre au monde (Persona), avant de plonger dans l’ombre (Shadow). »",
        clue: 'Actes 1 & 2 : Persona puis Shadow'
      },
      {
        id: 'h4-model',
        x: 420, y: 240, r: 36,
        label: 'Maquette du stade',
        speaker: 'MAQUETTE DE WEMBLEY',
        text: "Un post-it indique : « Après l’ombre vient l’acceptation lumineuse (Ego), puis le grand final sous les étoiles (Mikrokosmos). »",
        clue: 'Actes 3 & 4 : Ego puis Mikrokosmos'
      },
      {
        id: 'h4-desk',
        x: 650, y: 170, r: 36,
        label: 'Pupitre de régie',
        speaker: 'PUPITRE SCÉNOGRAPHIQUE',
        text: "Les 4 cartes d’actes sont mélangées sur le pupitre. Ouvre le terminal pour réordonner la setlist.",
        clue: 'Terminal : Classement des 4 actes du concert',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'setlist',
      title: 'Ordre Narratif de la Setlist',
      instructions: 'Utilise les flèches ↑ et ↓ pour classer les 4 actes du spectacle de l’ouverture jusqu’au rappel final.',
      items: [
        { id: 'ego', label: 'Acte : EGO — Révélation & confiance' },
        { id: 'encore', label: 'Acte : MIKROKOSMOS — Rappel sous les étoiles' },
        { id: 'persona', label: 'Acte : PERSONA — Ouverture & projecteurs' },
        { id: 'shadow', label: 'Acte : SHADOW — Interlude sombre & tension' }
      ],
      correctOrder: ['persona', 'shadow', 'ego', 'encore']
    }
  },
  {
    id: 4,
    city: 'New York',
    era: 'Ère Dynamite • Butter',
    title: 'Wagon 5 — La Régie Lumières',
    palette: ['#0c1222', '#1d4ed8', '#fbbf24'],
    weather: 'city',
    mission:
      "Une surtension a coupé les écrans LED géants avant New York. Active la bonne combinaison de disjoncteurs pour atteindre exactement 100% de puissance.",
    hint: "Radio Tour Manager : « Par exemple, active les disjoncteurs B (+25%), C (+35%) et D (+40%) pour tomber pile sur 100% ! »",
    artifact: { id: 'fuse', icon: '⚡', name: 'Fusible Néon' },
    hotspots: [
      {
        id: 'h5-blueprint',
        x: 190, y: 155, r: 34,
        label: 'Schéma électrique',
        speaker: 'PLAN DE CÂBLAGE',
        text: "« Attention : au-dessus de 100%, le système disjoncte. En dessous, les écrans restent éteints. Il faut 100% pile ! »",
        clue: 'Objectif : somme exacte = 100%'
      },
      {
        id: 'h5-badge',
        x: 430, y: 265, r: 32,
        label: 'Badge technicien',
        speaker: 'CHEF ÉLECTRICIEN',
        text: "« Astuce de pro : 25 + 35 + 40 fait 100… ou bien 15 + 25 + 40 + 20 ! Choisis la combinaison la plus stable. »",
        clue: 'Combinaison possible : 25% + 35% + 40%'
      },
      {
        id: 'h5-panel',
        x: 645, y: 175, r: 38,
        label: 'Armoire à disjoncteurs',
        speaker: 'ARMOIRE HAUTE TENSION',
        text: "Les 5 disjoncteurs attendent d’être enclenchés. Ouvre le terminal pour rétablir l’énergie scénique.",
        clue: 'Terminal : Panneau des 5 disjoncteurs',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'breakers',
      title: 'Équilibrage de la Régie Lumières',
      instructions: 'Active ou désactive les disjoncteurs pour atteindre exactement 100% de puissance scénique.',
      breakers: [
        { label: 'A', power: 15 },
        { label: 'B', power: 25 },
        { label: 'C', power: 35 },
        { label: 'D', power: 40 },
        { label: 'E', power: 20 }
      ],
      target: 100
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
      "Les 70 000 Army Bombs du stade refusent de se synchroniser. Aligne l’onde violette sur la fréquence cible 52 Hz à l’aide de l’oscilloscope.",
    hint: "Radio Tour Manager : « Règle les 3 curseurs sur Fréquence = 52 Hz, Amplitude = 70% et Phase = 3. »",
    artifact: { id: 'heart52', icon: '💜', name: 'Cœur 52 Hz' },
    hotspots: [
      {
        id: 'h6-crate',
        x: 175, y: 245, r: 36,
        label: 'Caisse d’Army Bombs',
        speaker: 'CAISSE BLUETOOTH',
        text: "Les sphères lumineuses clignotent faiblement. Un autocollant précise : « Fréquence de résonance baleine : 52 Hz. »",
        clue: 'Fréquence cible : 52 Hz'
      },
      {
        id: 'h6-notebook',
        x: 425, y: 150, r: 34,
        label: 'Carnet de synchronisation',
        speaker: 'TECHNICIEN RÉSEAU',
        text: "« Pour couvrir tout le stade sans latence : Amplitude à 70% et Phase sur le cran 3. »",
        clue: 'Amplitude : 70% • Phase : 3'
      },
      {
        id: 'h6-osc',
        x: 650, y: 215, r: 38,
        label: 'Oscilloscope violet',
        speaker: 'OSCILLOSCOPE 52 HZ',
        text: "L’onde est encore désynchronisée. Ouvre le terminal pour superposer la courbe violette sur la courbe dorée.",
        clue: 'Terminal : Oscilloscope de synchronisation',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'oscilloscope',
      title: 'Synchronisation des 70 000 Army Bombs',
      instructions: 'Ajuste les curseurs pour superposer l’onde violette sur l’onde cible dorée.',
      target: { freq: 52, amp: 70, phase: 3 }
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
      "Le Bora-Express entre en gare du Stade Mikrokosmos ! Insère tes 6 artefacts de tournée dans le pupitre central et lance le compte à rebours 00:00.",
    hint: "Radio Tour Manager : « Clique sur chacun des 6 emplacements d’artefacts dans le terminal final, puis appuie sur Lancer 00:00 ! »",
    artifact: null,
    hotspots: [
      {
        id: 'h7-window',
        x: 220, y: 145, r: 38,
        label: 'Pare-brise panoramique',
        speaker: 'HORIZON DU STADE',
        text: "Au loin, les tribunes du Stade Mikrokosmos attendent dans la nuit. Un seul signal suffira à allumer 70 000 étoiles.",
        clue: 'Le stade attend le signal 00:00'
      },
      {
        id: 'h7-console',
        x: 520, y: 225, r: 44,
        label: 'Pupitre de la Locomotive',
        speaker: 'PUPITRE FINAL BORA-EXPRESS',
        text: "Six socles gravés brillent doucement. Ouvre le terminal final pour connecter tes 6 artefacts et lever le rideau !",
        clue: 'Terminal : Console de lancement du concert',
        opensPuzzle: true
      }
    ],
    puzzle: {
      type: 'finale',
      title: 'Console Finale — Lever de Rideau 00:00',
      instructions: 'Active les 6 artefacts récupérés durant la tournée pour synchroniser le stade et déclencher le final.'
    }
  }
];

// Renders a unique illustrated SVG interior for each wagon
window.renderWagonSVG = function (wagon, discoveredHotspots, isSolved) {
  const [c1, c2, c3] = wagon.palette;
  const hotspotMarkup = wagon.hotspots
    .map((h) => {
      const found = discoveredHotspots.includes(h.id);
      const isTerminalSolved = h.opensPuzzle && isSolved;
      const ringColor = isTerminalSolved ? '#34d399' : h.opensPuzzle ? '#fbbf24' : found ? '#34d399' : '#f472b6';
      const iconChar = isTerminalSolved ? '✓' : h.opensPuzzle ? '⚡' : found ? '✓' : '✦';
      return `
        <g class="scene-hotspot" data-hotspot="${h.id}" tabindex="0" role="button" aria-label="${h.label}">
          <circle cx="${h.x}" cy="${h.y}" r="${h.r + 6}" fill="${ringColor}" fill-opacity="0.14" class="hotspot-pulse" />
          <circle cx="${h.x}" cy="${h.y}" r="${h.r}" fill="rgba(12, 7, 30, 0.82)" stroke="${ringColor}" stroke-width="2.5" />
          <text x="${h.x}" y="${h.y + 6}" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="700">${iconChar}</text>
          <rect x="${h.x - 68}" y="${h.y + h.r + 8}" width="136" height="22" rx="11" fill="rgba(7, 5, 20, 0.88)" stroke="${ringColor}" stroke-opacity="0.55" stroke-width="1" />
          <text x="${h.x}" y="${h.y + h.r + 23}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="600">${h.label}</text>
        </g>
      `;
    })
    .join('');

  // City window silhouette accent
  const windowGlow = isSolved ? '#34d399' : c3;

  return `
    <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wallGrad-${wagon.id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="65%" stop-color="${c2}" stop-opacity="0.7" />
          <stop offset="100%" stop-color="#090617" />
        </linearGradient>
        <linearGradient id="skyWin-${wagon.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#050312" />
          <stop offset="55%" stop-color="${c2}" />
          <stop offset="100%" stop-color="${windowGlow}" stop-opacity="0.45" />
        </linearGradient>
      </defs>

      <!-- Wagon Shell -->
      <rect width="800" height="450" fill="url(#wallGrad-${wagon.id})" />

      <!-- Ceiling Arch & Ambient Strip -->
      <path d="M0 52 Q400 10 800 52 L800 0 L0 0 Z" fill="rgba(0,0,0,0.45)" />
      <path d="M40 46 Q400 14 760 46" stroke="${c3}" stroke-width="3" fill="none" stroke-opacity="0.7" />

      <!-- Panoramic Train Windows -->
      <rect x="65" y="75" width="290" height="150" rx="18" fill="url(#skyWin-${wagon.id})" stroke="rgba(255,255,255,0.22)" stroke-width="3" />
      <rect x="445" y="75" width="290" height="150" rx="18" fill="url(#skyWin-${wagon.id})" stroke="rgba(255,255,255,0.22)" stroke-width="3" />

      <!-- Stars / Passing Lights in Windows -->
      <circle cx="120" cy="110" r="2.2" fill="#fff" opacity="0.85" />
      <circle cx="210" cy="98" r="1.6" fill="#fde68a" opacity="0.8" />
      <circle cx="305" cy="135" r="2.5" fill="#e9d5ff" opacity="0.9" />
      <circle cx="510" cy="105" r="2" fill="#fff" opacity="0.8" />
      <circle cx="620" cy="128" r="2.6" fill="#fbcfe8" opacity="0.9" />
      <circle cx="695" cy="96" r="1.8" fill="#bae6fd" opacity="0.8" />

      <!-- Passing Horizon Silhouette -->
      <path d="M65 205 L110 180 L155 198 L220 170 L285 192 L355 178 L355 225 L65 225 Z" fill="rgba(7,5,20,0.68)" />
      <path d="M445 205 L500 175 L560 195 L615 168 L680 190 L735 176 L735 225 L445 225 Z" fill="rgba(7,5,20,0.68)" />

      <!-- Floor & Carpet -->
      <polygon points="0,330 800,330 800,450 0,450" fill="#0d0821" />
      <polygon points="120,330 680,330 760,450 40,450" fill="${c2}" fill-opacity="0.32" />
      <line x1="0" y1="330" x2="800" y2="330" stroke="${c3}" stroke-opacity="0.45" stroke-width="2" />

      <!-- Stylized Train Interior Furniture -->
      <rect x="75" y="255" width="160" height="75" rx="10" fill="rgba(16, 10, 38, 0.85)" stroke="rgba(192,132,252,0.3)" />
      <rect x="315" y="268" width="170" height="62" rx="10" fill="rgba(22, 13, 48, 0.88)" stroke="rgba(255,255,255,0.18)" />
      <rect x="565" y="248" width="160" height="82" rx="10" fill="rgba(16, 10, 38, 0.85)" stroke="rgba(192,132,252,0.3)" />

      <!-- Wagon Number Plaque -->
      <rect x="352" y="42" width="96" height="26" rx="13" fill="rgba(7,5,20,0.9)" stroke="${c3}" stroke-width="1.5" />
      <text x="400" y="59" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700" letter-spacing="1.5">
        ${wagon.city.toUpperCase()}
      </text>

      <!-- Interactive Hotspots -->
      ${hotspotMarkup}
    </svg>
  `;
};

// Active animation frame handle for oscilloscope cleanup
window._activeOscFrame = null;

window.cleanupActivePuzzle = function () {
  if (window._activeOscFrame) {
    cancelAnimationFrame(window._activeOscFrame);
    window._activeOscFrame = null;
  }
};

// Mounts the interactive puzzle UI inside #puzzle-body
window.mountPuzzle = function (wagon, container, feedbackEl, state, callbacks) {
  window.cleanupActivePuzzle();
  feedbackEl.textContent = '';
  feedbackEl.className = 'puzzle-feedback';
  const p = wagon.puzzle;

  const setFeedback = (msg, ok) => {
    feedbackEl.textContent = msg;
    feedbackEl.className = 'puzzle-feedback ' + (ok ? 'feedback-ok' : 'feedback-err');
  };

  // 1. PADLOCK (Séoul)
  if (p.type === 'padlock') {
    const vals = [0, 0, 0, 0];
    const render = () => {
      container.innerHTML = `
        <div class="padlock-wrap">
          <div class="padlock-digits">
            ${vals
              .map(
                (v, i) => `
              <div class="digit-col">
                <button class="digit-btn" data-idx="${i}" data-dir="1">▲</button>
                <div class="digit-display">${v}</div>
                <button class="digit-btn" data-idx="${i}" data-dir="-1">▼</button>
              </div>
            `
              )
              .join('')}
          </div>
          <button id="btn-check-padlock" class="btn btn-primary">🔓 Déverrouiller la mallette</button>
        </div>
      `;
      container.querySelectorAll('.digit-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          const dir = Number(btn.dataset.dir);
          vals[idx] = (vals[idx] + dir + 10) % 10;
          window.boraAudio.playClick();
          render();
        });
      });
      container.querySelector('#btn-check-padlock').addEventListener('click', () => {
        if (vals.every((v, i) => v === p.code[i])) {
          setFeedback('✦ Clic ! La mallette Smeraldo s’ouvre dans une lueur violette !', true);
          callbacks.onSolve();
        } else {
          setFeedback('Code incorrect (+5 min). Vérifie les indices du calendrier, du polaroïd et du billet.', false);
          callbacks.onWrong();
        }
      });
    };
    render();
    return;
  }

  // 2. MIRRORS (Tokyo)
  if (p.type === 'mirrors') {
    const angles = [0, 0, 0, 0];
    const render = () => {
      const alignedCount = angles.filter((a, i) => a === p.targets[i]).length;
      container.innerHTML = `
        <div class="mirrors-grid">
          ${angles
            .map(
              (a, i) => `
            <button class="mirror-node ${a === p.targets[i] ? 'aligned' : ''}" data-idx="${i}">
              <span style="font-size:0.75rem;color:#cbd5e1;">Miroir ${i + 1}</span>
              <div class="mirror-dial">
                <div class="mirror-bar" style="transform: rotate(${a}deg)"></div>
              </div>
              <span class="mono" style="font-size:0.85rem;color:#fbbf24;">${a}°</span>
            </button>
          `
            )
            .join('')}
        </div>
        <div style="text-align:center;">
          <div style="font-size:0.84rem;color:#cbd5e1;margin-bottom:12px;">
            Faisceaux alignés : <strong class="mono">${alignedCount} / 4</strong>
          </div>
          <button id="btn-check-mirrors" class="btn btn-primary">✨ Activer le projecteur doré</button>
        </div>
      `;
      container.querySelectorAll('.mirror-node').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          angles[idx] = (angles[idx] + 45) % 180;
          window.boraAudio.playClick();
          render();
        });
      });
      container.querySelector('#btn-check-mirrors').addEventListener('click', () => {
        if (angles.every((a, i) => a === p.targets[i])) {
          setFeedback('✦ Le rayon doré illumine les ailes brodées du costume !', true);
          callbacks.onSolve();
        } else {
          setFeedback('Le faisceau dévie encore (+5 min). Relis le carnet du styliste et l’étiquette.', false);
          callbacks.onWrong();
        }
      });
    };
    render();
    return;
  }

  // 3. SYNTH SEQUENCER (Paris)
  if (p.type === 'synth') {
    let userInput = [];
    let isPlaying = false;
    const labels = [
      { name: 'Sol', color: 'Violet' },
      { name: 'Si', color: 'Rose' },
      { name: 'Ré', color: 'Bleu' },
      { name: 'Sol+', color: 'Or' }
    ];

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <button id="btn-play-seq" class="btn btn-secondary btn-sm">▶ Écouter la séquence (5 notes)</button>
        <span id="synth-progress" class="mono" style="font-size:0.86rem;color:#c084fc;">0 / 5</span>
      </div>
      <div class="synth-pads">
        ${labels
          .map(
            (l, i) => `
          <button class="synth-pad pad-${i}" data-pad="${i}">
            <span style="font-size:1.15rem;">${l.name}</span>
            <span style="font-size:0.75rem;opacity:0.9;">${l.color}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    const padEls = container.querySelectorAll('.synth-pad');
    const progEl = container.querySelector('#synth-progress');

    const flashPad = (idx) => {
      const el = padEls[idx];
      if (!el) return;
      el.classList.add('lit');
      window.boraAudio.playSynthPad(idx);
      setTimeout(() => el.classList.remove('lit'), 320);
    };

    const playDemo = () => {
      if (isPlaying) return;
      isPlaying = true;
      userInput = [];
      progEl.textContent = 'Écoute...';
      p.sequence.forEach((padIdx, step) => {
        setTimeout(() => {
          flashPad(padIdx);
          if (step === p.sequence.length - 1) {
            setTimeout(() => {
              isPlaying = false;
              progEl.textContent = '0 / 5';
            }, 350);
          }
        }, step * 480);
      });
    };

    container.querySelector('#btn-play-seq').addEventListener('click', playDemo);

    padEls.forEach((pad) => {
      pad.addEventListener('click', () => {
        if (isPlaying) return;
        const idx = Number(pad.dataset.pad);
        flashPad(idx);
        const expected = p.sequence[userInput.length];
        if (idx === expected) {
          userInput.push(idx);
          progEl.textContent = `${userInput.length} / ${p.sequence.length}`;
          if (userInput.length === p.sequence.length) {
            setFeedback('✦ Harmonie parfaite ! La bande maîtresse de Paris est restaurée !', true);
            callbacks.onSolve();
          }
        } else {
          userInput = [];
          progEl.textContent = '0 / 5';
          setFeedback('Fausse note (+5 min) ! Réécoute la séquence ou consulte la partition.', false);
          callbacks.onWrong();
        }
      });
    });

    setTimeout(playDemo, 350);
    return;
  }

  // 4. SETLIST ORDERING (Londres)
  if (p.type === 'setlist') {
    const list = p.items.map((item) => ({ ...item }));
    const render = () => {
      container.innerHTML = `
        <div class="setlist-slots">
          ${list
            .map(
              (item, idx) => `
            <div class="setlist-card">
              <div>
                <span class="mono" style="color:#c084fc;margin-right:8px;">#${idx + 1}</span>
                <span>${item.label}</span>
              </div>
              <div class="setlist-controls">
                <button class="btn btn-ghost btn-sm" data-move="${idx}" data-dir="-1" ${idx === 0 ? 'disabled' : ''}>↑</button>
                <button class="btn btn-ghost btn-sm" data-move="${idx}" data-dir="1" ${idx === list.length - 1 ? 'disabled' : ''}>↓</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
        <div style="text-align:center;">
          <button id="btn-check-setlist" class="btn btn-primary">📜 Sceller la setlist de Wembley</button>
        </div>
      `;
      container.querySelectorAll('[data-move]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.move);
          const dir = Number(btn.dataset.dir);
          const targetIdx = idx + dir;
          if (targetIdx >= 0 && targetIdx < list.length) {
            [list[idx], list[targetIdx]] = [list[targetIdx], list[idx]];
            window.boraAudio.playClick();
            render();
          }
        });
      });
      container.querySelector('#btn-check-setlist').addEventListener('click', () => {
        const currentOrder = list.map((x) => x.id);
        if (currentOrder.every((id, i) => id === p.correctOrder[i])) {
          setFeedback('✦ La dramaturgie est parfaite ! La setlist de Londres est scellée !', true);
          callbacks.onSolve();
        } else {
          setFeedback('L’ordre narratif ne correspond pas encore (+5 min). Relis la lettre du metteur en scène.', false);
          callbacks.onWrong();
        }
      });
    };
    render();
    return;
  }

  // 5. POWER BREAKERS (New York)
  if (p.type === 'breakers') {
    const active = [false, false, false, false, false];
    const render = () => {
      const total = p.breakers.reduce((sum, b, i) => sum + (active[i] ? b.power : 0), 0);
      const barPct = Math.min(total, 130);
      const isOver = total > 100;
      const isExact = total === 100;
      const fillStyle = isOver
        ? 'background: #fb7185;'
        : isExact
        ? 'background: #34d399;'
        : '';

      container.innerHTML = `
        <div class="power-meter-wrap">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.88rem;">
            <span>Puissance scénique actuelle</span>
            <strong class="mono" style="color:${isExact ? '#34d399' : isOver ? '#fb7185' : '#38bdf8'}">${total}% / 100%</strong>
          </div>
          <div class="power-bar">
            <div class="power-fill" style="width:${(barPct / 130) * 100}%;${fillStyle}"></div>
          </div>
        </div>
        <div class="breakers-grid">
          ${p.breakers
            .map(
              (b, i) => `
            <button class="breaker-btn ${active[i] ? 'on' : ''}" data-idx="${i}">
              <span style="font-size:0.75rem;">CIRCUIT ${b.label}</span>
              <strong class="mono" style="font-size:1rem;">+${b.power}%</strong>
              <span style="font-size:0.72rem;">${active[i] ? 'ON' : 'OFF'}</span>
            </button>
          `
            )
            .join('')}
        </div>
        <div style="text-align:center;margin-top:16px;">
          <button id="btn-check-breakers" class="btn btn-primary">⚡ Verrouiller l’alimentation</button>
        </div>
      `;
      container.querySelectorAll('.breaker-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          active[idx] = !active[idx];
          window.boraAudio.playClick();
          render();
        });
      });
      container.querySelector('#btn-check-breakers').addEventListener('click', () => {
        if (total === p.target) {
          setFeedback('✦ 100% stable ! Les écrans LED de New York s’illuminent !', true);
          callbacks.onSolve();
        } else {
          setFeedback(
            total > 100
              ? `Surtension (${total}%) ! Réduis la charge pour tomber à 100% pile (+5 min).`
              : `Puissance insuffisante (${total}%) ! Il faut exactement 100% (+5 min).`,
            false
          );
          callbacks.onWrong();
        }
      });
    };
    render();
    return;
  }

  // 6. OSCILLOSCOPE (Los Angeles)
  if (p.type === 'oscilloscope') {
    const cur = { freq: 38, amp: 45, phase: 1 };
    container.innerHTML = `
      <canvas id="osc-canvas" class="osc-canvas" width="520" height="150"></canvas>
      <div class="osc-sliders">
        <div class="slider-row">
          <label for="sl-freq">Fréquence</label>
          <input id="sl-freq" type="range" min="30" max="70" step="2" value="${cur.freq}" />
          <span id="val-freq" class="mono" style="width:52px;text-align:right;">${cur.freq} Hz</span>
        </div>
        <div class="slider-row">
          <label for="sl-amp">Amplitude</label>
          <input id="sl-amp" type="range" min="30" max="90" step="5" value="${cur.amp}" />
          <span id="val-amp" class="mono" style="width:52px;text-align:right;">${cur.amp}%</span>
        </div>
        <div class="slider-row">
          <label for="sl-phase">Phase</label>
          <input id="sl-phase" type="range" min="1" max="5" step="1" value="${cur.phase}" />
          <span id="val-phase" class="mono" style="width:52px;text-align:right;">${cur.phase}</span>
        </div>
      </div>
      <div style="text-align:center;margin-top:16px;">
        <button id="btn-check-osc" class="btn btn-primary">💜 Synchroniser les 70 000 Army Bombs</button>
      </div>
    `;

    const canvas = container.querySelector('#osc-canvas');
    const ctx = canvas.getContext('2d');
    let t = 0;

    const drawWave = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle grid
      ctx.strokeStyle = 'rgba(192,132,252,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      const plot = (freq, amp, phase, color, dash = []) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.6;
        ctx.setLineDash(dash);
        ctx.beginPath();
        for (let x = 0; x <= canvas.width; x += 3) {
          const rad = (x / canvas.width) * (freq / 8) * Math.PI + phase * 1.1 + t;
          const y = canvas.height / 2 + Math.sin(rad) * (amp * 0.65);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      };

      // Target gold dashed wave
      plot(p.target.freq, p.target.amp, p.target.phase, '#fbbf24', [6, 5]);
      // Player purple wave
      plot(cur.freq, cur.amp, cur.phase, '#c084fc');

      t += 0.04;
      window._activeOscFrame = requestAnimationFrame(drawWave);
    };
    drawWave();

    container.querySelector('#sl-freq').addEventListener('input', (e) => {
      cur.freq = Number(e.target.value);
      container.querySelector('#val-freq').textContent = `${cur.freq} Hz`;
    });
    container.querySelector('#sl-amp').addEventListener('input', (e) => {
      cur.amp = Number(e.target.value);
      container.querySelector('#val-amp').textContent = `${cur.amp}%`;
    });
    container.querySelector('#sl-phase').addEventListener('input', (e) => {
      cur.phase = Number(e.target.value);
      container.querySelector('#val-phase').textContent = `${cur.phase}`;
    });

    container.querySelector('#btn-check-osc').addEventListener('click', () => {
      if (
        cur.freq === p.target.freq &&
        cur.amp === p.target.amp &&
        cur.phase === p.target.phase
      ) {
        setFeedback('✦ Fréquence 52 Hz verrouillée ! Toutes les Army Bombs brillent en violet !', true);
        callbacks.onSolve();
      } else {
        setFeedback('Les ondes ne sont pas encore superposées (+5 min). Vise 52 Hz, 70% et Phase 3.', false);
        callbacks.onWrong();
      }
    });
    return;
  }

  // 7. FINALE CONSOLE (Mikrokosmos)
  if (p.type === 'finale') {
    const artifacts = window.WAGONS.filter((w) => w.artifact).map((w) => w.artifact);
    const activated = new Set();

    const render = () => {
      const allReady = activated.size === artifacts.length;
      container.innerHTML = `
        <div class="finale-slots">
          ${artifacts
            .map((art) => {
              const isAct = activated.has(art.id);
              const owned = state.artifacts.includes(art.id);
              return `
                <button class="finale-slot ${isAct ? 'activated' : ''}" data-art="${art.id}" ${!owned ? 'disabled' : ''}>
                  <span style="font-size:1.7rem;">${art.icon}</span>
                  <span style="font-size:0.78rem;font-weight:600;">${art.name}</span>
                  <span style="font-size:0.7rem;color:${isAct ? '#34d399' : '#94a3b8'};">
                    ${isAct ? 'CONNECTÉ' : owned ? 'Cliquer pour insérer' : 'Manquant'}
                  </span>
                </button>
              `;
            })
            .join('')}
        </div>
        <div style="text-align:center;">
          <button id="btn-launch-finale" class="btn btn-primary btn-lg" ${allReady ? '' : 'disabled'}>
            ✦ LANCER 00:00 — LEVER DE RIDEAU
          </button>
        </div>
      `;

      container.querySelectorAll('.finale-slot').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.art;
          if (!activated.has(id)) {
            activated.add(id);
            window.boraAudio.playClue();
            render();
          }
        });
      });

      const launchBtn = container.querySelector('#btn-launch-finale');
      if (launchBtn) {
        launchBtn.addEventListener('click', () => {
          setFeedback('✦ Signal 00:00 envoyé au Stade Mikrokosmos !', true);
          callbacks.onSolve();
        });
      }
    };
    render();
  }
};
