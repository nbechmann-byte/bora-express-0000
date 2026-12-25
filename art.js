// STARLIGHT SPIRITS — Style 3 Illustrated 2.5D Isometric Diorama & Luminous Spirit Art Engine

window.Style3Art = (() => {
  // Load concept backdrop for Title / Battle atmosphere
  const backdropImg = new Image();
  backdropImg.src = 'assets/seoul_backdrop.jpg';

  // Helper: draw isometric diamond
  function isoDiamond(ctx, cx, cy, w, h, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - h / 2);
    ctx.lineTo(cx + w / 2, cy);
    ctx.lineTo(cx, cy + h / 2);
    ctx.lineTo(cx - w / 2, cy);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  }

  // Warm Cobblestone Tile with subtle brick seams & cozy shading
  function drawCobbleTile(ctx, cx, cy, tw, th, kind, gx, gy, zoneId) {
    const isTokyo = zoneId === 'tokyo';
    let base = isTokyo ? '#2b2540' : '#3a3250';
    let seam = 'rgba(18, 12, 34, 0.42)';

    if (kind === 'road') {
      base = isTokyo ? '#221f36' : '#2d2842';
    } else if (kind === 'park') {
      base = isTokyo ? '#263847' : '#2a3d45';
    } else if (kind === 'plaza') {
      base = ((gx + gy) % 2 === 0) ? (isTokyo ? '#3a3352' : '#4a4162') : (isTokyo ? '#342e4a' : '#433b59');
    }

    isoDiamond(ctx, cx, cy, tw + 1, th + 1, base, seam);

    // Subtle cobblestone highlight flecks
    if (kind === 'plaza' || kind === 'road') {
      ctx.fillStyle = 'rgba(255, 240, 220, 0.05)';
      ctx.fillRect(cx - 10, cy - 3, 7, 3);
      ctx.fillRect(cx + 4, cy + 2, 8, 3);
    }
  }

  // Warm Brick Café Starlight OR Traditional Hanok Shop OR Arena (Detailed 2.5D Isometric!)
  function drawDioramaBuilding(ctx, toIso, b, tick) {
    const pTop = toIso(b.x, b.y);
    const pRight = toIso(b.x + b.w, b.y);
    const pBot = toIso(b.x + b.w, b.y + b.h);
    const pLeft = toIso(b.x, b.y + b.h);
    const h = b.height;

    const isCafe = b.interact === 'heal';
    const isShop = b.interact === 'shop';
    const isArena = b.interact && b.interact.startsWith('arena');
    const isTrain = b.interact && b.interact.startsWith('train');

    // Warm ground spill glow in front of building
    const glowX = (pLeft.x + pRight.x) / 2;
    const glowY = pBot.y + 8;
    const gSpill = ctx.createRadialGradient(glowX, glowY, 8, glowX, glowY, 88);
    gSpill.addColorStop(0, isArena ? 'rgba(244, 114, 182, 0.24)' : 'rgba(255, 198, 108, 0.24)');
    gSpill.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gSpill;
    ctx.beginPath();
    ctx.ellipse(glowX, glowY, 88, 46, 0, 0, Math.PI * 2);
    ctx.fill();

    // Left Wall (warm brick or dark wood)
    const wallLeft = isCafe ? '#6e4238' : isShop ? '#46384d' : isArena ? '#43255c' : '#3d2a5c';
    const wallRight = isCafe ? '#522e29' : isShop ? '#32263a' : isArena ? '#2e1642' : '#291a42';

    ctx.fillStyle = wallLeft;
    ctx.strokeStyle = '#1b1126';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pLeft.x, pLeft.y);
    ctx.lineTo(pBot.x, pBot.y);
    ctx.lineTo(pBot.x, pBot.y - h);
    ctx.lineTo(pLeft.x, pLeft.y - h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right Wall
    ctx.fillStyle = wallRight;
    ctx.beginPath();
    ctx.moveTo(pBot.x, pBot.y);
    ctx.lineTo(pRight.x, pRight.y);
    ctx.lineTo(pRight.x, pRight.y - h);
    ctx.lineTo(pBot.x, pBot.y - h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing Amber Windows (2 rows on left & right walls!)
    const drawWin = (x1, y1, x2, y2, yOff, wRatio) => {
      const mx = x1 + (x2 - x1) * wRatio;
      const my = y1 + (y2 - y1) * wRatio - yOff;
      ctx.save();
      ctx.shadowColor = '#ffb74d';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#ffe082';
      ctx.beginPath();
      ctx.roundRect(mx - 8, my - 9, 16, 16, 3);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = '#3b241d';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(mx - 8, my - 9, 16, 16);
      ctx.beginPath();
      ctx.moveTo(mx, my - 9); ctx.lineTo(mx, my + 7);
      ctx.moveTo(mx - 8, my - 1); ctx.lineTo(mx + 8, my - 1);
      ctx.stroke();
    };

    if (!isTrain) {
      drawWin(pLeft.x, pLeft.y, pBot.x, pBot.y, h * 0.35, 0.32);
      drawWin(pLeft.x, pLeft.y, pBot.x, pBot.y, h * 0.35, 0.7);
      drawWin(pBot.x, pBot.y, pRight.x, pRight.y, h * 0.35, 0.35);
      drawWin(pBot.x, pBot.y, pRight.x, pRight.y, h * 0.35, 0.72);
      if (h >= 50) {
        drawWin(pLeft.x, pLeft.y, pBot.x, pBot.y, h * 0.72, 0.32);
        drawWin(pLeft.x, pLeft.y, pBot.x, pBot.y, h * 0.72, 0.7);
        drawWin(pBot.x, pBot.y, pRight.x, pRight.y, h * 0.72, 0.5);
      }
    }

    // Striped Café Awning on Café & Shop
    if (isCafe || isShop) {
      ctx.fillStyle = isCafe ? '#e7d5bc' : '#f5d0fe';
      ctx.strokeStyle = '#2d1c2e';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pLeft.x + 6, pLeft.y - h * 0.52);
      ctx.lineTo(pBot.x - 4, pBot.y - h * 0.52);
      ctx.lineTo(pBot.x - 10, pBot.y - h * 0.36);
      ctx.lineTo(pLeft.x - 2, pLeft.y - h * 0.36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Hanging glowing paper lantern
      const lx = pBot.x - 6;
      const ly = pBot.y - h * 0.3;
      ctx.save();
      ctx.shadowColor = '#ffb74d';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#ffecb3';
      ctx.beginPath();
      ctx.ellipse(lx, ly, 5, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Pitched Hanok / Cozy Sloped Roof (looks 10x more diorama than a flat top!)
    const roofCol = isCafe ? '#384664' : isShop ? '#2c3d59' : isArena ? '#6b21a8' : '#4c1d95';
    const ridgeX = (pTop.x + pBot.x) / 2;
    const ridgeY = (pTop.y + pBot.y) / 2 - h - (isTrain ? 6 : 22);

    ctx.fillStyle = roofCol;
    ctx.strokeStyle = '#181026';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pTop.x, pTop.y - h);
    ctx.lineTo(pRight.x + 4, pRight.y - h + 2);
    ctx.lineTo(pBot.x, pBot.y - h + 4);
    ctx.lineTo(pLeft.x - 4, pLeft.y - h + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!isTrain) {
      // Pitched roof ridge lines
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.moveTo(pLeft.x - 4, pLeft.y - h + 2);
      ctx.lineTo(ridgeX, ridgeY);
      ctx.lineTo(pBot.x, pBot.y - h + 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.moveTo(pBot.x, pBot.y - h + 4);
      ctx.lineTo(ridgeX, ridgeY);
      ctx.lineTo(pRight.x + 4, pRight.y - h + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Arena Neon Crown Glow
    if (isArena) {
      ctx.save();
      ctx.shadowColor = '#f472b6';
      ctx.shadowBlur = 16;
      ctx.strokeStyle = '#f472b6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pLeft.x, pLeft.y - h);
      ctx.lineTo(pBot.x, pBot.y - h + 2);
      ctx.lineTo(pRight.x, pRight.y - h);
      ctx.stroke();
      ctx.restore();
    }

    // Clean Floating Cozy Signboard
    const cx = (pTop.x + pBot.x) / 2;
    const cy = ridgeY - 12;
    ctx.fillStyle = 'rgba(18, 12, 36, 0.88)';
    ctx.strokeStyle = isArena ? '#f472b6' : '#fbbf24';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(cx - 56, cy - 10, 112, 20, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fef3c7';
    ctx.font = '700 10.5px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, cx, cy + 4);
  }

  // Diagonal Elevated Metro Viaduct + Purple Bora-Express Train (matching Concept Image!)
  function drawElevatedMetro(ctx, VW, tick) {
    ctx.save();
    // Diagonal viaduct along top-right of the scene
    ctx.translate(VW * 0.56, 48);
    ctx.rotate(0.42);

    // Concrete bridge deck
    ctx.fillStyle = '#47435e';
    ctx.strokeStyle = '#1d172e';
    ctx.lineWidth = 2;
    ctx.fillRect(-360, 0, 900, 38);
    ctx.strokeRect(-360, 0, 900, 38);

    // Support pillars
    ctx.fillStyle = '#312c45';
    for (let px = -240; px < 480; px += 180) {
      ctx.fillRect(px, 38, 28, 86);
      ctx.strokeRect(px, 38, 28, 86);
    }

    // Steel rails
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(-360, 12, 900, 3);
    ctx.fillRect(-360, 24, 900, 3);

    // Animated Purple & White Bora-Express Metro Train
    const trainX = ((tick * 1.15) % 1080) - 420;
    for (let car = 0; car < 3; car++) {
      const cx = trainX + car * 116;
      ctx.save();
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#9333ea';
      ctx.strokeStyle = '#2e1065';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx, -24, 110, 34, 7);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // White roof & stripe
      ctx.fillStyle = '#e9d5ff';
      ctx.fillRect(cx + 4, -22, 102, 6);
      // Glowing warm amber windows
      ctx.fillStyle = '#fde68a';
      for (let w = 0; w < 4; w++) {
        ctx.beginPath();
        ctx.roundRect(cx + 10 + w * 24, -12, 17, 13, 3);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // Detailed Illustrated Props (Sakura Tree, Tiered Fountain, Warm Lamp, Bench, Hedge)
  function drawDioramaProp(ctx, cx, cy, type, tick) {
    if (type === 'tree') {
      // Ground shadow
      ctx.fillStyle = 'rgba(10, 6, 24, 0.35)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 24, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Textured trunk
      ctx.fillStyle = '#5a3928';
      ctx.strokeStyle = '#261510';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 5, cy + 2);
      ctx.lineTo(cx - 3, cy - 26);
      ctx.lineTo(cx + 4, cy - 26);
      ctx.lineTo(cx + 6, cy + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Layered Pastel Sakura Blossoms (shadow -> mid -> highlight)
      const sway = Math.sin(tick * 0.03 + cx) * 1.5;
      const puffs = [
        { dx: -14, dy: -28, r: 15, c: '#db6e9c' },
        { dx: 14, dy: -26, r: 15, c: '#c95c8c' },
        { dx: 0, dy: -36, r: 19, c: '#f29bc0' },
        { dx: -8, dy: -38, r: 12, c: '#fbcfe8' },
        { dx: 8, dy: -34, r: 11, c: '#f9a8d4' }
      ];
      puffs.forEach((pf) => {
        ctx.fillStyle = pf.c;
        ctx.beginPath();
        ctx.arc(cx + pf.dx + sway, cy + pf.dy, pf.r, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (type === 'fountain') {
      // Multi-tiered Stone Fountain (exact centerpiece of Style 3!)
      ctx.fillStyle = 'rgba(8, 5, 22, 0.4)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 6, 36, 19, 0, 0, Math.PI * 2);
      ctx.fill();

      // Outer stone basin
      ctx.fillStyle = '#7b879e';
      ctx.strokeStyle = '#252b3b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 33, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glowing turquoise water
      const wg = ctx.createRadialGradient(cx, cy - 2, 3, cx, cy - 2, 27);
      wg.addColorStop(0, '#bae6fd');
      wg.addColorStop(0.6, '#38bdf8');
      wg.addColorStop(1, '#1e3a5f');
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 2, 27, 13, 0, 0, Math.PI * 2);
      ctx.fill();

      // Animated water ripple
      const rip = 6 + (tick % 36) * 0.55;
      ctx.strokeStyle = `rgba(255,255,255,${1 - (tick % 36) / 36})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 2, rip, rip * 0.48, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Center pedestal & upper bowl
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(cx - 4, cy - 20, 8, 18);
      ctx.beginPath();
      ctx.ellipse(cx, cy - 20, 12, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Sparkling water spray arcs
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
      ctx.lineWidth = 1.5;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx, cy - 28);
        ctx.quadraticCurveTo(cx + dir * 10, cy - 34 + Math.sin(tick * 0.2) * 2, cx + dir * 14, cy - 6);
        ctx.stroke();
      }
    } else if (type === 'lamp') {
      // Cozy Warm Amber Streetlamp Pool
      const glow = ctx.createRadialGradient(cx, cy, 5, cx, cy, 68);
      glow.addColorStop(0, 'rgba(255, 200, 95, 0.36)');
      glow.addColorStop(0.55, 'rgba(255, 175, 70, 0.12)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 68, 36, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy + 2);
      ctx.lineTo(cx, cy - 38);
      ctx.stroke();

      ctx.save();
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.roundRect(cx - 5, cy - 46, 10, 11, 3);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy - 46);
      ctx.lineTo(cx, cy - 52);
      ctx.lineTo(cx + 8, cy - 46);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'heal_pillar') {
      // Glowing Starlight Crystal Shrine
      ctx.save();
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#10b981';
      ctx.strokeStyle = '#ecfdf5';
      ctx.lineWidth = 1.5;
      const bob = Math.sin(tick * 0.08) * 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 38 + bob);
      ctx.lineTo(cx + 10, cy - 22 + bob);
      ctx.lineTo(cx, cy - 6 + bob);
      ctx.lineTo(cx - 10, cy - 22 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // Illustrated Chibi Trainer Avatar (matching Style 3 concept art!)
  function drawIllustratedTrainer(ctx, cx, cy, outfit, hair, isWalking, facing, tick) {
    const bob = isWalking ? Math.abs(Math.sin(tick * 0.25)) * 4 : Math.sin(tick * 0.06) * 1;
    const leg = isWalking ? Math.sin(tick * 0.25) * 4 : 0;

    ctx.save();
    ctx.translate(cx, cy);

    // Soft ground shadow
    ctx.fillStyle = 'rgba(8, 4, 22, 0.45)';
    ctx.beginPath();
    ctx.ellipse(0, 3, 13, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sneakers & Legs
    ctx.strokeStyle = '#1b1126';
    ctx.lineWidth = 1.8;
    ctx.fillStyle = '#e2d4f0';
    ctx.fillRect(-6 + leg * 0.4, -7 - bob, 4, 8);
    ctx.fillRect(2 - leg * 0.4, -7 - bob, 4, 8);
    ctx.fillStyle = outfit.jacket;
    ctx.beginPath();
    ctx.roundRect(-7 + leg * 0.4, -2 - bob, 6, 4, 2);
    ctx.roundRect(1 - leg * 0.4, -2 - bob, 6, 4, 2);
    ctx.fill();
    ctx.stroke();

    // Skirt / Shorts
    ctx.fillStyle = '#27233a';
    ctx.beginPath();
    ctx.roundRect(-9, -12 - bob, 18, 7, 3);
    ctx.fill();
    ctx.stroke();

    // Purple Zip Hoodie Torso
    ctx.fillStyle = outfit.jacket;
    ctx.beginPath();
    ctx.roundRect(-11, -25 - bob, 22, 15, 6);
    ctx.fill();
    ctx.stroke();
    // Hoodie center zipper & drawstrings
    ctx.strokeStyle = outfit.accent;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -24 - bob);
    ctx.lineTo(0, -11 - bob);
    ctx.stroke();

    // Chibi Head (warm illustrated skin + dark outline)
    ctx.fillStyle = '#ffe0c8';
    ctx.strokeStyle = '#24162b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -35 - bob, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Hair with bangs
    ctx.fillStyle = hair.color;
    ctx.beginPath();
    ctx.arc(0, -37 - bob, 13.2, Math.PI * 0.92, Math.PI * 2.08);
    ctx.lineTo(11, -30 - bob);
    ctx.lineTo(5, -36 - bob);
    ctx.lineTo(0, -32 - bob);
    ctx.lineTo(-6, -36 - bob);
    ctx.lineTo(-11, -30 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Expressive Anime Eyes + Cheek Blush
    const ex = facing * 2;
    ctx.fillStyle = '#1e1326';
    ctx.beginPath();
    ctx.ellipse(-4 + ex, -33 - bob, 2, 2.7, 0, 0, Math.PI * 2);
    ctx.ellipse(4 + ex, -33 - bob, 2, 2.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-4.6 + ex, -35 - bob, 1.3, 1.3);
    ctx.fillRect(3.4 + ex, -35 - bob, 1.3, 1.3);
    ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
    ctx.beginPath();
    ctx.arc(-7 + ex, -30 - bob, 2.2, 0, Math.PI * 2);
    ctx.arc(7 + ex, -30 - bob, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Studio Headphones
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -36 - bob, 14, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
    ctx.fillStyle = outfit.accent;
    ctx.strokeStyle = '#1e1326';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-16, -39 - bob, 5, 9, 2.5);
    ctx.roundRect(11, -39 - bob, 5, 9, 2.5);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // Illustrated Luminous Spirits (Custom Canvas Art — NO OS Emojis!)
  function drawLuminousSpirit(ctx, speciesId, cx, cy, scale, tick, auraOverride) {
    const sp = window.SPIRIT_SPECIES[speciesId] || window.SPIRIT_SPECIES.whale;
    const glowColor = auraOverride || sp.color;
    const bob = Math.sin(tick * 0.09 + cx) * 4 * scale;

    ctx.save();
    ctx.translate(cx, cy + bob);
    ctx.scale(scale, scale);

    // Outer luminous aura
    const ag = ctx.createRadialGradient(0, 0, 4, 0, 0, 32);
    ag.addColorStop(0, glowColor);
    ag.addColorStop(0.5, 'rgba(168, 85, 247, 0.25)');
    ag.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = ag;
    ctx.beginPath();
    ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 16;

    if (speciesId === 'whale') {
      // Starry Cosmic Whale (exact look from Style 3!)
      const wg = ctx.createLinearGradient(-22, -10, 20, 10);
      wg.addColorStop(0, '#6366f1');
      wg.addColorStop(0.5, '#7c3aed');
      wg.addColorStop(1, '#38bdf8');
      ctx.fillStyle = wg;
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(20, 2);
      ctx.quadraticCurveTo(18, -14, -4, -10);
      ctx.quadraticCurveTo(-16, -6, -24, -14);
      ctx.quadraticCurveTo(-20, -2, -26, 4);
      ctx.quadraticCurveTo(-14, 4, -6, 10);
      ctx.quadraticCurveTo(12, 14, 20, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Stardust speckles inside whale
      ctx.fillStyle = '#ffffff';
      [[-4, -3], [4, -4], [9, 1], [-10, 0], [1, 4]].forEach(([sx, sy]) => {
        ctx.beginPath(); ctx.arc(sx, sy, 1.3, 0, Math.PI * 2); ctx.fill();
      });
      // Eye
      ctx.beginPath(); ctx.arc(12, -1, 1.8, 0, Math.PI * 2); ctx.fill();
    } else if (speciesId === 'cat') {
      // Glowing Golden Musical Cat with Treble-Clef Tail (exact look from Style 3!)
      const cg = ctx.createRadialGradient(0, -4, 2, 0, 0, 20);
      cg.addColorStop(0, '#fef08a');
      cg.addColorStop(1, '#f59e0b');
      ctx.fillStyle = cg;
      ctx.strokeStyle = '#fffbeb';
      ctx.lineWidth = 2;
      // Body
      ctx.beginPath();
      ctx.ellipse(0, 6, 11, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Head & pointed ears
      ctx.beginPath();
      ctx.arc(0, -8, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-9, -13); ctx.lineTo(-10, -23); ctx.lineTo(-2, -17);
      ctx.moveTo(9, -13); ctx.lineTo(10, -23); ctx.lineTo(2, -17);
      ctx.fill();
      ctx.stroke();
      // Glowing musical tail curl
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(9, 10);
      ctx.bezierCurveTo(22, 6, 20, -10, 14, -4);
      ctx.stroke();
      // Eyes
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-4, -8, 2, 0, Math.PI * 2); ctx.arc(4, -8, 2, 0, Math.PI * 2); ctx.fill();
    } else if (speciesId === 'fox') {
      // Electric Neon Cyan Fox
      ctx.fillStyle = '#0ea5e9';
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 6, 12, 10, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-11, -6); ctx.lineTo(0, 2); ctx.lineTo(11, -6); ctx.lineTo(8, -19); ctx.lineTo(2, -11); ctx.lineTo(-2, -11); ctx.lineTo(-8, -19);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Luminous tail
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.ellipse(15, 2, 9, 5, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(-4, -6, 1.8, 0, Math.PI * 2); ctx.arc(4, -6, 1.8, 0, Math.PI * 2); ctx.fill();
    } else if (speciesId === 'smeraldo') {
      // Glowing Pink Smeraldo Blossom Spirit
      ctx.fillStyle = '#f472b6';
      ctx.strokeStyle = '#fdf2f8';
      ctx.lineWidth = 1.8;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + tick * 0.02;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 10, Math.sin(a) * 10, 8, 5, a, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2e1065';
      ctx.beginPath(); ctx.arc(-2.5, -1, 1.4, 0, Math.PI * 2); ctx.arc(2.5, -1, 1.4, 0, Math.PI * 2); ctx.fill();
    } else {
      // Wolf / Phoenix / Owl / Dragon radiant crystal-creature emblem
      ctx.fillStyle = glowColor;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Glowing wings / horns
      ctx.beginPath();
      ctx.moveTo(-14, 0); ctx.lineTo(-24, -10); ctx.lineTo(-10, -8);
      ctx.moveTo(14, 0); ctx.lineTo(24, -10); ctx.lineTo(10, -8);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-5, -2, 2.2, 0, Math.PI * 2); ctx.arc(5, -2, 2.2, 0, Math.PI * 2); ctx.fill();
    }

    // Floating musical sparkle note
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('♪', 16, -14 + Math.sin(tick * 0.14) * 3);

    ctx.restore();
  }

  return {
    backdropImg,
    drawCobbleTile,
    drawDioramaBuilding,
    drawElevatedMetro,
    drawDioramaProp,
    drawIllustratedTrainer,
    drawLuminousSpirit
  };
})();
