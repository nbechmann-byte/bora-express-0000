// STARLIGHT SPIRITS 3D — Full Pokémon-Scale Multi-District World & RPG Data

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
  { id: 'q_capture', title: 'Premier Lien Musical', desc: 'Capture au moins 1 Esprit sauvage dans le Parc des Cerisiers.', reward: 100 },
  { id: 'q_river', title: 'Traversée de la Rivière Han', desc: 'Explore la rive Est de Séoul en traversant un pont en bois.', reward: 90 },
  { id: 'q_seoul_badge', title: 'Badge de Séoul', desc: 'Rejoins l’Esplanade Nord-Est et bats SORA à l’Arène de Séoul.', reward: 220 },
  { id: 'q_tokyo_trip', title: 'En Route vers Tokyo', desc: 'Prends le Bora-Express à la Gare Centrale (Nord-Ouest) vers Tokyo.', reward: 140 },
  { id: 'q_tokyo_badge', title: 'Badge de Tokyo', desc: 'Bats KENJI, le Champion de l’Arène Néon de Tokyo !', reward: 320 }
];

// =========================================================================
// POKÉMON-SCALE SEAMLESS 3D REGIONS (48x48 SEOUL & 36x36 TOKYO)
// =========================================================================
window.ZONES = {
  seoul: {
    id: 'seoul',
    name: 'Séoul • Région Nocturne',
    size: 48,
    spawn: { x: 14, y: 34 },
    // Distinct Districts shown dynamically in HUD as you walk!
    districts: [
      { name: 'RUE DU CAFÉ', x1: 0, y1: 26, x2: 24, y2: 48 },
      { name: 'PARC DES CERISIERS', x1: 12, y1: 14, x2: 31, y2: 30 },
      { name: 'RIVIÈRE HAN', x1: 31, y1: 12, x2: 48, y2: 48 },
      { name: 'GARE & QUARTIER NÉON', x1: 0, y1: 0, x2: 24, y2: 26 },
      { name: 'ESPLANADE DE L’ARÈNE', x1: 24, y1: 0, x2: 48, y2: 14 }
    ],
    // River running north-south on East side (with 2 walkable wooden bridges!)
    river: { x: 35, w: 3.4, bridges: [21, 37] },
    // Major paved avenues
    roads: [
      { x: 12, y: 2, w: 3.2, h: 44 }, // Main North-South Avenue
      { x: 2, y: 31, w: 42, h: 3.2 }, // South Boulevard (Café -> River)
      { x: 12, y: 12, w: 32, h: 3.0 } // North Boulevard (Station -> Arena)
    ],
    // Lush park lawns
    parks: [
      { x: 17, y: 17, w: 14, h: 12 }, // Central Cherry Blossom Park
      { x: 39, y: 16, w: 7, h: 27 }   // Eastern Han Riverside Meadow
    ],
    // Rich varied 3D buildings across all 5 districts
    buildings: [
      // South-West: Café & Shopping Street
      { x: 5, y: 35, w: 4, h: 3.2, style: 'cafe', label: '☕ Café Starlight', interact: 'heal' },
      { x: 5, y: 24, w: 3.8, h: 3.0, style: 'hanok', label: '🛍️ Boutique Mode', interact: 'shop' },
      { x: 17, y: 36, w: 3.6, h: 3.0, style: 'studio', label: '🎧 Studio Bora', interact: 'heal' },
      { x: 24, y: 36, w: 3.6, h: 2.8, style: 'hanok', label: '🏮 Maison Hanok' },
      { x: 5, y: 41, w: 3.8, h: 2.8, style: 'brick', label: '🥐 Boulangerie' },
      // North-West: Station & Cyber-Neon Alley
      { x: 4, y: 5, w: 5.5, h: 3.2, style: 'station', label: '🚆 Gare Bora-Express', interact: 'train_tokyo' },
      { x: 4, y: 15, w: 4.0, h: 3.0, style: 'neon', label: '🕹️ Arcade Néon' },
      { x: 17, y: 5, w: 3.8, h: 2.8, style: 'neon', label: '💿 Disquaire 52Hz' },
      // North-East: Grand Seoul Arena Esplanade
      { x: 36, y: 4, w: 6.2, h: 4.5, style: 'arena', label: '🏟️ Arène de Séoul', interact: 'arena_seoul' },
      // East Riverside Tea House
      { x: 41, y: 28, w: 3.6, h: 3.0, style: 'hanok', label: '🍵 Pavillon Han', interact: 'heal' }
    ],
    props: [
      // Central Park Fountain & Trees
      { x: 24, y: 23, type: 'fountain' },
      { x: 19, y: 19, type: 'tree' }, { x: 28, y: 19, type: 'tree' },
      { x: 19, y: 27, type: 'tree' }, { x: 28, y: 27, type: 'tree' },
      { x: 24, y: 18, type: 'tree' }, { x: 24, y: 28, type: 'tree' },
      // Street & Café Sakura trees
      { x: 10, y: 39, type: 'tree' }, { x: 21, y: 41, type: 'tree' },
      { x: 10, y: 19, type: 'tree' }, { x: 30, y: 7, type: 'tree' },
      // Eastern Riverside Grove
      { x: 41, y: 19, type: 'tree' }, { x: 43, y: 24, type: 'tree' },
      { x: 41, y: 35, type: 'tree' }, { x: 44, y: 40, type: 'tree' },
      // Benches
      { x: 21.5, y: 22.5, type: 'bench' }, { x: 26.5, y: 22.5, type: 'bench' },
      { x: 15.5, y: 34, type: 'bench' }, { x: 39.5, y: 21, type: 'bench' },
      // Warm Streetlamps along avenues
      { x: 10.5, y: 34, type: 'lamp' }, { x: 15.5, y: 30, type: 'lamp' },
      { x: 10.5, y: 22, type: 'lamp' }, { x: 10.5, y: 11, type: 'lamp' },
      { x: 24, y: 11, type: 'lamp' }, { x: 33, y: 11, type: 'lamp' },
      { x: 33, y: 21, type: 'lamp' }, { x: 33, y: 37, type: 'lamp' },
      { x: 29, y: 30, type: 'lamp' },
      // Heal Pillars
      { x: 10, y: 36, type: 'heal_pillar', interact: 'heal' },
      { x: 33, y: 8, type: 'heal_pillar', interact: 'heal' }
    ],
    npcs: [
      { id: 'npc_minji', x: 11, y: 33, icon: '🎀', name: 'MIN-JI (GUIDE)',
        text: "Bienvenue à Séoul ! Utilise SHIFT pour sprinter et la molette pour zoomer. Explore le Parc des Cerisiers à l'Est, traverse la Rivière Han, puis monte vers l'Arène au Nord-Est !" },
      { id: 'npc_joon', x: 21, y: 25, icon: '🎸', name: 'JOON (MUSICIEN)',
        text: "Dans ce grand parc, chaque quartier attire des Esprits différents : Smeraldo et Chat Synthé ici, Renards Néon près du quartier Nord, et des Esprits rares de l'autre côté de la rivière !" },
      { id: 'npc_yuna', x: 32, y: 22, icon: '🌉', name: 'YUNA (RIVIÈRE HAN)',
        text: "Traverse le pont en bois ! Des Loups Bassline et des Baleines 52 Hz apparaissent sur la prairie de la rive Est." },
      { id: 'npc_kai', x: 32, y: 10, icon: '🏟️', name: 'KAI (FAN DE SCÈNE)',
        text: "SORA, la Championne de Séoul, t'attend juste là dans le grand stade ! Pense à soigner ton équipe à la borne verte avant d'entrer." }
    ],
    wildSpawns: [
      // Central Park (Low lvl 2-3)
      { species: 'smeraldo', lvl: 2, x: 21, y: 20 },
      { species: 'cat', lvl: 2, x: 27, y: 25 },
      { species: 'smeraldo', lvl: 3, x: 26, y: 20 },
      { species: 'cat', lvl: 3, x: 20, y: 26 },
      // North-West Neon Alley (Mid lvl 3-4)
      { species: 'fox', lvl: 3, x: 9, y: 16 },
      { species: 'owl', lvl: 3, x: 19, y: 10 },
      { species: 'fox', lvl: 4, x: 8, y: 10 },
      // East Han Riverside Meadow (Strong lvl 4-5)
      { species: 'wolf', lvl: 4, x: 42, y: 22 },
      { species: 'whale', lvl: 4, x: 41, y: 33 },
      { species: 'owl', lvl: 4, x: 43, y: 39 },
      { species: 'phoenix', lvl: 5, x: 44, y: 18 }
    ],
    champion: {
      id: 'champ_seoul',
      name: 'SORA — Championne de Séoul',
      badge: 'Badge de Séoul',
      intro: "« Bravo d'avoir traversé Séoul ! Montre-moi la puissance de tes Accords Duo pour gagner le Badge de Séoul et ouvrir le Bora-Express vers Tokyo ! »",
      team: [
        { species: 'smeraldo', lvl: 4 },
        { species: 'fox', lvl: 5 }
      ]
    }
  },

  tokyo: {
    id: 'tokyo',
    name: 'Tokyo • Sanctuaire Néon',
    size: 36,
    spawn: { x: 10, y: 9 },
    districts: [
      { name: 'GARE DE TOKYO', x1: 0, y1: 0, x2: 20, y2: 14 },
      { name: 'RUE SHIBUYA NÉON', x1: 0, y1: 14, x2: 20, y2: 36 },
      { name: 'SANCTUAIRE SAKURA', x1: 20, y1: 0, x2: 36, y2: 36 }
    ],
    river: { x: 20, w: 3.0, bridges: [12, 26] },
    roads: [
      { x: 10, y: 4, w: 3.2, h: 28 },
      { x: 4, y: 12, w: 28, h: 3.0 },
      { x: 4, y: 26, w: 28, h: 3.0 }
    ],
    parks: [
      { x: 24, y: 6, w: 10, h: 17 }
    ],
    buildings: [
      { x: 4, y: 4, w: 5.2, h: 3.0, style: 'station', label: '🚆 Retour Séoul', interact: 'train_seoul' },
      { x: 4, y: 17, w: 4.0, h: 3.0, style: 'cafe', label: '☕ Café Néon', interact: 'heal' },
      { x: 4, y: 29, w: 4.0, h: 3.0, style: 'neon', label: '🛍️ Boutique Shibuya', interact: 'shop' },
      { x: 14, y: 18, w: 3.6, h: 2.8, style: 'neon', label: '🎤 Karaoké Starlight' },
      { x: 26, y: 28, w: 6.0, h: 4.2, style: 'arena', label: '🏟️ Arène de Tokyo', interact: 'arena_tokyo' }
    ],
    props: [
      { x: 29, y: 14, type: 'fountain' },
      { x: 26, y: 9, type: 'tree' }, { x: 32, y: 9, type: 'tree' },
      { x: 26, y: 19, type: 'tree' }, { x: 32, y: 19, type: 'tree' },
      { x: 15, y: 29, type: 'tree' },
      { x: 9, y: 12, type: 'lamp' }, { x: 9, y: 25, type: 'lamp' },
      { x: 18, y: 12, type: 'lamp' }, { x: 24, y: 26, type: 'lamp' },
      { x: 24, y: 24, type: 'heal_pillar', interact: 'heal' }
    ],
    npcs: [
      { id: 'npc_haru', x: 12, y: 14, icon: '🕶️', name: 'HARU (STYLISTE TOKYO)',
        text: "Bienvenue à Tokyo ! Traverse les ponts vers le Sanctuaire Sakura à l'Est pour capturer des Phénix Dorés et des Dragons Starlight !" }
    ],
    wildSpawns: [
      { species: 'wolf', lvl: 5, x: 15, y: 23 },
      { species: 'fox', lvl: 5, x: 8, y: 22 },
      { species: 'phoenix', lvl: 6, x: 27, y: 11 },
      { species: 'dragon', lvl: 6, x: 31, y: 17 },
      { species: 'owl', lvl: 5, x: 28, y: 21 }
    ],
    champion: {
      id: 'champ_tokyo',
      name: 'KENJI — Champion de Tokyo',
      badge: 'Badge de Tokyo',
      intro: "« Tu as atteint le sommet de Tokyo ! Prépare-toi à affronter mon équipe légendaire ! »",
      team: [
        { species: 'wolf', lvl: 6 },
        { species: 'phoenix', lvl: 7 },
        { species: 'dragon', lvl: 7 }
      ]
    }
  }
};
