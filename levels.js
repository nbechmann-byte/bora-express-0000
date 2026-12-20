// BORA-EXPRESS 00:00 — 7 Hand-Crafted Side-Scrolling Action-Platformer Wagon Levels

window.LEVELS = [
  // =========================================================================
  // WAGON 1 — SÉOUL (Spring Day • Introduction, Bouncy Seats & Shadow Wisps)
  // =========================================================================
  {
    id: 0,
    city: 'Séoul',
    era: 'HYYH • Spring Day',
    name: 'Wagon 1 — Dortoir Enneigé',
    artifact: { icon: '🌸', name: 'Fleur Smeraldo' },
    palette: ['#130930', '#3b1578', '#f472b6'],
    weather: 'snow',
    gravity: 0.56,
    width: 1540,
    spawn: { x: 70, y: 400 },
    portal: { x: 1435, y: 392 },
    tip: 'Saute (Espace) et utilise ton Pulse Army Bomb (X/E) pour battre les Ombres et prendre les 3 Cristaux !',
    platforms: [
      { x: 0, y: 472, w: 460, h: 68, type: 'solid' },
      { x: 520, y: 472, w: 440, h: 68, type: 'solid' },
      { x: 1030, y: 472, w: 510, h: 68, type: 'solid' },
      // Mid luggage & elevated shelves
      { x: 210, y: 375, w: 130, h: 20, type: 'solid' },
      { x: 390, y: 310, w: 140, h: 20, type: 'solid' },
      { x: 600, y: 448, w: 72, h: 24, type: 'bounce' },
      { x: 660, y: 255, w: 150, h: 20, type: 'solid' },
      { x: 870, y: 345, w: 130, h: 20, type: 'solid' },
      { x: 1120, y: 365, w: 140, h: 20, type: 'solid' },
      { x: 1260, y: 270, w: 130, h: 20, type: 'solid' }
    ],
    hazards: [
      { x: 460, y: 505, w: 60, h: 35, type: 'spikes' },
      { x: 960, y: 505, w: 70, h: 35, type: 'spikes' }
    ],
    enemies: [
      { x: 690, y: 442, minX: 550, maxX: 900, speed: 1.7, type: 'wisp', hp: 1 },
      { x: 1180, y: 442, minX: 1060, maxX: 1360, speed: 2.0, type: 'wisp', hp: 1 }
    ],
    crystals: [
      { x: 460, y: 268 },
      { x: 735, y: 212 },
      { x: 1325, y: 228 }
    ],
    notes: [
      { x: 240, y: 340 }, { x: 290, y: 340 }, { x: 490, y: 390 },
      { x: 635, y: 340 }, { x: 700, y: 220 }, { x: 770, y: 220 },
      { x: 935, y: 310 }, { x: 1170, y: 330 }, { x: 1215, y: 330 }, { x: 1380, y: 430 }
    ]
  },

  // =========================================================================
  // WAGON 2 — TOKYO (Wings • Moving Golden Lifts & Rhythm Lasers)
  // =========================================================================
  {
    id: 1,
    city: 'Tokyo',
    era: 'Wings',
    name: 'Wagon 2 — Galerie des Miroirs',
    artifact: { icon: '🪞', name: 'Prisme Doré' },
    palette: ['#180929', '#6b2f0b', '#fbbf24'],
    weather: 'rain',
    gravity: 0.56,
    width: 1580,
    spawn: { x: 70, y: 400 },
    portal: { x: 1475, y: 210 },
    tip: 'Prends les plateformes mobiles dorées et passe les lasers quand ils clignotent !',
    platforms: [
      { x: 0, y: 472, w: 340, h: 68, type: 'solid' },
      { x: 430, y: 472, w: 300, h: 68, type: 'solid' },
      { x: 860, y: 472, w: 300, h: 68, type: 'solid' },
      { x: 1280, y: 472, w: 300, h: 68, type: 'solid' },
      // Moving golden lifts
      { x: 240, y: 350, w: 120, h: 18, type: 'moving', moveAxis: 'y', moveRange: 80, moveSpeed: 0.025 },
      { x: 480, y: 250, w: 130, h: 18, type: 'solid' },
      { x: 710, y: 330, w: 120, h: 18, type: 'moving', moveAxis: 'x', moveRange: 90, moveSpeed: 0.024 },
      { x: 960, y: 240, w: 140, h: 18, type: 'solid' },
      { x: 1180, y: 360, w: 110, h: 18, type: 'moving', moveAxis: 'y', moveRange: 85, moveSpeed: 0.028 },
      { x: 1370, y: 290, w: 180, h: 20, type: 'solid' }
    ],
    hazards: [
      { x: 340, y: 505, w: 90, h: 35, type: 'spikes' },
      { x: 730, y: 505, w: 130, h: 35, type: 'spikes' },
      { x: 1160, y: 505, w: 120, h: 35, type: 'spikes' },
      { x: 560, y: 280, w: 14, h: 192, type: 'laser', period: 140 },
      { x: 1030, y: 268, w: 14, h: 204, type: 'laser', period: 125 }
    ],
    enemies: [
      { x: 520, y: 442, minX: 445, maxX: 695, speed: 2.1, type: 'guard', hp: 2 },
      { x: 980, y: 210, minX: 965, maxX: 1085, speed: 1.5, type: 'drone', hp: 1 },
      { x: 1340, y: 442, minX: 1295, maxX: 1520, speed: 2.3, type: 'wisp', hp: 1 }
    ],
    crystals: [
      { x: 545, y: 208 },
      { x: 1030, y: 196 },
      { x: 1430, y: 420 }
    ],
    notes: [
      { x: 295, y: 270 }, { x: 495, y: 215 }, { x: 595, y: 215 },
      { x: 770, y: 290 }, { x: 900, y: 430 }, { x: 990, y: 205 },
      { x: 1070, y: 205 }, { x: 1235, y: 260 }, { x: 1390, y: 250 }, { x: 1440, y: 250 }
    ]
  },

  // =========================================================================
  // WAGON 3 — PARIS (Love Yourself • Musical Synth-Pad Platforms!)
  // =========================================================================
  {
    id: 2,
    city: 'Paris',
    era: 'Love Yourself : Tear',
    name: 'Wagon 3 — Studio Néon',
    artifact: { icon: '🎵', name: 'Bande Maîtresse' },
    palette: ['#0b132b', '#27246e', '#38bdf8'],
    weather: 'stars',
    gravity: 0.54,
    width: 1600,
    spawn: { x: 70, y: 400 },
    portal: { x: 1495, y: 392 },
    tip: 'Les pads musicaux jouent des notes et te propulsent ! Rebondis en rythme jusqu’au portail !',
    platforms: [
      { x: 0, y: 472, w: 300, h: 68, type: 'solid' },
      { x: 350, y: 400, w: 120, h: 22, type: 'synth', synthIdx: 0 },
      { x: 530, y: 335, w: 120, h: 22, type: 'synth', synthIdx: 1 },
      { x: 710, y: 270, w: 120, h: 22, type: 'synth', synthIdx: 2 },
      { x: 890, y: 345, w: 120, h: 22, type: 'synth', synthIdx: 3 },
      { x: 640, y: 472, w: 340, h: 68, type: 'solid' },
      { x: 1060, y: 420, w: 90, h: 24, type: 'bounce' },
      { x: 1150, y: 230, w: 160, h: 20, type: 'synth', synthIdx: 2 },
      { x: 1350, y: 472, w: 250, h: 68, type: 'solid' }
    ],
    hazards: [
      { x: 300, y: 505, w: 340, h: 35, type: 'spikes' },
      { x: 980, y: 505, w: 370, h: 35, type: 'spikes' }
    ],
    enemies: [
      { x: 720, y: 442, minX: 660, maxX: 940, speed: 2.3, type: 'drone', hp: 1 },
      { x: 760, y: 235, minX: 715, maxX: 820, speed: 1.4, type: 'wisp', hp: 1 },
      { x: 1410, y: 442, minX: 1365, maxX: 1470, speed: 1.8, type: 'guard', hp: 2 }
    ],
    crystals: [
      { x: 590, y: 290 },
      { x: 810, y: 425 },
      { x: 1230, y: 185 }
    ],
    notes: [
      { x: 410, y: 360 }, { x: 590, y: 295 }, { x: 770, y: 230 },
      { x: 950, y: 305 }, { x: 720, y: 430 }, { x: 880, y: 430 },
      { x: 1105, y: 330 }, { x: 1185, y: 190 }, { x: 1275, y: 190 }, { x: 1410, y: 390 }
    ]
  },

  // =========================================================================
  // WAGON 4 — LONDRES (Map of the Soul • Shadow Guards & Verticality)
  // =========================================================================
  {
    id: 3,
    city: 'Londres',
    era: 'Map of the Soul',
    name: 'Wagon 4 — Labyrinthe des Ombres',
    artifact: { icon: '📜', name: 'Setlist Scellée' },
    palette: ['#140d33', '#4a1475', '#e879f9'],
    weather: 'rain',
    gravity: 0.56,
    width: 1620,
    spawn: { x: 70, y: 400 },
    portal: { x: 1515, y: 180 },
    tip: '4 Actes (Cristaux) sont cachés en hauteur et en bas. Neutralise les Gardes d’Ombre avec ton Pulse !',
    platforms: [
      { x: 0, y: 472, w: 420, h: 68, type: 'solid' },
      { x: 500, y: 472, w: 420, h: 68, type: 'solid' },
      { x: 1010, y: 472, w: 610, h: 68, type: 'solid' },
      { x: 170, y: 360, w: 140, h: 18, type: 'solid' },
      { x: 340, y: 255, w: 150, h: 18, type: 'solid' },
      { x: 570, y: 340, w: 130, h: 18, type: 'moving', moveAxis: 'x', moveRange: 85, moveSpeed: 0.028 },
      { x: 790, y: 230, w: 150, h: 18, type: 'solid' },
      { x: 1050, y: 350, w: 140, h: 18, type: 'solid' },
      { x: 1250, y: 448, w: 78, h: 24, type: 'bounce' },
      { x: 1390, y: 260, w: 200, h: 20, type: 'solid' }
    ],
    hazards: [
      { x: 420, y: 505, w: 80, h: 35, type: 'spikes' },
      { x: 920, y: 505, w: 90, h: 35, type: 'spikes' },
      { x: 690, y: 270, w: 14, h: 202, type: 'laser', period: 115 },
      { x: 1140, y: 260, w: 14, h: 212, type: 'laser', period: 120 }
    ],
    enemies: [
      { x: 250, y: 442, minX: 160, maxX: 390, speed: 2.2, type: 'guard', hp: 2 },
      { x: 630, y: 442, minX: 520, maxX: 880, speed: 2.5, type: 'guard', hp: 2 },
      { x: 850, y: 200, minX: 800, maxX: 925, speed: 1.7, type: 'drone', hp: 1 },
      { x: 1160, y: 442, minX: 1030, maxX: 1220, speed: 2.4, type: 'wisp', hp: 1 }
    ],
    crystals: [
      { x: 415, y: 212 },
      { x: 865, y: 188 },
      { x: 1120, y: 308 },
      { x: 1460, y: 425 }
    ],
    notes: [
      { x: 240, y: 325 }, { x: 380, y: 218 }, { x: 450, y: 218 },
      { x: 635, y: 295 }, { x: 830, y: 192 }, { x: 1085, y: 310 },
      { x: 1288, y: 340 }, { x: 1430, y: 220 }, { x: 1480, y: 220 }, { x: 1380, y: 430 }
    ]
  },

  // =========================================================================
  // WAGON 5 — NEW YORK (Dynamite • Butter • High-Speed Springs & Lasers)
  // =========================================================================
  {
    id: 4,
    city: 'New York',
    era: 'Dynamite • Butter',
    name: 'Wagon 5 — Régie Haute Tension',
    artifact: { icon: '⚡', name: 'Fusible Néon' },
    palette: ['#091224', '#1e3a8a', '#fbbf24'],
    weather: 'stars',
    gravity: 0.56,
    width: 1640,
    spawn: { x: 70, y: 400 },
    portal: { x: 1535, y: 392 },
    tip: 'Enchaîne les ressorts néon à toute vitesse et esquive les arcs électriques !',
    platforms: [
      { x: 0, y: 472, w: 280, h: 68, type: 'solid' },
      { x: 210, y: 448, w: 68, h: 24, type: 'bounce' },
      { x: 330, y: 260, w: 160, h: 20, type: 'solid' },
      { x: 560, y: 360, w: 130, h: 18, type: 'moving', moveAxis: 'y', moveRange: 95, moveSpeed: 0.032 },
      { x: 750, y: 472, w: 250, h: 68, type: 'solid' },
      { x: 910, y: 448, w: 68, h: 24, type: 'bounce' },
      { x: 1030, y: 230, w: 170, h: 20, type: 'solid' },
      { x: 1240, y: 330, w: 110, h: 18, type: 'moving', moveAxis: 'x', moveRange: 75, moveSpeed: 0.032 },
      { x: 1390, y: 472, w: 250, h: 68, type: 'solid' }
    ],
    hazards: [
      { x: 280, y: 505, w: 470, h: 35, type: 'spikes' },
      { x: 1000, y: 505, w: 390, h: 35, type: 'spikes' },
      { x: 430, y: 75, w: 14, h: 185, type: 'laser', period: 105 },
      { x: 840, y: 260, w: 14, h: 212, type: 'laser', period: 105 },
      { x: 1140, y: 60, w: 14, h: 170, type: 'laser', period: 100 }
    ],
    enemies: [
      { x: 380, y: 230, minX: 340, maxX: 475, speed: 1.9, type: 'drone', hp: 1 },
      { x: 810, y: 442, minX: 760, maxX: 895, speed: 2.3, type: 'guard', hp: 2 },
      { x: 1090, y: 200, minX: 1040, maxX: 1185, speed: 2.0, type: 'drone', hp: 1 },
      { x: 1440, y: 442, minX: 1405, maxX: 1500, speed: 2.2, type: 'wisp', hp: 1 }
    ],
    crystals: [
      { x: 410, y: 218 },
      { x: 820, y: 425 },
      { x: 1115, y: 188 }
    ],
    notes: [
      { x: 244, y: 340 }, { x: 365, y: 220 }, { x: 455, y: 220 },
      { x: 625, y: 280 }, { x: 780, y: 430 }, { x: 944, y: 340 },
      { x: 1070, y: 190 }, { x: 1160, y: 190 }, { x: 1295, y: 290 }, { x: 1455, y: 385 }
    ]
  },

  // =========================================================================
  // WAGON 6 — LOS ANGELES (Whalien 52 • Low-Gravity Cosmic Ocean!)
  // =========================================================================
  {
    id: 5,
    city: 'Los Angeles',
    era: 'Proof • Whalien 52',
    name: 'Wagon 6 — Océan Cosmique 52 Hz',
    artifact: { icon: '💜', name: 'Cœur 52 Hz' },
    palette: ['#0c0524', '#4c1d95', '#c084fc'],
    weather: 'stars',
    gravity: 0.36, // Dreamy low gravity!
    width: 1660,
    spawn: { x: 70, y: 390 },
    portal: { x: 1555, y: 220 },
    tip: 'Gravité lunaire 52 Hz ! Tes sauts te font planer très haut au-dessus des ondes cosmiques !',
    platforms: [
      { x: 0, y: 472, w: 280, h: 68, type: 'solid' },
      { x: 360, y: 360, w: 140, h: 18, type: 'moving', moveAxis: 'y', moveRange: 80, moveSpeed: 0.022 },
      { x: 580, y: 250, w: 150, h: 18, type: 'synth', synthIdx: 0 },
      { x: 800, y: 380, w: 150, h: 18, type: 'moving', moveAxis: 'x', moveRange: 90, moveSpeed: 0.026 },
      { x: 1040, y: 240, w: 150, h: 18, type: 'synth', synthIdx: 2 },
      { x: 1260, y: 350, w: 140, h: 18, type: 'moving', moveAxis: 'y', moveRange: 90, moveSpeed: 0.028 },
      { x: 1460, y: 300, w: 200, h: 22, type: 'solid' }
    ],
    hazards: [
      { x: 280, y: 505, w: 1380, h: 35, type: 'spikes' }
    ],
    enemies: [
      { x: 640, y: 215, minX: 590, maxX: 720, speed: 2.0, type: 'drone', hp: 1 },
      { x: 870, y: 345, minX: 780, maxX: 980, speed: 2.3, type: 'wisp', hp: 1 },
      { x: 1110, y: 205, minX: 1050, maxX: 1180, speed: 2.1, type: 'drone', hp: 1 },
      { x: 1495, y: 270, minX: 1470, maxX: 1590, speed: 1.9, type: 'guard', hp: 2 }
    ],
    crystals: [
      { x: 655, y: 195 },
      { x: 875, y: 325 },
      { x: 1115, y: 185 }
    ],
    notes: [
      { x: 260, y: 340 }, { x: 430, y: 280 }, { x: 615, y: 205 },
      { x: 695, y: 205 }, { x: 840, y: 335 }, { x: 910, y: 335 },
      { x: 1075, y: 195 }, { x: 1155, y: 195 }, { x: 1330, y: 260 }, { x: 1510, y: 255 }
    ]
  },

  // =========================================================================
  // WAGON 7 — STADE MIKROKOSMOS (FINAL BOSS FIGHT: L'OMBRE DU SILENCE!)
  // =========================================================================
  {
    id: 6,
    city: 'Mikrokosmos',
    era: 'Grand Final • BOSS 00:00',
    name: 'Locomotive — BOSS : L’Ombre du Silence',
    artifact: { icon: '👑', name: 'Couronne Mikrokosmos' },
    palette: ['#09031c', '#581c87', '#f472b6'],
    weather: 'stars',
    gravity: 0.54,
    width: 960,
    spawn: { x: 110, y: 400 },
    portal: null,
    tip: 'BOSS FINAL ! Esquive les ondes rouges et bombarde L’Ombre du Silence avec ton Pulse Army Bomb (X/E) !',
    platforms: [
      { x: 0, y: 472, w: 960, h: 68, type: 'solid' },
      { x: 95, y: 350, w: 150, h: 18, type: 'synth', synthIdx: 0 },
      { x: 405, y: 295, w: 150, h: 18, type: 'synth', synthIdx: 2 },
      { x: 715, y: 350, w: 150, h: 18, type: 'synth', synthIdx: 1 },
      { x: 280, y: 448, w: 72, h: 24, type: 'bounce' },
      { x: 608, y: 448, w: 72, h: 24, type: 'bounce' }
    ],
    hazards: [],
    enemies: [],
    crystals: [],
    notes: [
      { x: 170, y: 315 }, { x: 480, y: 260 }, { x: 790, y: 315 }
    ],
    boss: {
      name: "L'OMBRE DU SILENCE",
      x: 480,
      y: 135,
      hp: 12,
      maxHp: 12
    }
  }
];
