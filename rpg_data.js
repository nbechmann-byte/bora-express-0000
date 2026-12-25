// STARLIGHT SPIRITS — 2.5D Isometric Pokémon-Like RPG Data

window.TYPE_CHART = {
  Cosmique: { strong: ['Ombre', 'Rap'], color: '#c084fc' },
  Électro:  { strong: ['Pop', 'Cosmique'], color: '#38bdf8' },
  Pop:      { strong: ['Ballade', 'Ombre'], color: '#f472b6' },
  Ballade:  { strong: ['Rap', 'Électro'], color: '#34d399' },
  Rap:      { strong: ['Électro', 'Pop'], color: '#fbbf24' },
  Ombre:    { strong: ['Ballade', 'Cosmique'], color: '#fb7185' }
};

window.getTypeMult = function (moveType, defenderType) {
  const info = window.TYPE_CHART[moveType];
  if (info && info.strong.includes(defenderType)) return 1.5;
  const rev = window.TYPE_CHART[defenderType];
  if (rev && rev.strong.includes(moveType)) return 0.75;
  return 1.0;
};

window.SPIRIT_SPECIES = {
  whale: {
    id: 'whale', name: 'Baleine 52 Hz', evoName: 'Léviathan Mikrokosmos',
    type: 'Cosmique', icon: '🐋', evoIcon: '🐳', color: '#c084fc',
    baseHp: 28, baseAtk: 10, baseDef: 9,
    moves: [
      { name: 'Onde 52 Hz', type: 'Cosmique', power: 11, desc: 'Chant cosmique profond' },
      { name: 'Pluie d’Étoiles', type: 'Pop', power: 10, desc: 'Déclenche un Accord Duo Pop' },
      { name: 'Refuge Stellaire', type: 'Ballade', power: 0, heal: 12, desc: 'Soigne 12 PV' }
    ]
  },
  fox: {
    id: 'fox', name: 'Renard Néon', evoName: 'Kitsune Cyber-Pop',
    type: 'Électro', icon: '🦊', evoIcon: '⚡', color: '#38bdf8',
    baseHp: 24, baseAtk: 12, baseDef: 7,
    moves: [
      { name: 'Éclair Synthé', type: 'Électro', power: 12, desc: 'Décharge néon rapide' },
      { name: 'Flow Nocturne', type: 'Rap', power: 10, desc: 'Combo rapide de type Rap' },
      { name: 'Laser Prisme', type: 'Cosmique', power: 13, desc: 'Puissant faisceau stellaire' }
    ]
  },
  smeraldo: {
    id: 'smeraldo', name: 'Esprit Smeraldo', evoName: 'Reine Smeraldo',
    type: 'Ballade', icon: '🌸', evoIcon: '🌺', color: '#f472b6',
    baseHp: 30, baseAtk: 9, baseDef: 10,
    moves: [
      { name: 'Pétales d’Avril', type: 'Ballade', power: 11, desc: 'Mélodie apaisante mais vive' },
      { name: 'Parfum Borahae', type: 'Pop', power: 10, desc: 'Attaque lumineuse Pop' },
      { name: 'Fleur de Soin', type: 'Ballade', power: 0, heal: 15, desc: 'Restaure 15 PV' }
    ]
  },
  cat: {
    id: 'cat', name: 'Chat Synthé', evoName: 'Maestro Félin',
    type: 'Pop', icon: '🐱', evoIcon: '🦁', color: '#fbbf24',
    baseHp: 25, baseAtk: 11, baseDef: 8,
    moves: [
      { name: 'Griffe Tempo', type: 'Pop', power: 11, desc: 'Frappe en rythme' },
      { name: 'Solo Clavier', type: 'Électro', power: 12, desc: 'Accord électrique précis' },
      { name: 'Ronron Harmonie', type: 'Ballade', power: 0, heal: 10, desc: 'Soigne 10 PV' }
    ]
  },
  wolf: {
    id: 'wolf', name: 'Loup Bassline', evoName: 'Alpha Mic-Drop',
    type: 'Rap', icon: '🐺', evoIcon: '🎤', color: '#f59e0b',
    baseHp: 27, baseAtk: 13, baseDef: 8,
    moves: [
      { name: 'Mic-Drop', type: 'Rap', power: 14, desc: 'Onde de choc dévastatrice' },
      { name: 'Crocs d’Ombre', type: 'Ombre', power: 11, desc: 'Attaque nocturne furtive' },
      { name: 'Basse Sismique', type: 'Électro', power: 12, desc: 'Vibration surpuissante' }
    ]
  },
  phoenix: {
    id: 'phoenix', name: 'Phénix Doré', evoName: 'Ailes d’Or Wings',
    type: 'Pop', icon: '🦅', evoIcon: '🔥', color: '#fbbf24',
    baseHp: 29, baseAtk: 13, baseDef: 9,
    moves: [
      { name: 'Envol Doré', type: 'Pop', power: 13, desc: 'Flamme de scène éclatante' },
      { name: 'Comète Finale', type: 'Cosmique', power: 14, desc: 'Frappe cosmique intense' },
      { name: 'Chant Renaissance', type: 'Ballade', power: 0, heal: 14, desc: 'Restaure 14 PV' }
    ]
  },
  owl: {
    id: 'owl', name: 'Hibou Minuit', evoName: 'Spectre 00:00',
    type: 'Ombre', icon: '🦉', evoIcon: '🌙', color: '#fb7185',
    baseHp: 26, baseAtk: 12, baseDef: 9,
    moves: [
      { name: 'Écho 00:00', type: 'Ombre', power: 13, desc: 'Frappe de minuit pile' },
      { name: 'Regard Lunaire', type: 'Cosmique', power: 12, desc: 'Rayon argenté perçant' },
      { name: 'Silence Glacial', type: 'Ballade', power: 11, desc: 'Onde mélancolique' }
    ]
  },
  dragon: {
    id: 'dragon', name: 'Dragon Starlight', evoName: 'Empereur Bora',
    type: 'Cosmique', icon: '🐉', evoIcon: '👑', color: '#a855f7',
    baseHp: 34, baseAtk: 14, baseDef: 11,
    moves: [
      { name: 'Souffle Galactique', type: 'Cosmique', power: 15, desc: 'Énergie d’une galaxie entière' },
      { name: 'Tonnerre de Stade', type: 'Électro', power: 13, desc: 'Foudre scénique' },
      { name: 'Cœur Immortel', type: 'Ballade', power: 0, heal: 16, desc: 'Restaure 16 PV' }
    ]
  }
};

