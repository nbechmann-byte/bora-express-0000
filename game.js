// BORA-EXPRESS 00:00 — 60fps 2D Side-Scrolling Action-Platformer Engine

(() => {
  const SAVE_KEY = 'bora_express_arcade_v3';
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const VW = canvas.width;  // 960
  const VH = canvas.height; // 540

  // DOM Elements
  const el = {
    levelPills: document.getElementById('level-pills'),
    btnMusic: document.getElementById('btn-music'),
    btnPause: document.getElementById('btn-pause'),
    btnRestartLevel: document.getElementById('btn-restart-level'),
    titleOverlay: document.getElementById('title-overlay'),
    pauseOverlay: document.getElementById('pause-overlay'),
    clearOverlay: document.getElementById('clear-overlay'),
    victoryOverlay: document.getElementById('victory-overlay'),
    btnPlay: document.getElementById('btn-play'),
    btnContinue: document.getElementById('btn-continue'),
    btnResume: document.getElementById('btn-resume'),
    btnFullReset: document.getElementById('btn-full-reset'),
    btnNextLevel: document.getElementById('btn-next-level'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    clearTitle: document.getElementById('clear-title'),
    clearArtifact: document.getElementById('clear-artifact'),
    clearScore: document.getElementById('clear-score'),
    clearNotes: document.getElementById('clear-notes'),
    vRank: document.getElementById('v-rank'),
    vScore: document.getElementById('v-score'),
    vNotes: document.getElementById('v-notes'),
    vTime: document.getElementById('v-time')
  };

  // Persistent Progress
  let progress = {
    maxUnlocked: 0,
    completed: [],
    score: 0,
    totalNotes: 0,
    elapsedSec: 0
  };

  function saveProgress() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch (_) {}
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (typeof p.maxUnlocked === 'number') return p;
      }
    } catch (_) {}
    return null;
  }

  // Runtime Game State
  let mode = 'title'; // 'title' | 'playing' | 'paused' | 'clear' | 'victory'
  let levelIdx = 0;
  let lvl = null;
  let camX = 0;
  let tick = 0;
  let shake = 0;
  let tipTimer = 0;
  let combo = 0;
  let comboTimer = 0;

  // Dynamic Entities for Current Level
  let platforms = [];
  let hazards = [];
  let enemies = [];
  let crystals = [];
  let notes = [];
  let pulses = [];     // Player Army Bomb projectiles
  let enemyShots = []; // Boss projectiles
  let particles = [];
  let popups = [];
  let boss = null;

  const player = {
    x: 80, y: 380, w: 26, h: 36,
    vx: 0, vy: 0,
    facing: 1,
    grounded: false,
    coyote: 0,
    jumpsLeft: 2,
    hp: 3, maxHp: 3,
    invuln: 0,
    pulseCooldown: 0,
    walkAnim: 0,
    squashX: 1, squashY: 1
  };

  // Input State
  const input = { left: false, right: false, jumpPressed: false, pulsePressed: false };

  // Decorative background stars
  const bgStars = Array.from({ length: 85 }, () => ({
    x: Math.random() * 1800,
    y: Math.random() * 440,
    r: Math.random() * 1.8 + 0.5,
    tw: Math.random() * 6.28
  }));

  const weatherDrops = Array.from({ length: 55 }, () => ({
    x: Math.random() * VW,
    y: Math.random() * VH,
    speed: 1.6 + Math.random() * 2.2
  }));

  // --- Helpers ---
  function spawnParticles(x, y, color, count = 14, speed = 3.5) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 0.8 + Math.random() * speed;
      particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 0.8,
        r: 2 + Math.random() * 3,
        color,
        life: 24 + Math.random() * 18,
        maxLife: 42
      });
    }
  }

  function addPopup(x, y, text, color = '#fde68a') {
    popups.push({ x, y, text, color, life: 42 });
  }

  function addScore(pts, x, y, label) {
    combo++;
    comboTimer = 150;
    const mult = Math.min(4, 1 + Math.floor(combo / 3));
    const total = pts * mult;
    progress.score += total;
    addPopup(x, y, label || `+${total}${mult > 1 ? ` x${mult}` : ''}`, mult > 1 ? '#f472b6' : '#fde68a');
  }

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  // --- Level Loading ---
  function loadLevel(idx) {
    levelIdx = idx;
    lvl = window.LEVELS[idx];
    camX = 0;
    tick = 0;
    shake = 0;
    tipTimer = 280;
    combo = 0;
    comboTimer = 0;

    player.x = lvl.spawn.x;
    player.y = lvl.spawn.y;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.grounded = false;
    player.coyote = 0;
    player.jumpsLeft = 2;
    player.hp = player.maxHp;
    player.invuln = 30;
    player.pulseCooldown = 0;
    player.squashX = 1;
    player.squashY = 1;

    platforms = lvl.platforms.map((p) => ({
      ...p,
      baseX: p.x,
      baseY: p.y,
      prevX: p.x,
      prevY: p.y,
      flash: 0
    }));
    hazards = lvl.hazards.map((h) => ({ ...h }));
    enemies = lvl.enemies.map((e) => ({
      ...e,
      w: 28, h: 28,
      dir: 1,
      hurtFlash: 0,
      alive: true
    }));
    crystals = lvl.crystals.map((c) => ({ ...c, collected: false }));
    notes = lvl.notes.map((n) => ({ ...n, collected: false }));
    pulses = [];
    enemyShots = [];
    particles = [];
    popups = [];

    if (lvl.boss) {
      boss = {
        ...lvl.boss,
        w: 84, h: 74,
        baseY: lvl.boss.y,
        attackTimer: 90,
        hurtFlash: 0,
        defeated: false
      };
      window.boraAudio.startMusic(true);
    } else {
      boss = null;
      window.boraAudio.startMusic(false);
    }

    renderLevelPills();
  }

  function renderLevelPills() {
    el.levelPills.innerHTML = window.LEVELS.map((l, i) => {
      const unlocked = i <= progress.maxUnlocked;
      const done = progress.completed.includes(i);
      const active = i === levelIdx && mode !== 'title';
      const cls = ['lvl-pill', active ? 'active' : '', done ? 'done' : '', unlocked ? 'unlocked' : 'locked'].join(' ');
      return `<button class="${cls}" data-lvl="${i}" ${unlocked ? '' : 'disabled'}>${done ? '✓ ' : ''}${i + 1}. ${l.city}</button>`;
    }).join('');

    el.levelPills.querySelectorAll('.lvl-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.lvl);
        if (i <= progress.maxUnlocked) {
          hideAllOverlays();
          mode = 'playing';
          loadLevel(i);
        }
      });
    });
  }

  function hideAllOverlays() {
    el.titleOverlay.classList.add('hidden');
    el.pauseOverlay.classList.add('hidden');
    el.clearOverlay.classList.add('hidden');
    el.victoryOverlay.classList.add('hidden');
  }

  // --- Player Actions ---
  function doJump() {
    if (player.grounded || player.coyote > 0) {
      player.vy = lvl.gravity < 0.45 ? -10.2 : -11.6;
      player.grounded = false;
      player.coyote = 0;
      player.jumpsLeft = 1;
      player.squashX = 0.78;
      player.squashY = 1.25;
      window.boraAudio.playJump();
      spawnParticles(player.x + player.w / 2, player.y + player.h, '#e9d5ff', 7, 2.2);
    } else if (player.jumpsLeft > 0) {
      player.vy = lvl.gravity < 0.45 ? -9.6 : -10.6;
      player.jumpsLeft--;
      player.squashX = 0.76;
      player.squashY = 1.28;
      window.boraAudio.playDoubleJump();
      spawnParticles(player.x + player.w / 2, player.y + player.h, '#f472b6', 12, 3.2);
    }
  }

  function doPulse() {
    if (player.pulseCooldown > 0) return;
    player.pulseCooldown = 18;
    window.boraAudio.playPulse();

    // On Boss Level, aim slightly upward toward the floating Boss!
    let vx = player.facing * 10.5;
    let vy = 0;
    if (boss && !boss.defeated) {
      const dx = boss.x - (player.x + player.w / 2);
      const dy = boss.y - (player.y + player.h / 2);
      const dist = Math.hypot(dx, dy) || 1;
      vx = (dx / dist) * 11;
      vy = (dy / dist) * 11;
      player.facing = dx >= 0 ? 1 : -1;
    }

    pulses.push({
      x: player.x + player.w / 2 + player.facing * 14,
      y: player.y + player.h / 2 - 4,
      vx, vy,
      r: 10,
      life: 48
    });
    spawnParticles(player.x + player.w / 2 + player.facing * 14, player.y + 14, '#c084fc', 8, 2.5);
  }

  function hurtPlayer() {
    if (player.invuln > 0) return;
    player.hp--;
    player.invuln = 75;
    player.vy = -7.5;
    player.vx = -player.facing * 4.5;
    shake = 10;
    combo = 0;
    window.boraAudio.playHurt();
    spawnParticles(player.x + player.w / 2, player.y + player.h / 2, '#fb7185', 18, 4.2);

    if (player.hp <= 0) {
      // Quick arcade respawn at start of current wagon
      loadLevel(levelIdx);
      addPopup(player.x + 20, player.y - 10, 'ESSAI SUIVANT !', '#fb7185');
    }
  }

  function completeCurrentLevel() {
    if (!progress.completed.includes(levelIdx)) progress.completed.push(levelIdx);
    if (levelIdx + 1 > progress.maxUnlocked && levelIdx + 1 < window.LEVELS.length) {
      progress.maxUnlocked = levelIdx + 1;
    }
    progress.score += 300;
    saveProgress();
    renderLevelPills();

    if (levelIdx === window.LEVELS.length - 1) {
      mode = 'victory';
      window.boraAudio.playBossDefeat();
      const mins = Math.floor(progress.elapsedSec / 60);
      const secs = Math.floor(progress.elapsedSec % 60);
      el.vScore.textContent = String(progress.score);
      el.vNotes.textContent = String(progress.totalNotes);
      el.vTime.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      el.vRank.textContent = progress.score >= 5500 ? 'S' : progress.score >= 3500 ? 'A' : 'B';
      el.victoryOverlay.classList.remove('hidden');
    } else {
      mode = 'clear';
      window.boraAudio.playLevelClear();
      el.clearTitle.textContent = `${lvl.city} — Wagon franchi !`;
      el.clearArtifact.textContent = `${lvl.artifact.icon} ${lvl.artifact.name} récupéré !`;
      el.clearScore.textContent = String(progress.score);
      el.clearNotes.textContent = String(progress.totalNotes);
      el.clearOverlay.classList.remove('hidden');
    }
  }

  // --- Main 60fps Update Loop ---
  function update() {
    if (mode !== 'playing') return;

    tick++;
    progress.elapsedSec += 1 / 60;
    if (tipTimer > 0) tipTimer--;
    if (shake > 0) shake *= 0.85;
    if (player.invuln > 0) player.invuln--;
    if (player.pulseCooldown > 0) player.pulseCooldown--;
    if (comboTimer > 0) {
      comboTimer--;
      if (comboTimer === 0) combo = 0;
    }

    // Smooth squash recovery
    player.squashX += (1 - player.squashX) * 0.2;
    player.squashY += (1 - player.squashY) * 0.2;

    // 1. Update Moving Platforms
    platforms.forEach((p) => {
      p.prevX = p.x;
      p.prevY = p.y;
      if (p.flash > 0) p.flash--;
      if (p.type === 'moving') {
        const offset = Math.sin(tick * p.moveSpeed) * p.moveRange;
        if (p.moveAxis === 'x') p.x = p.baseX + offset;
        else p.y = p.baseY + offset;
      }
    });

    // 2. Player Horizontal Movement
    const accel = 0.85;
    const maxSpd = 5.2;
    if (input.left) {
      player.vx = Math.max(-maxSpd, player.vx - accel);
      player.facing = -1;
      player.walkAnim += 0.24;
    } else if (input.right) {
      player.vx = Math.min(maxSpd, player.vx + accel);
      player.facing = 1;
      player.walkAnim += 0.24;
    } else {
      player.vx *= 0.76;
      if (Math.abs(player.vx) < 0.1) player.vx = 0;
    }

    if (input.jumpPressed) {
      input.jumpPressed = false;
      doJump();
    }
    if (input.pulsePressed) {
      input.pulsePressed = false;
      doPulse();
    }

    // 3. Apply Gravity & Move X/Y with Platform Collisions
    player.vy = Math.min(14, player.vy + lvl.gravity);

    // Horizontal step
    player.x += player.vx;
    player.x = Math.max(8, Math.min(lvl.width - player.w - 8, player.x));

    // Vertical step
    const prevBottom = player.y + player.h;
    player.y += player.vy;
    player.grounded = false;

    for (const p of platforms) {
      const horiz = player.x + player.w - 3 > p.x && player.x + 3 < p.x + p.w;
      if (horiz && player.vy >= 0 && prevBottom <= p.prevY + 12 && player.y + player.h >= p.y) {
        player.y = p.y - player.h;
        player.vy = 0;
        player.grounded = true;
        player.coyote = 8;
        player.jumpsLeft = 2;

        // Carry player with moving platform
        if (p.type === 'moving') {
          player.x += p.x - p.prevX;
        }
        // Bounce pad
        if (p.type === 'bounce') {
          player.vy = -16.2;
          player.grounded = false;
          player.jumpsLeft = 1;
          player.squashX = 0.7;
          player.squashY = 1.38;
          p.flash = 16;
          window.boraAudio.playBounce();
          spawnParticles(p.x + p.w / 2, p.y, '#f472b6', 14, 3.8);
        }
        // Musical Synth Pad
        if (p.type === 'synth' && p.flash === 0) {
          p.flash = 24;
          window.boraAudio.playSynthStep(p.synthIdx || 0);
          spawnParticles(player.x + player.w / 2, p.y, '#38bdf8', 8, 2.2);
        }
      }
    }

    if (!player.grounded && player.coyote > 0) player.coyote--;

    // Pit fall
    if (player.y > VH + 40) {
      hurtPlayer();
      player.x = lvl.spawn.x;
      player.y = lvl.spawn.y;
      player.vy = 0;
    }

    // 4. Camera Smooth Follow
    const targetCam = Math.max(0, Math.min(lvl.width - VW, player.x - VW * 0.38));
    camX += (targetCam - camX) * 0.12;

    // 5. Hazards (Spikes & Blinking Lasers)
    for (const h of hazards) {
      if (h.type === 'laser') {
        const phase = (tick % h.period) / h.period;
        const active = phase < 0.52;
        if (active && rectsOverlap(player, h)) hurtPlayer();
      } else if (rectsOverlap(player, h)) {
        hurtPlayer();
      }
    }

    // 6. Player Pulses (Projectiles)
    for (let i = pulses.length - 1; i >= 0; i--) {
      const b = pulses[i];
      b.x += b.vx;
      b.y += b.vy;
      b.life--;

      // Hit Enemies
      for (const e of enemies) {
        if (!e.alive) continue;
        if (Math.hypot(b.x - (e.x + e.w / 2), b.y - (e.y + e.h / 2)) < b.r + 18) {
          e.hp--;
          e.hurtFlash = 12;
          b.life = 0;
          window.boraAudio.playHit();
          spawnParticles(e.x + e.w / 2, e.y + e.h / 2, '#c084fc', 16, 4);
          if (e.hp <= 0) {
            e.alive = false;
            shake = 5;
            addScore(150, e.x, e.y);
          }
          break;
        }
      }

      // Hit Final Boss
      if (boss && !boss.defeated && b.life > 0) {
        if (Math.hypot(b.x - boss.x, b.y - boss.y) < b.r + 44) {
          boss.hp--;
          boss.hurtFlash = 14;
          b.life = 0;
          shake = 7;
          window.boraAudio.playHit();
          spawnParticles(boss.x, boss.y, '#f472b6', 20, 4.8);
          addScore(200, boss.x, boss.y - 30);

          if (boss.hp <= 0) {
            boss.defeated = true;
            enemyShots.length = 0;
            shake = 18;
            spawnParticles(boss.x, boss.y, '#fbbf24', 55, 7);
            spawnParticles(boss.x, boss.y, '#c084fc', 55, 6);
            setTimeout(() => completeCurrentLevel(), 1100);
          }
        }
      }

      if (b.life <= 0) pulses.splice(i, 1);
    }

    // 7. Enemies AI & Stomp / Collision
    for (const e of enemies) {
      if (!e.alive) continue;
      if (e.hurtFlash > 0) e.hurtFlash--;
      e.x += e.speed * e.dir;
      if (e.x <= e.minX) { e.x = e.minX; e.dir = 1; }
      if (e.x >= e.maxX) { e.x = e.maxX; e.dir = -1; }

      if (rectsOverlap(player, e)) {
        // Stomp from above?
        if (player.vy > 0 && player.y + player.h - player.vy <= e.y + 14) {
          player.vy = -10.5;
          player.jumpsLeft = 1;
          e.hp--;
          e.hurtFlash = 12;
          window.boraAudio.playHit();
          spawnParticles(e.x + e.w / 2, e.y, '#fbbf24', 16, 4);
          if (e.hp <= 0) {
            e.alive = false;
            shake = 5;
            addScore(180, e.x, e.y, 'STOMP!');
          }
        } else {
          hurtPlayer();
        }
      }
    }

    // 8. Final Boss AI (Level 7)
    if (boss && !boss.defeated) {
      if (boss.hurtFlash > 0) boss.hurtFlash--;
      boss.x = 480 + Math.sin(tick * 0.026) * 290;
      boss.y = boss.baseY + Math.cos(tick * 0.045) * 32;
      boss.attackTimer--;

      if (boss.attackTimer <= 0) {
        const enraged = boss.hp <= 5;
        boss.attackTimer = enraged ? 62 : 85;
        // Fire 3-way shadow spread toward player
        const baseAngle = Math.atan2(player.y - boss.y, player.x - boss.x);
        const spreads = enraged ? [-0.32, 0, 0.32] : [-0.22, 0.22];
        spreads.forEach((off) => {
          enemyShots.push({
            x: boss.x,
            y: boss.y + 24,
            vx: Math.cos(baseAngle + off) * (enraged ? 4.8 : 4.0),
            vy: Math.sin(baseAngle + off) * (enraged ? 4.8 : 4.0),
            r: 9,
            life: 160
          });
        });
      }
    }

    // Boss Projectiles
    for (let i = enemyShots.length - 1; i >= 0; i--) {
      const s = enemyShots[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life--;
      if (Math.hypot(s.x - (player.x + player.w / 2), s.y - (player.y + player.h / 2)) < s.r + 13) {
        enemyShots.splice(i, 1);
        hurtPlayer();
        continue;
      }
      if (s.life <= 0 || s.y > VH + 20 || s.x < -20 || s.x > lvl.width + 20) {
        enemyShots.splice(i, 1);
      }
    }

    // 9. Collectibles: Notes & Stage Crystals
    notes.forEach((n) => {
      if (!n.collected && Math.hypot(player.x + 13 - n.x, player.y + 18 - n.y) < 26) {
        n.collected = true;
        progress.totalNotes++;
        window.boraAudio.playCoin();
        spawnParticles(n.x, n.y, '#fbbf24', 8, 2.4);
        addScore(50, n.x, n.y);
      }
    });

    crystals.forEach((c) => {
      if (!c.collected && Math.hypot(player.x + 13 - c.x, player.y + 18 - c.y) < 30) {
        c.collected = true;
        window.boraAudio.playCrystal();
        shake = 4;
        spawnParticles(c.x, c.y, '#f472b6', 22, 4.5);
        addScore(250, c.x, c.y, 'CRISTAL !');
      }
    });

    // 10. Exit Portal Check (unlocked when all crystals collected)
    if (lvl.portal) {
      const allCrystals = crystals.every((c) => c.collected);
      if (allCrystals && Math.hypot(player.x + 13 - lvl.portal.x, player.y + 18 - lvl.portal.y) < 42) {
        completeCurrentLevel();
      }
    }

    // 11. Particles & Popups
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vy += 0.08;
      pt.life--;
      if (pt.life <= 0) particles.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].y -= 1.0;
      popups[i].life--;
      if (popups[i].life <= 0) popups.splice(i, 1);
    }
  }

  // --- Render 60fps Game Frame ---
  function draw() {
    ctx.save();
    if (shake > 0.4) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }

    const activeLvl = lvl || window.LEVELS[0];
    const [c1, c2, c3] = activeLvl.palette;

    // 1. Parallax Night Sky Backdrop
    const sky = ctx.createLinearGradient(0, 0, 0, VH);
    sky.addColorStop(0, '#050212');
    sky.addColorStop(0.55, c1);
    sky.addColorStop(1, c2);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, VW, VH);

    // Twinkling Parallax Stars
    bgStars.forEach((s) => {
      const sx = ((s.x - camX * 0.25 - tick * 0.35) % VW + VW) % VW;
      const alpha = 0.4 + 0.55 * Math.sin(s.tw + tick * 0.04);
      ctx.fillStyle = `rgba(245, 208, 254, ${alpha})`;
      ctx.beginPath();
      ctx.arc(sx, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Stylized Train Windows in Background (Parallax 0.5)
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const wx = i * 320 - ((camX * 0.5) % 320);
      ctx.fillStyle = 'rgba(7, 4, 22, 0.45)';
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.16)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(wx + 40, 74, 230, 175, 18);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // Weather particles (Snow / Rain)
    weatherDrops.forEach((d) => {
      d.y += d.speed;
      d.x -= 0.7;
      if (d.y > VH) { d.y = -10; d.x = Math.random() * VW; }
      if (d.x < 0) d.x = VW;
      if (activeLvl.weather === 'snow') {
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.arc(d.x, d.y, 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeLvl.weather === 'rain') {
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.22)';
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 4, d.y + 12);
        ctx.stroke();
      }
    });

    // --- WORLD SPACE (Camera Translated) ---
    ctx.save();
    ctx.translate(-camX, 0);

    // Platforms
    platforms.forEach((p) => {
      if (p.type === 'bounce') {
        ctx.fillStyle = p.flash > 0 ? '#fdf2f8' : '#ec4899';
        ctx.shadowColor = '#f472b6';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 8);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('▲▲▲', p.x + p.w / 2, p.y + 16);
      } else if (p.type === 'synth') {
        const colors = ['#a855f7', '#ec4899', '#38bdf8', '#fbbf24'];
        const col = colors[(p.synthIdx || 0) % 4];
        ctx.fillStyle = p.flash > 0 ? '#ffffff' : col;
        ctx.shadowColor = col;
        ctx.shadowBlur = p.flash > 0 ? 22 : 10;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 6);
        ctx.fill();
        ctx.shadowBlur = 0;
      } else if (p.type === 'moving') {
        ctx.fillStyle = '#78350f';
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 6);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = '#140b2e';
        ctx.strokeStyle = c3;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 6);
        ctx.fill();
        ctx.stroke();
        // Top neon trim
        ctx.fillStyle = c3;
        ctx.fillRect(p.x + 3, p.y, p.w - 6, 4);
      }
    });

    // Hazards (Spikes & Rhythm Lasers)
    hazards.forEach((h) => {
      if (h.type === 'spikes') {
        ctx.fillStyle = '#fb7185';
        const count = Math.max(2, Math.floor(h.w / 16));
        const sw = h.w / count;
        for (let i = 0; i < count; i++) {
          ctx.beginPath();
          ctx.moveTo(h.x + i * sw, h.y + h.h);
          ctx.lineTo(h.x + i * sw + sw / 2, h.y);
          ctx.lineTo(h.x + (i + 1) * sw, h.y + h.h);
          ctx.fill();
        }
      } else if (h.type === 'laser') {
        const phase = (tick % h.period) / h.period;
        const active = phase < 0.52;
        const warning = phase > 0.85;
        if (active) {
          ctx.save();
          ctx.shadowColor = '#fb7185';
          ctx.shadowBlur = 16;
          ctx.fillStyle = '#fb7185';
          ctx.fillRect(h.x, h.y, h.w, h.h);
          ctx.fillStyle = '#fff';
          ctx.fillRect(h.x + 4, h.y, h.w - 8, h.h);
          ctx.restore();
        } else if (warning) {
          ctx.strokeStyle = 'rgba(251, 113, 133, 0.55)';
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.moveTo(h.x + h.w / 2, h.y);
          ctx.lineTo(h.x + h.w / 2, h.y + h.h);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
    });

    // Music Notes
    notes.forEach((n) => {
      if (n.collected) return;
      const bob = Math.sin(tick * 0.08 + n.x) * 4;
      ctx.save();
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('♪', n.x, n.y + bob);
      ctx.restore();
    });

    // Stage Crystals
    crystals.forEach((c) => {
      if (c.collected) return;
      const bob = Math.sin(tick * 0.07 + c.x) * 6;
      ctx.save();
      ctx.translate(c.x, c.y + bob);
      ctx.shadowColor = '#f472b6';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(13, 0);
      ctx.lineTo(0, 16);
      ctx.lineTo(-13, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fdf2f8';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Exit Portal Door
    if (activeLvl.portal) {
      const unlocked = crystals.every((c) => c.collected);
      const px = activeLvl.portal.x;
      const py = activeLvl.portal.y;
      ctx.save();
      ctx.shadowColor = unlocked ? '#34d399' : '#64748b';
      ctx.shadowBlur = unlocked ? 24 : 4;
      ctx.fillStyle = unlocked ? 'rgba(52, 211, 153, 0.28)' : 'rgba(30, 41, 59, 0.6)';
      ctx.strokeStyle = unlocked ? '#34d399' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(px - 26, py - 38, 52, 76, 26);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(unlocked ? '✦' : '🔒', px, py + 6);
      ctx.font = '700 11px Outfit, sans-serif';
      ctx.fillStyle = unlocked ? '#a7f3d0' : '#cbd5e1';
      ctx.fillText(unlocked ? 'PORTAIL OUVERT!' : 'PRENDS LES CRISTAUX', px, py - 48);
      ctx.restore();
    }

    // Enemies
    enemies.forEach((e) => {
      if (!e.alive) return;
      const bob = Math.sin(tick * 0.1 + e.x) * 3;
      ctx.save();
      ctx.translate(e.x + e.w / 2, e.y + e.h / 2 + bob);
      ctx.shadowColor = '#fb7185';
      ctx.shadowBlur = 12;
      ctx.fillStyle = e.hurtFlash > 0 ? '#ffffff' : e.type === 'guard' ? '#9f1239' : '#4c1d95';
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glowing eyes
      ctx.fillStyle = '#fde047';
      ctx.fillRect(e.dir * 3 - 5, -4, 4, 4);
      ctx.fillRect(e.dir * 3 + 2, -4, 4, 4);
      ctx.restore();
    });

    // Final Boss: L'Ombre du Silence
    if (boss && !boss.defeated) {
      ctx.save();
      ctx.translate(boss.x, boss.y);
      ctx.shadowColor = '#f472b6';
      ctx.shadowBlur = 28;
      ctx.fillStyle = boss.hurtFlash > 0 ? '#ffffff' : '#1e0b3a';
      ctx.strokeStyle = boss.hp <= 5 ? '#fb7185' : '#c084fc';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Crown / Horns
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(-22, -32);
      ctx.lineTo(-10, -52);
      ctx.lineTo(0, -36);
      ctx.lineTo(10, -52);
      ctx.lineTo(22, -32);
      ctx.closePath();
      ctx.fill();

      // Glowing Boss Eyes
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.arc(-13, -4, 6, 0, Math.PI * 2);
      ctx.arc(13, -4, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Enemy Shots
    enemyShots.forEach((s) => {
      ctx.save();
      ctx.shadowColor = '#fb7185';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Player Army Bomb Pulses
    pulses.forEach((b) => {
      ctx.save();
      ctx.shadowColor = '#e879f9';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#f5d0fe';
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    });

    // Player Sprite (Backstage Hero with Army Bomb Lightstick!)
    if (player.invuln % 6 < 4) {
      ctx.save();
      ctx.translate(player.x + player.w / 2, player.y + player.h);
      ctx.scale(player.squashX, player.squashY);

      // Jacket Body
      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.roundRect(-11, -24, 22, 20, 6);
      ctx.fill();

      // Running legs
      const legSwing = player.grounded && Math.abs(player.vx) > 0.5 ? Math.sin(player.walkAnim) * 5 : 0;
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(-7 + legSwing, -5, 5, 6);
      ctx.fillRect(2 - legSwing, -5, 5, 6);

      // Head
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(0, -31, 9.5, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(player.facing > 0 ? 2 : -5, -33, 3, 3);

      // Neon Headphones
      ctx.strokeStyle = '#f472b6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -32, 10.5, Math.PI, 0);
      ctx.stroke();

      // Glowing Army Bomb held forward
      const lx = player.facing * 15;
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(lx, -12);
      ctx.lineTo(lx, -22);
      ctx.stroke();
      ctx.shadowColor = '#e879f9';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(lx, -25, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Particles
    particles.forEach((pt) => {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Floating Score / Action Popups
    popups.forEach((pp) => {
      ctx.globalAlpha = Math.min(1, pp.life / 20);
      ctx.fillStyle = pp.color;
      ctx.font = '800 15px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pp.text, pp.x, pp.y);
    });
    ctx.globalAlpha = 1;

    ctx.restore(); // End World Space

    // --- SCREEN SPACE DIEGETIC VIDEO GAME HUD ---
    if (mode === 'playing' || mode === 'paused') {
      // Top-left Hearts & Score
      ctx.fillStyle = 'rgba(7, 4, 22, 0.72)';
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(14, 12, 235, 42, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'left';
      for (let i = 0; i < player.maxHp; i++) {
        ctx.fillStyle = i < player.hp ? '#fb7185' : 'rgba(255,255,255,0.18)';
        ctx.fillText('♥', 26 + i * 24, 39);
      }
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 15px JetBrains Mono, monospace';
      ctx.fillText(`PTS ${progress.score}`, 108, 38);

      // Top-center Objective or Boss HP Bar
      if (boss && !boss.defeated) {
        ctx.fillStyle = 'rgba(7, 4, 22, 0.8)';
        ctx.beginPath();
        ctx.roundRect(VW / 2 - 170, 12, 340, 42, 10);
        ctx.fill();
        ctx.fillStyle = '#f472b6';
        ctx.font = '800 11px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(boss.name, VW / 2, 27);
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.fillRect(VW / 2 - 145, 34, 290, 11);
        ctx.fillStyle = boss.hp <= 5 ? '#fb7185' : '#c084fc';
        ctx.fillRect(VW / 2 - 145, 34, (boss.hp / boss.maxHp) * 290, 11);
      } else {
        const got = crystals.filter((c) => c.collected).length;
        ctx.fillStyle = 'rgba(7, 4, 22, 0.72)';
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.35)';
        ctx.beginPath();
        ctx.roundRect(VW / 2 - 145, 12, 290, 42, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e9d5ff';
        ctx.font = '700 13px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${activeLvl.city.toUpperCase()} • CRISTAUX ${got}/${crystals.length}`, VW / 2, 38);
      }

      // Top-right Combo badge
      if (combo >= 2) {
        ctx.fillStyle = '#f472b6';
        ctx.font = '900 16px Outfit, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`COMBO x${combo}!`, VW - 20, 38);
      }

      // Level Start Tip Banner
      if (tipTimer > 0) {
        ctx.globalAlpha = Math.min(1, tipTimer / 40);
        ctx.fillStyle = 'rgba(7, 4, 22, 0.82)';
        ctx.strokeStyle = 'rgba(244, 114, 182, 0.45)';
        ctx.beginPath();
        ctx.roundRect(VW / 2 - 330, VH - 48, 660, 34, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.font = '600 13px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(activeLvl.tip, VW / 2, VH - 26);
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

  // --- Controls & Events ---
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'q' || k === 'a') input.left = true;
    if (k === 'arrowright' || k === 'd') input.right = true;
    if ((k === 'arrowup' || k === 'z' || k === 'w' || e.code === 'Space') && !e.repeat) {
      if (mode === 'playing') {
        e.preventDefault();
        input.jumpPressed = true;
      }
    }
    if ((k === 'x' || k === 'e' || e.key === 'Shift') && !e.repeat) {
      if (mode === 'playing') {
        e.preventDefault();
        input.pulsePressed = true;
      }
    }
    if (k === 'r' && mode === 'playing') {
      loadLevel(levelIdx);
    }
    if (k === 'escape' || k === 'p') {
      togglePause();
    }
  });

  window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'q' || k === 'a') input.left = false;
    if (k === 'arrowright' || k === 'd') input.right = false;
  });

  // Touch Arcade Buttons
  document.querySelectorAll('.t-btn').forEach((btn) => {
    const act = btn.dataset.act;
    const down = (e) => {
      e.preventDefault();
      btn.classList.add('pressed');
      if (act === 'left') input.left = true;
      if (act === 'right') input.right = true;
      if (act === 'jump') input.jumpPressed = true;
      if (act === 'pulse') input.pulsePressed = true;
    };
    const up = () => {
      btn.classList.remove('pressed');
      if (act === 'left') input.left = false;
      if (act === 'right') input.right = false;
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointerleave', up);
    btn.addEventListener('pointercancel', up);
  });

  function togglePause() {
    if (mode === 'playing') {
      mode = 'paused';
      el.pauseOverlay.classList.remove('hidden');
    } else if (mode === 'paused') {
      mode = 'playing';
      el.pauseOverlay.classList.add('hidden');
    }
  }

  function startNewGame(resume) {
    window.boraAudio.init();
    if (resume) {
      const saved = loadProgress();
      if (saved) progress = saved;
    } else {
      progress = { maxUnlocked: 0, completed: [], score: 0, totalNotes: 0, elapsedSec: 0 };
      saveProgress();
    }
    hideAllOverlays();
    mode = 'playing';
    loadLevel(resume ? Math.min(progress.maxUnlocked, window.LEVELS.length - 1) : 0);
  }

  el.btnPlay.addEventListener('click', () => startNewGame(false));
  el.btnContinue.addEventListener('click', () => startNewGame(true));
  el.btnPlayAgain.addEventListener('click', () => startNewGame(false));
  el.btnResume.addEventListener('click', togglePause);
  el.btnPause.addEventListener('click', togglePause);
  el.btnFullReset.addEventListener('click', () => startNewGame(false));
  el.btnRestartLevel.addEventListener('click', () => {
    if (mode === 'playing' || mode === 'paused') {
      hideAllOverlays();
      mode = 'playing';
      loadLevel(levelIdx);
    }
  });
  el.btnNextLevel.addEventListener('click', () => {
    hideAllOverlays();
    mode = 'playing';
    loadLevel(Math.min(levelIdx + 1, window.LEVELS.length - 1));
  });
  el.btnMusic.addEventListener('click', () => {
    const on = window.boraAudio.toggle();
    el.btnMusic.textContent = on ? '🔊' : '🔇';
  });

  // Init
  const saved = loadProgress();
  if (saved && saved.maxUnlocked > 0) {
    progress = saved;
    el.btnContinue.classList.remove('hidden');
  }
  loadLevel(0);
  mode = 'title';
  window.boraAudio.stopMusic();
  requestAnimationFrame(loop);
})();
