// BORA-EXPRESS : STARLIGHT TOUR — Cosmetics, Skill Cards, Meta-Upgrades & 5 City Chapters

window.SHOP_ITEMS = {
  avatars: [
    {
      id: 'av_classic', name: 'Régisseur Bora', desc: 'Tenue violette iconique du train de nuit.',
      price: 0, badge: 'BASE', icon: '🎧',
      body: '#a855f7', trim: '#f472b6', hair: '#1e1b4b', aura: 'rgba(168,85,247,0.35)'
    },
    {
      id: 'av_seoul', name: 'Idol Streetwear', desc: 'Style nocturne de Séoul rose & noir néon.',
      price: 150, badge: 'RARE', icon: '🧢',
      body: '#ec4899', trim: '#fde68a', hair: '#0f172a', aura: 'rgba(236,72,153,0.4)'
    },
    {
      id: 'av_wings', name: 'Prince Doré', desc: 'Veste de scène brodée d’or façon gala.',
      price: 300, badge: 'ÉPIQUE', icon: '👑',
      body: '#f59e0b', trim: '#fef3c7', hair: '#451a03', aura: 'rgba(251,191,36,0.42)'
    },
    {
      id: 'av_cyber', name: 'Cyber-Star Néon', desc: 'Tenue holographique cyan & magenta.',
      price: 450, badge: 'ÉPIQUE', icon: '🕶️',
      body: '#06b6d4', trim: '#e879f9', hair: '#e0f2fe', aura: 'rgba(56,189,248,0.45)'
    },
    {
      id: 'av_mikro', name: 'Souverain Cosmique', desc: 'Tenue galactique légendaire à aura stellaire.',
      price: 800, badge: 'LÉGENDAIRE', icon: '🌌',
      body: '#7c3aed', trim: '#38bdf8', hair: '#f5d0fe', aura: 'rgba(244,114,182,0.55)'
    }
  ],
  weapons: [
    {
      id: 'wp_bomb', name: 'Starlight Bomb', desc: 'Projectiles violets lumineux classiques.',
      price: 0, badge: 'BASE', icon: '🔮', color: '#e879f9', core: '#ffffff', shape: 'orb'
    },
    {
      id: 'wp_mic', name: 'Micro Doré', desc: 'Tire des étoiles dorées étincelantes.',
      price: 200, badge: 'RARE', icon: '🎤', color: '#fbbf24', core: '#fef3c7', shape: 'star'
    },
    {
      id: 'wp_scepter', name: 'Sceptre 52 Hz', desc: 'Projette des ondes cyan cosmiques.',
      price: 400, badge: 'ÉPIQUE', icon: '🔱', color: '#38bdf8', core: '#e0f2fe', shape: 'wave'
    },
    {
      id: 'wp_rose', name: 'Bâton Smeraldo', desc: 'Salves de pétales néon haute brillance.',
      price: 650, badge: 'LÉGENDAIRE', icon: '🌸', color: '#f472b6', core: '#fdf2f8', shape: 'diamond'
    }
  ],
  pets: [
    {
      id: 'pet_none', name: 'Solo', desc: 'Aucun familier équipé.',
      price: 0, badge: 'BASE', icon: '—', color: '#94a3b8'
    },
    {
      id: 'pet_whale', name: 'Baleine 52 Hz', desc: 'Flotte près de toi et attire les gemmes !',
      price: 300, badge: 'ÉPIQUE', icon: '🐋', color: '#c084fc'
    },
    {
      id: 'pet_cat', name: 'Chat Néon', desc: 'Petit compagnon cyber qui scintille.',
      price: 350, badge: 'ÉPIQUE', icon: '🐱', color: '#38bdf8'
    },
    {
      id: 'pet_star', name: 'Esprit Mikrokosmos', desc: 'Étoile gardienne dorée ultra lumineuse.',
      price: 550, badge: 'LÉGENDAIRE', icon: '🌟', color: '#fbbf24'
    }
  ],
  trails: [
    {
      id: 'tr_violet', name: 'Brume Violette', desc: 'Traînée de dash cosmique violette.',
      price: 0, badge: 'BASE', icon: '💜', colors: ['#a855f7', '#e879f9']
    },
    {
      id: 'tr_petals', name: 'Pétales Roses', desc: 'Sème des éclats rosés à chaque dash.',
      price: 180, badge: 'RARE', icon: '🌸', colors: ['#f472b6', '#fbcfe8']
    },
    {
      id: 'tr_gold', name: 'Éclairs Dorés', desc: 'Sillage d’or façon scène de gala.',
      price: 280, badge: 'ÉPIQUE', icon: '⚡', colors: ['#fbbf24', '#fef08a']
    },
    {
      id: 'tr_rainbow', name: 'Prisme Galactique', desc: 'Traînée multicolore légendaire !',
      price: 500, badge: 'LÉGENDAIRE', icon: '🌈', colors: ['#f472b6', '#fbbf24', '#38bdf8', '#a855f7']
    }
  ]
};

