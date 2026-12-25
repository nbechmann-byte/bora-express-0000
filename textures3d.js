// STARLIGHT SPIRITS 3D — Procedural Painted CanvasTextures for Cozy Diorama Look
import * as THREE from 'three';

function makeCanvasTex(size, drawFn, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

export function createDioramaTextures() {
  // 1. Weathered Warm Cobblestone Plaza Texture
  const cobble = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#332d44';
    ctx.fillRect(0, 0, s, s);
    const rows = 8;
    const cols = 6;
    const rh = s / rows;
    const cw = s / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const shade = 58 + ((r * 13 + col * 29) % 24);
        ctx.fillStyle = `rgb(${shade + 14}, ${shade + 7}, ${shade + 26})`;
        ctx.beginPath();
        ctx.roundRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4, 5);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,245,230,0.06)';
        ctx.fillRect(col * cw + off + 4, r * rh + 3, cw - 10, 3);
      }
    }
  }, 7, 7);

  // 2. Cozy Red-Brown Café Brick Wall Texture
  const brick = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#3e2522';
    ctx.fillRect(0, 0, s, s);
    const rows = 10;
    const cols = 5;
    const rh = s / rows;
    const cw = s / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const v = ((r * 19 + col * 37) % 22) - 11;
        ctx.fillStyle = `rgb(${128 + v}, ${72 + Math.floor(v * 0.6)}, ${58 + Math.floor(v * 0.5)})`;
        ctx.fillRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
      }
    }
  }, 2, 2);

  // 3. Dark Slate Korean Hanok Ribbed Roof Tiles Texture
  const roofTiles = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#253147';
    ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 24) {
      const g = ctx.createLinearGradient(x, 0, x + 24, 0);
      g.addColorStop(0, '#1a2335');
      g.addColorStop(0.5, '#3b4d6e');
      g.addColorStop(1, '#1a2335');
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 24, s);
    }
    ctx.strokeStyle = 'rgba(10,14,24,0.45)';
    ctx.lineWidth = 2;
    for (let y = 0; y < s; y += 22) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(s, y); ctx.stroke();
    }
  }, 2, 2);

  // 4. Warm Glowing Mullioned Café Window Texture
  const windowWarm = makeCanvasTex(128, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 8, s / 2, s / 2, s * 0.7);
    g.addColorStop(0, '#fff7cc');
    g.addColorStop(0.6, '#ffcc66');
    g.addColorStop(1, '#d97706');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = '#3b241d';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, s - 8, s - 8);
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(s / 2, 0); ctx.lineTo(s / 2, s);
    ctx.moveTo(0, s / 2); ctx.lineTo(s, s / 2);
    ctx.stroke();
  });

  // 5. Striped Cream Café Awning Texture
  const awning = makeCanvasTex(128, (ctx, s) => {
    for (let x = 0; x < s; x += 24) {
      ctx.fillStyle = (x / 24) % 2 === 0 ? '#f3e5d0' : '#c9a986';
      ctx.fillRect(x, 0, 24, s);
    }
  }, 2, 1);

  // 6. Starry Nebula Whale Skin Texture
  const starry = makeCanvasTex(256, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, '#4338ca');
    g.addColorStop(0.5, '#7c3aed');
    g.addColorStop(1, '#38bdf8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 65; i++) {
      const sx = (i * 53) % s;
      const sy = (i * 97) % s;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.2 + (i % 3) * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  return { cobble, brick, roofTiles, windowWarm, awning, starry };
}