window.RPG_SHOP = {
  outfits: [
    { id: 'out_violet', name: 'Streetwear Bora', desc: 'Veste violette de tournée.', price: 0, icon: '🧥', jacket: '#a855f7', accent: '#f472b6' },
    { id: 'out_seoul', name: 'Idol Pastel Séoul', desc: 'Style chic rose & crème.', price: 140, icon: '🎀', jacket: '#ec4899', accent: '#fde68a' },
    { id: 'out_wings', name: 'Gala Doré Wings', desc: 'Costume de scène brodé or.', price: 260, icon: '👑', jacket: '#f59e0b', accent: '#fef3c7' },
    { id: 'out_cyber', name: 'Cyber-Néon Tokyo', desc: 'Veste holographique cyan.', price: 380, icon: '🕶️', jacket: '#06b6d4', accent: '#e879f9' }
  ],
  hairs: [
    { id: 'hair_dark', name: 'Minuit', desc: 'Cheveux bleu nuit.', price: 0, icon: '🌑', color: '#1e1b4b' },
    { id: 'hair_silver', name: 'Argent Lunaire', desc: 'Reflets argentés célestes.', price: 120, icon: '🌕', color: '#e2e8f0' },
    { id: 'hair_pink', name: 'Cerisier', desc: 'Rose pastel printanier.', price: 160, icon: '🌸', color: '#f472b6' },
    { id: 'hair_purple', name: 'Borahae', desc: 'Violet lumineux signature.', price: 220, icon: '💜', color: '#c084fc' }
  ],
  skins: [
    { id: 'skin_none', name: 'Apparence Naturelle', desc: 'Couleurs d’origine de tes Esprits.', price: 0, icon: '✨', aura: null },
    { id: 'skin_gold', name: 'Aura Gala Doré', desc: 'Tous tes Esprits brillent d’un halo doré !', price: 280, icon: '🌟', aura: '#fbbf24' },
    { id: 'skin_prism', name: 'Aura Prisme Néon', desc: 'Halo cyber cyan & magenta sur tes Esprits.', price: 420, icon: '💎', aura: '#38bdf8' }
  ],
  items: [
    { id: 'item_potion', name: 'Potion d’Harmonie', desc: 'Restaure +25 PV en combat.', price: 40, icon: '💖', consumable: 'potions' },
    { id: 'item_sync', name: 'Cristal Synchro+', desc: 'Agrandit la zone de capture !', price: 60, icon: '🎵', consumable: 'syncBoosts' }
  ]
};