window.WORKSHOP_UPGRADES = [
  { id: 'hp', name: 'Cœur de Scène', icon: '❤️', desc: '+1 PV maximum au début de chaque run', maxLvl: 4, baseCost: 120 },
  { id: 'dmg', name: 'Ampli de Puissance', icon: '⚔️', desc: '+15% dégâts de base sur tous tes tirs', maxLvl: 5, baseCost: 140 },
  { id: 'speed', name: 'Pas de Danse', icon: '👟', desc: '+8% vitesse de déplacement & dash rapide', maxLvl: 4, baseCost: 110 },
  { id: 'magnet', name: 'Aimant Starlight', icon: '🧲', desc: '+35% portée d’attraction des gemmes', maxLvl: 4, baseCost: 100 },
  { id: 'greed', name: 'Pass VIP', icon: '💎', desc: '+20% gemmes gagnées en fin de wagon', maxLvl: 4, baseCost: 160 }
];

window.SKILL_CARDS = [
  {
    id: 'multishot', name: 'Tir Éventail', icon: '✨', rarity: 'epic',
    desc: '+1 projectile supplémentaire en éventail à chaque tir !'
  },
  {
    id: 'orbit', name: 'Orbes Smeraldo', icon: '🌸', rarity: 'epic',
    desc: 'Invoque 2 pétales lumineux en orbite autour de toi qui découpent les ennemis.'
  },
  {
    id: 'lightning', name: 'Solo Électrique', icon: '⚡', rarity: 'legendary',
    desc: 'Tes tirs déclenchent un éclair en chaîne sur un ennemi proche !'
  },
  {
    id: 'bassdrop', name: 'Bass Drop', icon: '💥', rarity: 'rare',
    desc: 'Ton Dash libère une onde de choc violette qui blesse et repousse les ennemis.'
  },
  {
    id: 'echo', name: 'Écho 52 Hz', icon: '🌊', rarity: 'epic',
    desc: 'Tes projectiles traversent 1 ennemi supplémentaire (perforation).'
  },
  {
    id: 'meteors', name: 'Pluie d’Étoiles', icon: '☄️', rarity: 'legendary',
    desc: 'Toutes les 2,5s, une météorite cosmique s’abat sur un ennemi aléatoire.'
  },
  {
    id: 'tempo', name: 'Tempo +25%', icon: '🎵', rarity: 'rare',
    desc: 'Cadence de tir +25% et vitesse de déplacement +12%.'
  },
  {
    id: 'crit', name: 'Refrain Critique', icon: '🎯', rarity: 'rare',
    desc: '30% de chance d’infliger un coup critique (x2 dégâts) !'
  },
  {
    id: 'fever', name: 'Harmonie Encore', icon: '🌟', rarity: 'rare',
    desc: 'La jauge ENCORE FEVER se charge 40% plus vite et dure +2 secondes.'
  },
  {
    id: 'heal', name: 'Rappel Vital', icon: '💖', rarity: 'rare',
    desc: 'Restaure +2 PV immédiatement et augmente tes PV max de +1 !'
  }
];

