// BORA-EXPRESS : STARLIGHT TOUR — 60fps Top-Down Roguelite Action-Musical Engine

(() => {
  const SAVE_KEY = 'bora_starlight_roguelite_v1';
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const VW = canvas.width;  // 960
  const VH = canvas.height; // 540
  const ARENA = { x1: 54, y1: 82, x2: 906, y2: 492 };

  // DOM References
  const el = {
    hudGems: document.getElementById('hud-gems'),
    hudBest: document.getElementById('hud-best'),
    shopGems: document.getElementById('shop-gems'),
    workshopGems: document.getElementById('workshop-gems'),
    btnOpenShop: document.getElementById('btn-open-shop'),
    btnOpenWorkshop: document.getElementById('btn-open-workshop'),
    btnTitleShop: document.getElementById('btn-title-shop'),
    btnTitleWorkshop: document.getElementById('btn-title-workshop'),
    btnEndShop: document.getElementById('btn-end-shop'),
    btnEndWorkshop: document.getElementById('btn-end-workshop'),
    btnCloseShop: document.getElementById('btn-close-shop'),
    btnCloseWorkshop: document.getElementById('btn-close-workshop'),
    btnDemoGems: document.getElementById('btn-demo-gems'),
    btnAutoaim: document.getElementById('btn-autoaim'),
    btnSound: document.getElementById('btn-sound'),
    btnPause: document.getElementById('btn-pause'),
    btnStartRun: document.getElementById('btn-start-run'),
    btnResume: document.getElementById('btn-resume'),
    btnQuitRun: document.getElementById('btn-quit-run'),
    btnRetry: document.getElementById('btn-retry'),
    screenTitle: document.getElementById('screen-title'),
    screenDraft: document.getElementById('screen-draft'),
    screenShop: document.getElementById('screen-shop'),
    screenWorkshop: document.getElementById('screen-workshop'),
    screenPause: document.getElementById('screen-pause'),
    screenEnd: document.getElementById('screen-end'),
    draftHeading: document.getElementById('draft-heading'),
    draftSub: document.getElementById('draft-sub'),
    draftCards: document.getElementById('draft-cards'),
    shopTabs: document.getElementById('shop-tabs'),
    shopGrid: document.getElementById('shop-grid'),
    workshopGrid: document.getElementById('workshop-grid'),
    pauseBuild: document.getElementById('pause-build'),
    endTag: document.getElementById('end-tag'),
    endTitle: document.getElementById('end-title'),
    endSub: document.getElementById('end-sub'),
    endScore: document.getElementById('end-score'),
    endGems: document.getElementById('end-gems'),
    endRank: document.getElementById('end-rank'),
    joyZone: document.getElementById('joy-zone'),
    joyKnob: document.getElementById('joy-knob'),
    tDash: document.getElementById('t-dash'),
    tFever: document.getElementById('t-fever')
  };

  // Persistent Player Profile (Cosmetics + Permanent Talents + Gems)
  const defaultProfile = () => ({
    gems: 120,
    bestScore: 0,
    owned: ['av_classic', 'wp_bomb', 'pet_none', 'tr_violet'],
    equipped: { avatars: 'av_classic', weapons: 'wp_bomb', pets: 'pet_none', trails: 'tr_violet' },
    talents: { hp: 0, dmg: 0, speed: 0, magnet: 0, greed: 0 }
  });

  let profile = defaultProfile();
  function loadProfile() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        profile = {
          ...defaultProfile(),
          ...parsed,
          equipped: { ...defaultProfile().equipped, ...(parsed.equipped || {}) },
          talents: { ...defaultProfile().talents, ...(parsed.talents || {}) }
        };
      }
    } catch (_) {}
  }
  function saveProfile() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(profile)); } catch (_) {}
    refreshCurrencyHUD();
  }
  function refreshCurrencyHUD() {
    el.hudGems.textContent = String(profile.gems);
    el.hudBest.textContent = String(profile.bestScore);
    el.shopGems.textContent = String(profile.gems);
    el.workshopGems.textContent = String(profile.gems);
  }

  function getEquipped(cat) {
    const id = profile.equipped[cat];
    return window.SHOP_ITEMS[cat].find((x) => x.id === id) || window.SHOP_ITEMS[cat][0];
  }

  // Runtime State
  let mode = 'title'; // 'title' | 'playing' | 'draft' | 'paused' | 'end'
  let autoAim = true;
  let chapterIdx = 0;
  let waveIdx = 0; // 0..waves.length-1, then boss!
  let bossPhase = false;
  let chapter = window.CHAPTERS[0];
  let tick = 0;
  let shake = 0;
  let slowMo = 0;
  let runScore = 0;
  let runGems = 0;
  let combo = 0;
  let comboTimer = 0;
  let bannerText = '';
  let bannerTimer = 0;
  let feverGauge = 0; // 0..100
  let feverTimer = 0;
  let meteorTimer = 0;

  // Run Build (Accumulated Roguelite Cards)
  let build = {};

  // Entities
  const player = {
    x: 480, y: 290, r: 15,
    vx: 0, vy: 0,
    aimAngle: 0,
    hp: 5, maxHp: 5,
    invuln: 0,
    dashTimer: 0,
    dashCooldown: 0,
    dashVx: 0, dashVy: 0,
    fireCooldown: 0,
    orbitAngle: 0
  };
  const pet = { x: 440, y: 290 };

  let enemies = [];
  let bullets = [];
  let enemyBullets = [];
  let gems = [];
  let particles = [];
  let lightnings = [];
  let popups = [];
  let shockwaves = [];
  let boss = null;

  // Inputs
  const keys = {};
  const mouse = { x: 480, y: 270, down: false };
  const joy = { active: false, dx: 0, dy: 0 };

  // Background stars
  const bgStars = Array.from({ length: 70 }, () => ({
    x: Math.random() * VW,
    y: Math.random() * VH,
    r: 0.7 + Math.random() * 1.5,
    spd: 1.5 + Math.random() * 2.5
  }));

  // --- Helpers ---
  function spawnParticles(x, y, color, count = 10, spd = 3.2) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 0.6 + Math.random() * spd;
      particles.push({
        x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
        r: 2 + Math.random() * 2.8, color,
        life: 18 + Math.random() * 16, maxLife: 34
      });
    }
  }

  function addPopup(x, y, text, color = '#fde68a', size = 14) {
    popups.push({ x, y, text, color, size, life: 36 });
  }

  function showBanner(text, dur = 115) {
    bannerText = text;
    bannerTimer = dur;
  }

  function clampToArena(ent, pad = 16) {
    ent.x = Math.max(ARENA.x1 + pad, Math.min(ARENA.x2 - pad, ent.x));
    ent.y = Math.max(ARENA.y1 + pad, Math.min(ARENA.y2 - pad, ent.y));
    // Push out of chapter pillars
    for (const p of chapter.pillars) {
      const cx = Math.max(p.x, Math.min(ent.x, p.x + p.w));
      const cy = Math.max(p.y, Math.min(ent.y, p.y + p.h));
      const dx = ent.x - cx;
      const dy = ent.y - cy;
      const d = Math.hypot(dx, dy);
      if (d < pad) {
        if (d === 0) ent.y = p.y - pad;
        else {
          ent.x = cx + (dx / d) * pad;
          ent.y = cy + (dy / d) * pad;
        }
      }
    }
  }

  function pointHitsPillar(x, y) {
    return chapter.pillars.some((p) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h);
  }

  // --- Run Lifecycle ---
  function startRun() {
    window.boraAudio.init();
    hideAllOverlays();
    mode = 'playing';
    chapterIdx = 0;
    waveIdx = 0;
    bossPhase = false;
    runScore = 0;
    runGems = 0;
    combo = 0;
    comboTimer = 0;
    feverGauge = 0;
    feverTimer = 0;
    build = {
      multishot: 0, orbit: 0, lightning: 0, bassdrop: 0,
      echo: 0, meteors: 0, tempo: 0, crit: 0, fever: 0, heal: 0
    };

    player.maxHp = 5 + profile.talents.hp;
    player.hp = player.maxHp;
    player.x = 480;
    player.y = 290;
    player.invuln = 30;
    player.dashCooldown = 0;
    player.dashTimer = 0;
    pet.x = 440;
    pet.y = 290;

    loadChapter(0);
  }

  function loadChapter(idx) {
    chapterIdx = idx;
    chapter = window.CHAPTERS[idx];
    waveIdx = 0;
    bossPhase = false;
    enemies = [];
    bullets = [];
    enemyBullets = [];
    gems = [];
    lightnings = [];
    shockwaves = [];
    boss = null;
    player.x = 480;
    player.y = 300;
    clampToArena(player, player.r);

    window.boraAudio.startMusic('normal');
    spawnWave();
    showBanner(`WAGON ${idx + 1} — ${chapter.city.toUpperCase()}`, 130);
  }

  function spawnWave() {
    const wDef = chapter.waves[waveIdx];
    const scale = 1 + chapterIdx * 0.25;
    for (let i = 0; i < wDef.count; i++) {
      const type = wDef.types[i % wDef.types.length];
      // Spawn along arena edges away from player
      let sx = 0, sy = 0;
      for (let tries = 0; tries < 10; tries++) {
        const edge = Math.floor(Math.random() * 4);
        if (edge === 0) { sx = ARENA.x1 + 30 + Math.random() * (ARENA.x2 - ARENA.x1 - 60); sy = ARENA.y1 + 26; }
        else if (edge === 1) { sx = ARENA.x1 + 30 + Math.random() * (ARENA.x2 - ARENA.x1 - 60); sy = ARENA.y2 - 26; }
        else if (edge === 2) { sx = ARENA.x1 + 26; sy = ARENA.y1 + 30 + Math.random() * (ARENA.y2 - ARENA.y1 - 60); }
        else { sx = ARENA.x2 - 26; sy = ARENA.y1 + 30 + Math.random() * (ARENA.y2 - ARENA.y1 - 60); }
        if (Math.hypot(sx - player.x, sy - player.y) > 150) break;
      }

      const baseHp = type === 'tank' ? 7 : type === 'shooter' ? 3 : type === 'charger' ? 4 : 2;
      const spd = type === 'charger' ? 2.45 : type === 'tank' ? 1.15 : type === 'shooter' ? 1.4 : 1.85;
      enemies.push({
        x: sx, y: sy,
        r: type === 'tank' ? 21 : 14,
        type,
        hp: Math.round(baseHp * scale),
        maxHp: Math.round(baseHp * scale),
        speed: spd,
        shootTimer: 55 + Math.floor(Math.random() * 60),
        hurtFlash: 0
      });
    }
  }

  function spawnBoss() {
    bossPhase = true;
    const b = chapter.boss;
    boss = {
      x: 480, y: 155, r: 36,
      name: b.name,
      hp: b.hp, maxHp: b.hp,
      speed: b.speed,
      color: b.color,
      pattern: b.pattern,
      timer: 50,
      angle: 0,
      hurtFlash: 0
    };
    window.boraAudio.playBossWarn();
    window.boraAudio.startMusic('boss');
    showBanner(`⚠ BOSS : ${b.name} ⚠`, 140);
    shake = 10;
  }

  function openSkillDraft() {
    mode = 'draft';
    const pool = [...window.SKILL_CARDS].sort(() => Math.random() - 0.5).slice(0, 3);
    el.draftHeading.textContent = bossPhase
      ? `${chapter.city} Vaincu ! Choisis ton Pouvoir`
      : `Vague ${waveIdx + 1} Terminée — Amélioration`;
    el.draftSub.textContent = bossPhase && chapterIdx < window.CHAPTERS.length - 1
      ? `En route vers ${window.CHAPTERS[chapterIdx + 1].city} !`
      : 'Combine tes cartes pour créer des synergies puissantes :';

    el.draftCards.innerHTML = pool
      .map(
        (c) => `
      <button class="skill-card rarity-${c.rarity}" data-card="${c.id}">
        <span class="sc-rarity">${c.rarity.toUpperCase()}</span>
        <span class="sc-icon">${c.icon}</span>
        <span class="sc-name">${c.name}</span>
        <span class="sc-desc">${c.desc}</span>
      </button>
    `
      )
      .join('');

    el.draftCards.querySelectorAll('.skill-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.card;
        build[id] = (build[id] || 0) + 1;
        if (id === 'heal') {
          player.maxHp += 1;
          player.hp = Math.min(player.maxHp, player.hp + 2);
        }
        window.boraAudio.playCardPick();
        el.screenDraft.classList.add('hidden');
        mode = 'playing';

        if (bossPhase) {
          if (chapterIdx + 1 < window.CHAPTERS.length) {
            loadChapter(chapterIdx + 1);
          } else {
            endRun(true);
          }
        } else {
          waveIdx++;
          if (waveIdx < chapter.waves.length) {
            spawnWave();
            showBanner(`VAGUE ${waveIdx + 1} — PRÉPARE-TOI !`, 90);
          } else {
            spawnBoss();
          }
        }
      });
    });

    el.screenDraft.classList.remove('hidden');
  }

  function endRun(victory) {
    mode = 'end';
    window.boraAudio.stopMusic();
    if (victory) window.boraAudio.playVictory();
    else window.boraAudio.playHurt();

    const bonusMult = 1 + profile.talents.greed * 0.2;
    const earned = Math.round((runGems + (victory ? 160 : 25) + chapterIdx * 35) * bonusMult);
    profile.gems += earned;
    if (runScore > profile.bestScore) profile.bestScore = runScore;
    saveProfile();

    el.endTag.textContent = victory ? '✦ TOURNÉE MONDIALE SAUVÉE ✦' : 'FIN DE RUN';
    el.endTitle.textContent = victory ? 'STADE MIKROKOSMOS ILLUMINÉ !' : `Vaincu à ${chapter.city}`;
    el.endSub.textContent = victory
      ? 'Tu as vaincu les 5 Boss et offert un final légendaire ! Dépense tes gemmes dans la boutique ou l’atelier.'
      : 'Garde tes gemmes Starlight pour débloquer des avatars et renforcer tes talents permanents !';
    el.endScore.textContent = String(runScore);
    el.endGems.textContent = `+${earned} 💎`;
    el.endRank.textContent = victory ? 'S+' : runScore >= 4000 ? 'A' : runScore >= 1800 ? 'B' : 'C';
    el.screenEnd.classList.remove('hidden');
  }

  // --- Combat Actions ---
  function triggerDash() {
    if (mode !== 'playing' || player.dashCooldown > 0) return;
    let dx = 0, dy = 0;
    if (keys['arrowleft'] || keys['q'] || keys['a']) dx -= 1;
    if (keys['arrowright'] || keys['d']) dx += 1;
    if (keys['arrowup'] || keys['z'] || keys['w']) dy -= 1;
    if (keys['arrowdown'] || keys['s']) dy += 1;
    if (joy.active) { dx = joy.dx; dy = joy.dy; }
    if (dx === 0 && dy === 0) {
      dx = Math.cos(player.aimAngle);
      dy = Math.sin(player.aimAngle);
    }
    const len = Math.hypot(dx, dy) || 1;
    player.dashVx = (dx / len) * 11.5;
    player.dashVy = (dy / len) * 11.5;
    player.dashTimer = 11;
    player.invuln = Math.max(player.invuln, 15);
    player.dashCooldown = Math.max(20, 42 - profile.talents.speed * 4);
    window.boraAudio.playDash();

    // Perfect Dodge check (near enemy bullet!)
    const dodged = enemyBullets.some((b) => Math.hypot(b.x - player.x, b.y - player.y) < 48);
    if (dodged) {
      slowMo = 16;
      feverGauge = Math.min(100, feverGauge + 22);
      runScore += 200;
      window.boraAudio.playPerfectDodge();
      addPopup(player.x, player.y - 24, 'ESQUIVE PARFAITE!', '#38bdf8', 15);
    }

    // Bass Drop synergy
    if (build.bassdrop > 0) {
      const rad = 85 + build.bassdrop * 22;
      const dmg = (2 + build.bassdrop) * (1 + profile.talents.dmg * 0.15);
      shockwaves.push({ x: player.x, y: player.y, r: 10, maxR: rad, color: '#c084fc', life: 16 });
      enemies.forEach((e) => {
        if (Math.hypot(e.x - player.x, e.y - player.y) < rad + e.r) damageEnemy(e, dmg);
      });
      if (boss && Math.hypot(boss.x - player.x, boss.y - player.y) < rad + boss.r) damageBoss(dmg);
    }
  }

  function triggerFever() {
    if (mode !== 'playing' || feverGauge < 100 || feverTimer > 0) return;
    feverGauge = 0;
    feverTimer = 420 + (build.fever || 0) * 120; // 7s+
    shake = 10;
    window.boraAudio.playFever();
    window.boraAudio.startMusic('fever');
    showBanner('✦ ENCORE FEVER ACTIVÉ ! x2 SCORE ✦', 100);
    spawnParticles(player.x, player.y, '#fbbf24', 28, 5.5);
  }

  function firePlayerShot() {
    const wp = getEquipped('weapons');
    const inFever = feverTimer > 0;
    const count = 1 + (build.multishot || 0) + (inFever ? 1 : 0);
    const spread = 0.16;
    const baseDmg = (1 + profile.talents.dmg * 0.15) * (inFever ? 1.5 : 1);

    for (let i = 0; i < count; i++) {
      const off = (i - (count - 1) / 2) * spread;
      const ang = player.aimAngle + off;
      const isCrit = Math.random() < (build.crit || 0) * 0.3;
      bullets.push({
        x: player.x + Math.cos(ang) * 16,
        y: player.y + Math.sin(ang) * 16,
        vx: Math.cos(ang) * 10.5,
        vy: Math.sin(ang) * 10.5,
        r: isCrit ? 7.5 : 5.5,
        dmg: baseDmg * (isCrit ? 2 : 1),
        crit: isCrit,
        pierce: build.echo || 0,
        color: inFever ? '#fbbf24' : wp.color,
        core: wp.core,
        shape: wp.shape,
        life: 62
      });
    }
    window.boraAudio.playShoot();
  }

  function damageEnemy(e, dmg, isCrit = false) {
    e.hp -= dmg;
    e.hurtFlash = 8;
    addPopup(e.x, e.y - 14, isCrit ? `${Math.round(dmg * 10)}!` : `${Math.round(dmg * 10)}`, isCrit ? '#fbbf24' : '#f8fafc', isCrit ? 15 : 12);

    // Chain Lightning synergy
    if (build.lightning > 0 && Math.random() < 0.48) {
      const other = enemies.find((o) => o !== e && o.hp > 0 && Math.hypot(o.x - e.x, o.y - e.y) < 165);
      if (other) {
        other.hp -= dmg * 0.7;
        other.hurtFlash = 8;
        lightnings.push({ x1: e.x, y1: e.y, x2: other.x, y2: other.y, life: 10 });
        window.boraAudio.playLightning();
      }
    }

    if (e.hp <= 0) {
      combo++;
      comboTimer = 150;
      const mult = (feverTimer > 0 ? 2 : 1) * Math.min(3, 1 + Math.floor(combo / 5));
      runScore += 100 * mult;
      feverGauge = Math.min(100, feverGauge + (7 + (build.fever || 0) * 3));
      window.boraAudio.playKill();
      spawnParticles(e.x, e.y, chapter.accent, 14, 3.8);
      // Drop Starlight Gem
      gems.push({ x: e.x, y: e.y, val: e.type === 'tank' ? 12 : 5 });
    } else {
      window.boraAudio.playHit();
    }
  }

  function damageBoss(dmg, isCrit = false) {
    if (!boss) return;
    boss.hp -= dmg;
    boss.hurtFlash = 7;
    feverGauge = Math.min(100, feverGauge + 2.5);
    addPopup(boss.x + (Math.random() - 0.5) * 30, boss.y - 36, `${Math.round(dmg * 10)}`, isCrit ? '#fbbf24' : '#f5d0fe', isCrit ? 16 : 13);
    window.boraAudio.playHit();

    if (boss.hp <= 0) {
      shake = 16;
      runScore += 1200;
      runGems += 40;
      spawnParticles(boss.x, boss.y, '#fbbf24', 45, 6);
      spawnParticles(boss.x, boss.y, boss.color, 45, 5.5);
      boss = null;
      enemyBullets = [];
      window.boraAudio.playFever();
      setTimeout(() => {
        if (mode === 'playing') {
          if (chapterIdx === window.CHAPTERS.length - 1) endRun(true);
          else openSkillDraft();
        }
      }, 950);
    }
  }

  function hurtPlayer() {
    if (player.invuln > 0) return;
    player.hp--;
    player.invuln = 68;
    shake = 12;
    combo = 0;
    window.boraAudio.playHurt();
    spawnParticles(player.x, player.y, '#fb7185', 18, 4.2);
    if (player.hp <= 0) {
      endRun(false);
    }
  }

  // --- Main 60fps Update ---
  function update() {
    if (mode !== 'playing') return;
    if (slowMo > 0) {
      slowMo--;
      if (slowMo % 2 === 0) return;
    }

    tick++;
    if (shake > 0.3) shake *= 0.86;
    if (bannerTimer > 0) bannerTimer--;
    if (player.invuln > 0) player.invuln--;
    if (player.dashCooldown > 0) player.dashCooldown--;
    if (player.fireCooldown > 0) player.fireCooldown--;
    if (comboTimer > 0) {
      comboTimer--;
      if (comboTimer === 0) combo = 0;
    }
    if (feverTimer > 0) {
      feverTimer--;
      if (feverTimer === 0) {
        window.boraAudio.startMusic(boss ? 'boss' : 'normal');
      }
    }

    // 1. Movement / Dash
    if (player.dashTimer > 0) {
      player.dashTimer--;
      player.x += player.dashVx;
      player.y += player.dashVy;
      const tr = getEquipped('trails');
      const col = tr.colors[tick % tr.colors.length];
      spawnParticles(player.x, player.y, col, 2, 1.4);
    } else {
      let mx = 0, my = 0;
      if (keys['arrowleft'] || keys['q'] || keys['a']) mx -= 1;
      if (keys['arrowright'] || keys['d']) mx += 1;
      if (keys['arrowup'] || keys['z'] || keys['w']) my -= 1;
      if (keys['arrowdown'] || keys['s']) my += 1;
      if (joy.active) { mx = joy.dx; my = joy.dy; }
      const len = Math.hypot(mx, my);
      const spd = (3.9 + profile.talents.speed * 0.32) * (1 + (build.tempo || 0) * 0.12) * (feverTimer > 0 ? 1.18 : 1);
      if (len > 0.05) {
        player.x += (mx / len) * spd;
        player.y += (my / len) * spd;
      }
    }
    clampToArena(player, player.r);

    // Pet smooth follow
    pet.x += (player.x - Math.cos(player.aimAngle) * 32 - pet.x) * 0.1;
    pet.y += (player.y - Math.sin(player.aimAngle) * 32 - pet.y) * 0.1;

    // 2. Aiming & Firing
    let closestTarget = boss;
    let bestD = boss ? Math.hypot(boss.x - player.x, boss.y - player.y) : 9999;
    enemies.forEach((e) => {
      const d = Math.hypot(e.x - player.x, e.y - player.y);
      if (d < bestD) { bestD = d; closestTarget = e; }
    });

    if (autoAim && closestTarget) {
      player.aimAngle = Math.atan2(closestTarget.y - player.y, closestTarget.x - player.x);
    } else {
      player.aimAngle = Math.atan2(mouse.y - player.y, mouse.x - player.x);
    }

    // Paris Rhythm Zone bonus
    const inRhythmZone =
      chapter.special === 'rhythm_zone' &&
      Math.hypot(player.x - 480, player.y - 285) < 110;
    const baseRate = Math.max(6, Math.round(16 / (1 + (build.tempo || 0) * 0.25) / (feverTimer > 0 ? 1.65 : 1) / (inRhythmZone ? 1.35 : 1)));

    if ((autoAim && closestTarget) || mouse.down) {
      if (player.fireCooldown <= 0) {
        player.fireCooldown = baseRate;
        firePlayerShot();
      }
    }

    // 3. Orbiting Smeraldo Blades
    if (build.orbit > 0) {
      player.orbitAngle += 0.09;
      const bladeCount = build.orbit * 2;
      for (let i = 0; i < bladeCount; i++) {
        const a = player.orbitAngle + (i / bladeCount) * Math.PI * 2;
        const bx = player.x + Math.cos(a) * 56;
        const by = player.y + Math.sin(a) * 56;
        if (tick % 8 === 0) {
          enemies.forEach((e) => {
            if (Math.hypot(bx - e.x, by - e.y) < e.r + 12) damageEnemy(e, 1.1);
          });
          if (boss && Math.hypot(bx - boss.x, by - boss.y) < boss.r + 12) damageBoss(1.1);
        }
      }
    }

    // 4. Meteor Rain Synergy
    if (build.meteors > 0 && (enemies.length > 0 || boss)) {
      meteorTimer++;
      const interval = Math.max(55, 145 - build.meteors * 22);
      if (meteorTimer >= interval) {
        meteorTimer = 0;
        const target = boss || enemies[Math.floor(Math.random() * enemies.length)];
        if (target) {
          shockwaves.push({ x: target.x, y: target.y, r: 8, maxR: 70, color: '#fbbf24', life: 18 });
          spawnParticles(target.x, target.y, '#fbbf24', 20, 4.5);
          window.boraAudio.playMeteor();
          const mDmg = (2.8 + build.meteors) * (1 + profile.talents.dmg * 0.15);
          enemies.forEach((e) => {
            if (Math.hypot(e.x - target.x, e.y - target.y) < 72 + e.r) damageEnemy(e, mDmg, true);
          });
          if (boss && Math.hypot(boss.x - target.x, boss.y - target.y) < 72 + boss.r) damageBoss(mDmg, true);
        }
      }
    }

    // 5. Player Bullets
    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i];
      b.x += b.vx;
      b.y += b.vy;
      b.life--;
      if (b.life <= 0 || b.x < ARENA.x1 || b.x > ARENA.x2 || b.y < ARENA.y1 || b.y > ARENA.y2 || pointHitsPillar(b.x, b.y)) {
        bullets.splice(i, 1);
        continue;
      }

      let removed = false;
      for (const e of enemies) {
        if (e.hp > 0 && Math.hypot(b.x - e.x, b.y - e.y) < b.r + e.r) {
          damageEnemy(e, b.dmg, b.crit);
          if (b.pierce > 0) b.pierce--;
          else { bullets.splice(i, 1); removed = true; break; }
        }
      }
      if (!removed && boss && Math.hypot(b.x - boss.x, b.y - boss.y) < b.r + boss.r) {
        damageBoss(b.dmg, b.crit);
        bullets.splice(i, 1);
      }
    }

    // 6. Enemies Update
    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i];
      if (e.hp <= 0) { enemies.splice(i, 1); continue; }
      if (e.hurtFlash > 0) e.hurtFlash--;

      const ang = Math.atan2(player.y - e.y, player.x - e.x);
      const dist = Math.hypot(player.x - e.x, player.y - e.y);

      if (e.type === 'shooter') {
        if (dist > 220) { e.x += Math.cos(ang) * e.speed; e.y += Math.sin(ang) * e.speed; }
        e.shootTimer--;
        if (e.shootTimer <= 0) {
          e.shootTimer = 95;
          enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(ang) * 3.8, vy: Math.sin(ang) * 3.8, r: 6, color: '#fb7185', life: 150 });
        }
      } else {
        e.x += Math.cos(ang) * e.speed;
        e.y += Math.sin(ang) * e.speed;
      }
      clampToArena(e, e.r);

      if (Math.hypot(e.x - player.x, e.y - player.y) < e.r + player.r - 2) {
        hurtPlayer();
      }
    }

    // 7. Boss AI
    if (boss) {
      if (boss.hurtFlash > 0) boss.hurtFlash--;
      const ang = Math.atan2(player.y - boss.y, player.x - boss.x);
      boss.x += Math.cos(ang) * boss.speed * 0.55;
      boss.y += Math.sin(ang) * boss.speed * 0.55;
      clampToArena(boss, boss.r);

      boss.timer--;
      if (boss.timer <= 0) {
        const enraged = boss.hp < boss.maxHp * 0.45;
        boss.timer = enraged ? 48 : 68;
        boss.angle += 0.45;

        if (boss.pattern === 'spiral' || boss.pattern === 'eclipse') {
          const count = enraged ? 10 : 7;
          for (let k = 0; k < count; k++) {
            const a = boss.angle + (k / count) * Math.PI * 2;
            enemyBullets.push({ x: boss.x, y: boss.y, vx: Math.cos(a) * 3.7, vy: Math.sin(a) * 3.7, r: 7, color: boss.color, life: 180 });
          }
        } else {
          const spread = enraged ? [-0.4, -0.2, 0, 0.2, 0.4] : [-0.28, 0, 0.28];
          spread.forEach((off) => {
            enemyBullets.push({
              x: boss.x, y: boss.y,
              vx: Math.cos(ang + off) * 4.4,
              vy: Math.sin(ang + off) * 4.4,
              r: 7.5, color: boss.color, life: 170
            });
          });
        }
      }

      if (Math.hypot(boss.x - player.x, boss.y - player.y) < boss.r + player.r - 4) {
        hurtPlayer();
      }
    }

    // 8. Enemy Bullets
    for (let i = enemyBullets.length - 1; i >= 0; i--) {
      const b = enemyBullets[i];
      b.x += b.vx;
      b.y += b.vy;
      b.life--;
      if (b.life <= 0 || b.x < ARENA.x1 || b.x > ARENA.x2 || b.y < ARENA.y1 || b.y > ARENA.y2 || pointHitsPillar(b.x, b.y)) {
        enemyBullets.splice(i, 1);
        continue;
      }
      if (Math.hypot(b.x - player.x, b.y - player.y) < b.r + player.r - 3) {
        enemyBullets.splice(i, 1);
        hurtPlayer();
      }
    }

    // 9. Gems Pickup & Pet Magnet
    const hasPet = profile.equipped.pets !== 'pet_none';
    const magRange = (85 + profile.talents.magnet * 32) * (hasPet ? 1.35 : 1);
    for (let i = gems.length - 1; i >= 0; i--) {
      const g = gems[i];
      const d = Math.hypot(player.x - g.x, player.y - g.y);
      if (d < magRange) {
        g.x += ((player.x - g.x) / (d || 1)) * 6.5;
        g.y += ((player.y - g.y) / (d || 1)) * 6.5;
      }
      if (d < 20) {
        runGems += g.val;
        window.boraAudio.playGem();
        gems.splice(i, 1);
      }
    }

    // 10. Wave Clear Check
    if (!bossPhase && enemies.length === 0) {
      openSkillDraft();
    }

    // 11. FX Cleanup
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx; pt.y += pt.vy; pt.life--;
      if (pt.life <= 0) particles.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].y -= 0.85; popups[i].life--;
      if (popups[i].life <= 0) popups.splice(i, 1);
    }
    for (let i = lightnings.length - 1; i >= 0; i--) {
      lightnings[i].life--;
      if (lightnings[i].life <= 0) lightnings.splice(i, 1);
    }
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const s = shockwaves[i];
      s.r += (s.maxR - s.r) * 0.25;
      s.life--;
      if (s.life <= 0) shockwaves.splice(i, 1);
    }
  }

  // --- 60fps Render ---
  function draw() {
    ctx.save();
    if (shake > 0.4) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);

    // 1. Exterior Passing Starry Night Sky (visible above/below the train car)
    ctx.fillStyle = '#04010f';
    ctx.fillRect(0, 0, VW, VH);
    bgStars.forEach((s) => {
      s.x -= s.spd;
      if (s.x < 0) s.x = VW;
      ctx.fillStyle = 'rgba(233, 213, 255, 0.7)';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. Train Car Arena Floor & Glowing Neon Trim
    ctx.fillStyle = chapter.floorColor;
    ctx.strokeStyle = feverTimer > 0 ? '#fbbf24' : chapter.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(ARENA.x1, ARENA.y1, ARENA.x2 - ARENA.x1, ARENA.y2 - ARENA.y1, 18);
    ctx.fill();
    ctx.stroke();

    // Subtle Stage Grid
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.08)';
    ctx.lineWidth = 1;
    for (let gx = ARENA.x1 + 48; gx < ARENA.x2; gx += 48) {
      ctx.beginPath(); ctx.moveTo(gx, ARENA.y1); ctx.lineTo(gx, ARENA.y2); ctx.stroke();
    }
    for (let gy = ARENA.y1 + 48; gy < ARENA.y2; gy += 48) {
      ctx.beginPath(); ctx.moveTo(ARENA.x1, gy); ctx.lineTo(ARENA.x2, gy); ctx.stroke();
    }

    // Paris Special: Glowing Rhythm Boost Zone
    if (chapter.special === 'rhythm_zone') {
      const pulse = 104 + Math.sin(tick * 0.14) * 8;
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.fillStyle = 'rgba(56, 189, 248, 0.11)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(480, 285, pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(186, 230, 253, 0.7)';
      ctx.font = '700 11px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ZONE RYTHME (+35% CADENCE)', 480, 289);
      ctx.restore();
    }

    // Pillars / Cover
    chapter.pillars.forEach((p) => {
      ctx.fillStyle = '#1e1042';
      ctx.strokeStyle = chapter.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 8);
      ctx.fill();
      ctx.stroke();
    });

    // Shockwaves
    shockwaves.forEach((s) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life / 18);
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Gems
    gems.forEach((g) => {
      ctx.save();
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(g.x, g.y - 7);
      ctx.lineTo(g.x + 6, g.y);
      ctx.lineTo(g.x, g.y + 7);
      ctx.lineTo(g.x - 6, g.y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // Orbiting Smeraldo Blades
    if (build.orbit > 0) {
      const cnt = build.orbit * 2;
      for (let i = 0; i < cnt; i++) {
        const a = player.orbitAngle + (i / cnt) * Math.PI * 2;
        const bx = player.x + Math.cos(a) * 56;
        const by = player.y + Math.sin(a) * 56;
        ctx.save();
        ctx.shadowColor = '#f472b6';
        ctx.shadowBlur = 12;
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(bx, by, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Companion Pet
    const eqPet = getEquipped('pets');
    if (eqPet.id !== 'pet_none') {
      ctx.save();
      ctx.shadowColor = eqPet.color;
      ctx.shadowBlur = 14;
      ctx.font = '20px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(eqPet.icon, pet.x, pet.y + Math.sin(tick * 0.1) * 4);
      ctx.restore();
    }

    // Player Avatar (Styled with Equipped Cosmetics!)
    const av = getEquipped('avatars');
    if (player.invuln % 6 < 4) {
      ctx.save();
      ctx.translate(player.x, player.y);

      // Fever or Avatar Aura
      const auraR = feverTimer > 0 ? 34 : 26;
      const ag = ctx.createRadialGradient(0, 0, 4, 0, 0, auraR);
      ag.addColorStop(0, feverTimer > 0 ? 'rgba(251, 191, 36, 0.55)' : av.aura);
      ag.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.arc(0, 0, auraR, 0, Math.PI * 2);
      ctx.fill();

      // Body
      ctx.fillStyle = av.body;
      ctx.strokeStyle = av.trim;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, player.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Equipped Lightstick pointer
      const lx = Math.cos(player.aimAngle) * 18;
      const ly = Math.sin(player.aimAngle) * 18;
      const wp = getEquipped('weapons');
      ctx.shadowColor = wp.color;
      ctx.shadowBlur = 12;
      ctx.fillStyle = wp.color;
      ctx.beginPath();
      ctx.arc(lx, ly, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Enemies
    enemies.forEach((e) => {
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.fillStyle = e.hurtFlash > 0 ? '#ffffff' : e.type === 'tank' ? '#7f1d1d' : e.type === 'shooter' ? '#0369a1' : '#581c87';
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, e.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Eyes
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-5, -3, 3, 3);
      ctx.fillRect(2, -3, 3, 3);
      ctx.restore();
    });

    // Boss
    if (boss) {
      ctx.save();
      ctx.translate(boss.x, boss.y);
      ctx.shadowColor = boss.color;
      ctx.shadowBlur = 24;
      ctx.fillStyle = boss.hurtFlash > 0 ? '#ffffff' : '#1b0933';
      ctx.strokeStyle = boss.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, boss.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.arc(-11, -4, 5.5, 0, Math.PI * 2);
      ctx.arc(11, -4, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Player Bullets
    bullets.forEach((b) => {
      ctx.save();
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 12;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = b.core;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Enemy Bullets
    enemyBullets.forEach((b) => {
      ctx.save();
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 10;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Chain Lightnings
    lightnings.forEach((l) => {
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo((l.x1 + l.x2) / 2 + (Math.random() - 0.5) * 18, (l.y1 + l.y2) / 2 + (Math.random() - 0.5) * 18);
      ctx.lineTo(l.x2, l.y2);
      ctx.stroke();
      ctx.restore();
    });

    // Particles & Popups
    particles.forEach((pt) => {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    popups.forEach((pp) => {
      ctx.globalAlpha = Math.min(1, pp.life / 16);
      ctx.fillStyle = pp.color;
      ctx.font = `800 ${pp.size}px Outfit, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(pp.text, pp.x, pp.y);
    });
    ctx.globalAlpha = 1;

    // London Special: Spotlight Atmosphere
    if (chapter.special === 'spotlight' && mode === 'playing') {
      const fog = ctx.createRadialGradient(player.x, player.y, 130, player.x, player.y, 380);
      fog.addColorStop(0, 'rgba(5, 2, 17, 0)');
      fog.addColorStop(1, 'rgba(5, 2, 17, 0.72)');
      ctx.fillStyle = fog;
      ctx.fillRect(ARENA.x1, ARENA.y1, ARENA.x2 - ARENA.x1, ARENA.y2 - ARENA.y1);
    }

    // --- IN-CANVAS DIEGETIC ROGUELITE HUD ---
    if (mode !== 'title') {
      // Top-left: Hearts + Score
      ctx.fillStyle = 'rgba(7, 4, 22, 0.8)';
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(14, 12, 265, 42, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'left';
      for (let i = 0; i < player.maxHp; i++) {
        ctx.fillStyle = i < player.hp ? '#fb7185' : 'rgba(255,255,255,0.16)';
        ctx.fillText('♥', 24 + i * 18, 38);
      }
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 14px JetBrains Mono, monospace';
      ctx.fillText(`PTS ${runScore}`, 175, 38);

      // Top-center: Boss HP or Chapter/Wave
      if (boss) {
        ctx.fillStyle = 'rgba(7, 4, 22, 0.85)';
        ctx.beginPath();
        ctx.roundRect(VW / 2 - 165, 12, 330, 42, 10);
        ctx.fill();
        ctx.fillStyle = boss.color;
        ctx.font = '800 11px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(boss.name, VW / 2, 27);
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.fillRect(VW / 2 - 140, 34, 280, 10);
        ctx.fillStyle = boss.color;
        ctx.fillRect(VW / 2 - 140, 34, Math.max(0, boss.hp / boss.maxHp) * 280, 10);
      } else {
        ctx.fillStyle = 'rgba(7, 4, 22, 0.8)';
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.35)';
        ctx.beginPath();
        ctx.roundRect(VW / 2 - 140, 12, 280, 42, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e9d5ff';
        ctx.font = '700 13px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${chapter.city.toUpperCase()} • VAGUE ${waveIdx + 1}/${chapter.waves.length}`, VW / 2, 38);
      }

      // Top-right: ENCORE FEVER Gauge
      ctx.fillStyle = 'rgba(7, 4, 22, 0.8)';
      ctx.strokeStyle = feverGauge >= 100 || feverTimer > 0 ? '#fbbf24' : 'rgba(192, 132, 252, 0.35)';
      ctx.beginPath();
      ctx.roundRect(VW - 220, 12, 206, 42, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = feverGauge >= 100 ? '#fbbf24' : '#cbd5e1';
      ctx.font = '800 10px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(feverTimer > 0 ? '✦ ENCORE FEVER ACTIF ! ✦' : feverGauge >= 100 ? 'APPUIE [F] — ENCORE FEVER !' : 'JAUGE ENCORE FEVER', VW - 117, 26);
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fillRect(VW - 205, 32, 176, 10);
      ctx.fillStyle = feverTimer > 0 ? '#fbbf24' : '#c084fc';
      const pct = feverTimer > 0 ? feverTimer / (420 + (build.fever || 0) * 120) : feverGauge / 100;
      ctx.fillRect(VW - 205, 32, Math.min(1, pct) * 176, 10);

      // Wave / Boss Banner
      if (bannerTimer > 0) {
        ctx.globalAlpha = Math.min(1, bannerTimer / 25);
        ctx.fillStyle = 'rgba(7, 4, 22, 0.88)';
        ctx.strokeStyle = chapter.accent;
        ctx.beginPath();
        ctx.roundRect(VW / 2 - 220, VH / 2 - 26, 440, 52, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.font = '900 18px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(bannerText, VW / 2, VH / 2 + 6);
        ctx.globalAlpha = 1;
      }
    }

    ctx.restore();
  }

  function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
  }

  // --- Shop & Workshop UI ---
  let activeShopCat = 'avatars';
  function renderShop() {
    refreshCurrencyHUD();
    const list = window.SHOP_ITEMS[activeShopCat];
    el.shopGrid.innerHTML = list
      .map((item) => {
        const owned = profile.owned.includes(item.id);
        const equipped = profile.equipped[activeShopCat] === item.id;
        const canBuy = profile.gems >= item.price;
        return `
          <div class="shop-item ${equipped ? 'equipped' : ''}">
            <span class="si-badge">${item.badge}</span>
            <div class="si-preview" style="background:${item.body || item.color || 'rgba(168,85,247,0.25)'}">${item.icon}</div>
            <div class="si-name">${item.name}</div>
            <div class="si-desc">${item.desc}</div>
            <button class="si-btn ${equipped ? 'equipped' : owned ? 'owned' : ''}" data-item="${item.id}" ${!owned && !canBuy ? 'disabled' : ''}>
              ${equipped ? '✓ Équipé' : owned ? 'Équiper' : `Débloquer • ${item.price} 💎`}
            </button>
          </div>
        `;
      })
      .join('');

    el.shopGrid.querySelectorAll('.si-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.item;
        const item = list.find((x) => x.id === id);
        if (!item) return;
        if (profile.owned.includes(id)) {
          profile.equipped[activeShopCat] = id;
          window.boraAudio.playCardPick();
        } else if (profile.gems >= item.price) {
          profile.gems -= item.price;
          profile.owned.push(id);
          profile.equipped[activeShopCat] = id;
          window.boraAudio.playFever();
        }
        saveProfile();
        renderShop();
      });
    });
  }

  function renderWorkshop() {
    refreshCurrencyHUD();
    el.workshopGrid.innerHTML = window.WORKSHOP_UPGRADES.map((u) => {
      const lvl = profile.talents[u.id] || 0;
      const maxed = lvl >= u.maxLvl;
      const cost = Math.round(u.baseCost * (1 + lvl * 0.65));
      return `
        <div class="shop-item ${maxed ? 'equipped' : ''}">
          <span class="si-badge">NIV. ${lvl} / ${u.maxLvl}</span>
          <div class="si-preview" style="background:rgba(56,189,248,0.16)">${u.icon}</div>
          <div class="si-name">${u.name}</div>
          <div class="si-desc">${u.desc}</div>
          <button class="si-btn ${maxed ? 'equipped' : ''}" data-talent="${u.id}" ${maxed || profile.gems < cost ? 'disabled' : ''}>
            ${maxed ? '✓ MAX' : `Améliorer • ${cost} 💎`}
          </button>
        </div>
      `;
    }).join('');

    el.workshopGrid.querySelectorAll('.si-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.talent;
        const u = window.WORKSHOP_UPGRADES.find((x) => x.id === id);
        const lvl = profile.talents[id] || 0;
        const cost = Math.round(u.baseCost * (1 + lvl * 0.65));
        if (lvl < u.maxLvl && profile.gems >= cost) {
          profile.gems -= cost;
          profile.talents[id] = lvl + 1;
          window.boraAudio.playCardPick();
          saveProfile();
          renderWorkshop();
        }
      });
    });
  }

  function hideAllOverlays() {
    [el.screenTitle, el.screenDraft, el.screenShop, el.screenWorkshop, el.screenPause, el.screenEnd].forEach((s) =>
      s.classList.add('hidden')
    );
  }

  let prevModeBeforeModal = 'title';
  function openModal(screen, renderFn) {
    if (mode === 'playing') {
      prevModeBeforeModal = 'playing';
      mode = 'paused';
    } else {
      prevModeBeforeModal = mode;
    }
    renderFn();
    screen.classList.remove('hidden');
  }
  function closeModal(screen) {
    screen.classList.add('hidden');
    if (prevModeBeforeModal === 'playing') mode = 'playing';
  }

  // --- Event Listeners ---
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    keys[k] = true;
    if ((e.code === 'Space' || e.key === 'Shift') && !e.repeat && mode === 'playing') {
      e.preventDefault();
      triggerDash();
    }
    if ((k === 'f' || k === 'e') && !e.repeat && mode === 'playing') {
      triggerFever();
    }
    if (k === 'escape' || k === 'p') {
      if (mode === 'playing') {
        mode = 'paused';
        const chips = Object.entries(build)
          .filter(([, v]) => v > 0)
          .map(([id, v]) => {
            const c = window.SKILL_CARDS.find((x) => x.id === id);
            return `<span class="build-chip">${c.icon} ${c.name} ×${v}</span>`;
          });
        el.pauseBuild.innerHTML = chips.length ? chips.join('') : '<span class="build-chip">Aucune carte encore</span>';
        el.screenPause.classList.remove('hidden');
      } else if (mode === 'paused' && !el.screenPause.classList.contains('hidden')) {
        el.screenPause.classList.add('hidden');
        mode = 'playing';
      }
    }
  });

  window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * VW;
    mouse.y = ((e.clientY - rect.top) / rect.height) * VH;
  });
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button === 2) { triggerDash(); return; }
    mouse.down = true;
  });
  window.addEventListener('pointerup', () => { mouse.down = false; });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // Touch Virtual Joystick
  el.joyZone.addEventListener('pointerdown', (e) => { joy.active = true; updateJoy(e); });
  el.joyZone.addEventListener('pointermove', (e) => { if (joy.active) updateJoy(e); });
  const endJoy = () => {
    joy.active = false; joy.dx = 0; joy.dy = 0;
    el.joyKnob.style.left = '31px'; el.joyKnob.style.top = '31px';
  };
  el.joyZone.addEventListener('pointerup', endJoy);
  el.joyZone.addEventListener('pointercancel', endJoy);
  function updateJoy(e) {
    const r = el.joyZone.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const max = 32;
    const d = Math.hypot(dx, dy) || 1;
    const clamped = Math.min(max, d);
    joy.dx = (dx / d) * (clamped / max);
    joy.dy = (dy / d) * (clamped / max);
    el.joyKnob.style.left = `${31 + joy.dx * max}px`;
    el.joyKnob.style.top = `${31 + joy.dy * max}px`;
  }
  el.tDash.addEventListener('pointerdown', (e) => { e.preventDefault(); triggerDash(); });
  el.tFever.addEventListener('pointerdown', (e) => { e.preventDefault(); triggerFever(); });

  // Buttons
  el.btnStartRun.addEventListener('click', startRun);
  el.btnRetry.addEventListener('click', startRun);
  el.btnResume.addEventListener('click', () => { el.screenPause.classList.add('hidden'); mode = 'playing'; });
  el.btnQuitRun.addEventListener('click', () => {
    window.boraAudio.stopMusic();
    hideAllOverlays();
    mode = 'title';
    el.screenTitle.classList.remove('hidden');
  });
  el.btnPause.addEventListener('click', () => {
    if (mode === 'playing') {
      mode = 'paused';
      el.screenPause.classList.remove('hidden');
    } else if (mode === 'paused') {
      el.screenPause.classList.add('hidden');
      mode = 'playing';
    }
  });
  el.btnSound.addEventListener('click', () => {
    const on = window.boraAudio.toggle();
    el.btnSound.textContent = on ? '🔊' : '🔇';
  });
  el.btnAutoaim.addEventListener('click', () => {
    autoAim = !autoAim;
    el.btnAutoaim.textContent = autoAim ? '🎯 Auto' : '🖱️ Souris';
  });

  // Shop / Workshop Buttons
  [el.btnOpenShop, el.btnTitleShop, el.btnEndShop].forEach((b) =>
    b.addEventListener('click', () => openModal(el.screenShop, renderShop))
  );
  [el.btnOpenWorkshop, el.btnTitleWorkshop, el.btnEndWorkshop].forEach((b) =>
    b.addEventListener('click', () => openModal(el.screenWorkshop, renderWorkshop))
  );
  el.btnCloseShop.addEventListener('click', () => closeModal(el.screenShop));
  el.btnCloseWorkshop.addEventListener('click', () => closeModal(el.screenWorkshop));
  el.btnDemoGems.addEventListener('click', () => {
    profile.gems += 500;
    window.boraAudio.playGem();
    saveProfile();
    renderShop();
  });
  el.shopTabs.querySelectorAll('.tab-btn').forEach((tab) => {
    tab.addEventListener('click', () => {
      el.shopTabs.querySelectorAll('.tab-btn').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeShopCat = tab.dataset.cat;
      renderShop();
    });
  });

  // Boot
  loadProfile();
  refreshCurrencyHUD();
  requestAnimationFrame(loop);
})();