window.QUESTS = [
  { id: 'q_capture', title: 'Premier Lien Musical', desc: 'Capture au moins 1 Esprit sauvage dans le parc de Séoul.', reward: 100 },
  { id: 'q_seoul_badge', title: 'Badge de Séoul', desc: 'Défie et bats SORA, la Championne de l’Arène de Séoul.', reward: 200 },
  { id: 'q_tokyo_trip', title: 'En Route vers Tokyo', desc: 'Prends le Bora-Express sur le quai de Séoul pour rejoindre Tokyo.', reward: 120 },
  { id: 'q_tokyo_badge', title: 'Badge de Tokyo', desc: 'Bats KENJI, le Champion de l’Arène Néon de Tokyo !', reward: 300 }
];

// 2 Isometric 2.5D City Maps (11x11 grids)
window.ZONES = {
  seoul: {
    id: 'seoul',
    name: 'Séoul • Place Nocturne',
    skyTop: '#0b0622',
    skyBot: '#21104a',
    tileA: '#1d153b',
    tileB: '#231945',
    parkTile: '#14293a',
    pathTile: '#2d2354',
    accent: '#f472b6',
    weather: 'petals',
    size: 11,
    spawn: { x: 5, y: 8 },
    // Buildings (extruded 2.5D diorama blocks!)
    buildings: [
      { x: 1, y: 1, w: 2, h: 2, height: 54, wall: '#311b5e', roof: '#c084fc', label: '☕ Café Starlight', interact: 'heal' },
      { x: 4, y: 0, w: 3, h: 1, height: 42, wall: '#3b1764', roof: '#a855f7', label: '🚆 Quai Bora-Express', interact: 'train_tokyo' },
      { x: 8, y: 1, w: 2, h: 2, height: 64, wall: '#4a154b', roof: '#f472b6', label: '🏟️ Arène de Séoul', interact: 'arena_seoul' },
      { x: 1, y: 7, w: 2, h: 2, height: 46, wall: '#1e2959', roof: '#fbbf24', label: '🛍️ Boutique Mode', interact: 'shop' }
    ],
    props: [
      { x: 5, y: 5, type: 'fountain' },
      { x: 3, y: 4, type: 'tree' },
      { x: 7, y: 4, type: 'tree' },
      { x: 8, y: 7, type: 'tree' },
      { x: 4, y: 8, type: 'lamp' },
      { x: 7, y: 6, type: 'lamp' },
      { x: 3, y: 2, type: 'heal_pillar', interact: 'heal' }
    ],
    npcs: [
      {
        id: 'npc_minji', x: 3, y: 6, icon: '🎀', name: 'MIN-JI (HABITANTE)',
        text: "Bienvenue à Séoul ! Les Esprits Musicaux se promènent librement dans le parc. Approche-les pour les synchroniser, puis va défier SORA à l'Arène !"
      },
      {
        id: 'npc_joon', x: 6, y: 7, icon: '🎸', name: 'JOON (MUSICIEN)',
        text: "Astuce de pro : en combat, si tu utilises une attaque d'un type différent du tour précédent, tu déclenches un ACCORD DUO (+30% de dégâts) !"
      }
    ],
    wildSpawns: [
      { species: 'fox', lvl: 2, x: 8, y: 5 },
      { species: 'smeraldo', lvl: 2, x: 6, y: 3 },
      { species: 'cat', lvl: 3, x: 9, y: 8 },
      { species: 'owl', lvl: 3, x: 4, y: 3 }
    ],
    champion: {
      id: 'champ_seoul',
      name: 'SORA — Championne de Séoul',
      badge: 'Badge de Séoul',
      intro: "« Montre-moi l'harmonie de ton équipe ! Si tu me bats, le quai du Bora-Express vers Tokyo s'ouvrira ! »",
      team: [
        { species: 'smeraldo', lvl: 3 },
        { species: 'fox', lvl: 4 }
      ]
    }
  },
  tokyo: {
    id: 'tokyo',
    name: 'Tokyo • Sanctuaire Néon',
    skyTop: '#08051c',
    skyBot: '#2e1233',
    tileA: '#1c1230',
    tileB: '#24163d',
    parkTile: '#182538',
    pathTile: '#33204a',
    accent: '#fbbf24',
    weather: 'rain',
    size: 11,
    spawn: { x: 5, y: 2 },
    buildings: [
      { x: 4, y: 0, w: 3, h: 1, height: 42, wall: '#3b1764', roof: '#38bdf8', label: '🚆 Retour Séoul', interact: 'train_seoul' },
      { x: 8, y: 7, w: 2, h: 2, height: 68, wall: '#5c240a', roof: '#fbbf24', label: '🏟️ Arène de Tokyo', interact: 'arena_tokyo' },
      { x: 1, y: 2, w: 2, h: 2, height: 50, wall: '#1d2d50', roof: '#38bdf8', label: '☕ Café Néon', interact: 'heal' }
    ],
    props: [
      { x: 5, y: 5, type: 'fountain' },
      { x: 2, y: 6, type: 'tree' },
      { x: 7, y: 3, type: 'tree' },
      { x: 4, y: 7, type: 'lamp' },
      { x: 7, y: 6, type: 'lamp' },
      { x: 3, y: 3, type: 'heal_pillar', interact: 'heal' }
    ],
    npcs: [
      {
        id: 'npc_haru', x: 4, y: 4, icon: '🕶️', name: 'HARU (STYLISTE TOKYO)',
        text: "Tokyo regorge d'Esprits rares comme le Phénix Doré et le Dragon Starlight ! N'oublie pas que tes Esprits évoluent dès le Niveau 5 !"
      }
    ],
    wildSpawns: [
      { species: 'wolf', lvl: 4, x: 2, y: 8 },
      { species: 'phoenix', lvl: 5, x: 8, y: 4 },
      { species: 'dragon', lvl: 5, x: 6, y: 8 },
      { species: 'fox', lvl: 4, x: 3, y: 5 }
    ],
    champion: {
      id: 'champ_tokyo',
      name: 'KENJI — Champion de Tokyo',
      badge: 'Badge de Tokyo',
      intro: "« Bienvenue à Tokyo ! Prépare-toi à affronter mon Phénix Doré et mon Dragon Starlight ! »",
      team: [
        { species: 'wolf', lvl: 5 },
        { species: 'phoenix', lvl: 6 }
      ]
    }
  }
};