window.CHAPTERS = [
  {
    id: 0,
    city: 'Séoul',
    subtitle: 'Wagon 1 • Neige de Minuit',
    palette: ['#13092e', '#2e1065', '#f472b6'],
    floorColor: '#110826',
    accent: '#f472b6',
    weather: 'snow',
    special: 'normal',
    pillars: [{ x: 260, y: 200, w: 54, h: 54 }, { x: 646, y: 290, w: 54, h: 54 }],
    waves: [
      { count: 7, types: ['wisp', 'charger'] },
      { count: 10, types: ['wisp', 'charger', 'shooter'] }
    ],
    boss: { name: 'CHEF D’OMBRE (SÉOUL)', hp: 28, speed: 1.9, color: '#f472b6', pattern: 'burst' }
  },
  {
    id: 1,
    city: 'Tokyo',
    subtitle: 'Wagon 2 • Miroirs Néon',
    palette: ['#170924', '#5c2808', '#fbbf24'],
    floorColor: '#140a21',
    accent: '#fbbf24',
    weather: 'rain',
    special: 'normal',
    pillars: [
      { x: 240, y: 170, w: 46, h: 80 },
      { x: 674, y: 170, w: 46, h: 80 },
      { x: 450, y: 310, w: 60, h: 46 }
    ],
    waves: [
      { count: 9, types: ['shooter', 'charger', 'wisp'] },
      { count: 12, types: ['shooter', 'charger', 'tank'] }
    ],
    boss: { name: 'PRISME BRISÉ (TOKYO)', hp: 40, speed: 2.1, color: '#fbbf24', pattern: 'spiral' }
  },
  {
    id: 2,
    city: 'Paris',
    subtitle: 'Wagon 3 • Studio Rythmique',
    palette: ['#0a132c', '#1e1b6b', '#38bdf8'],
    floorColor: '#0c1229',
    accent: '#38bdf8',
    weather: 'stars',
    special: 'rhythm_zone', // Glowing center dancefloor boosts fire rate +35%!
    pillars: [{ x: 210, y: 240, w: 48, h: 64 }, { x: 702, y: 240, w: 48, h: 64 }],
    waves: [
      { count: 11, types: ['wisp', 'shooter', 'charger'] },
      { count: 14, types: ['shooter', 'tank', 'charger'] }
    ],
    boss: { name: 'DISSONANCE (PARIS)', hp: 52, speed: 2.3, color: '#38bdf8', pattern: 'cross' }
  },
  {
    id: 3,
    city: 'Londres',
    subtitle: 'Wagon 4 • Hall des Ombres',
    palette: ['#120829', '#4a126e', '#e879f9'],
    floorColor: '#0e0720',
    accent: '#e879f9',
    weather: 'rain',
    special: 'spotlight', // Dramatic dark arena illuminated around player & boss!
    pillars: [
      { x: 300, y: 165, w: 50, h: 50 },
      { x: 610, y: 165, w: 50, h: 50 },
      { x: 300, y: 335, w: 50, h: 50 },
      { x: 610, y: 335, w: 50, h: 50 }
    ],
    waves: [
      { count: 12, types: ['charger', 'shooter', 'tank'] },
      { count: 15, types: ['wisp', 'charger', 'shooter', 'tank'] }
    ],
    boss: { name: 'FANTÔME DE WEMBLEY', hp: 64, speed: 2.5, color: '#e879f9', pattern: 'dash' }
  },
  {
    id: 4,
    city: 'Mikrokosmos',
    subtitle: 'Locomotive Finale • Stade 00:00',
    palette: ['#09031c', '#581c87', '#c084fc'],
    floorColor: '#0b051f',
    accent: '#c084fc',
    weather: 'stars',
    special: 'finale',
    pillars: [{ x: 250, y: 250, w: 44, h: 44 }, { x: 666, y: 250, w: 44, h: 44 }],
    waves: [
      { count: 14, types: ['charger', 'shooter', 'tank'] }
    ],
    boss: { name: 'L’ÉCLIPSE DU SILENCE', hp: 85, speed: 2.4, color: '#c084fc', pattern: 'eclipse' }
  }
];
