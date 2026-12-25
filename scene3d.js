// STARLIGHT SPIRITS 3D — Large Pokémon-Scale 3D Isometric World Engine (Three.js)
import * as THREE from 'three';
import { createDioramaTextures } from './textures3d.js';

export class StarlightScene3D {
  constructor(mountEl) {
    this.mountEl = mountEl;
    this.textures = createDioramaTextures();

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x131126);
    this.scene.fog = new THREE.FogExp2(0x15112a, 0.011);

    const w = mountEl.clientWidth || 960;
    const h = mountEl.clientHeight || 540;
    const aspect = w / h;
    // Wider, more breathable Pokémon 3D camera frustum + mouse-wheel zoom!
    this.frustum = 14.2;
    this.targetFrustum = 14.2;
    this.camera = new THREE.OrthographicCamera(
      (-this.frustum * aspect) / 2,
      (this.frustum * aspect) / 2,
      this.frustum / 2,
      -this.frustum / 2,
      0.1,
      140
    );

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    mountEl.appendChild(this.renderer.domElement);

    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    this.raycaster = new THREE.Raycaster();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    this.camTarget = new THREE.Vector3(14, 0.6, 34);
    this.moonLight = null;
    this.playerGlow = null;
    this.clickRing = null;
    this.trainGroup = null;
    this.zoneSize = 48;
    this.fountainDrops = [];
    this.petals = null;
    this.wildMeshes = new Map();
    this.playerRig = null;
    this.companionMesh = null;
    this.companionSpecies = null;
    this.companionAura = null;

    this.setupLights();
    this.buildPlayerAvatar();
    this.buildClickRing();

    window.addEventListener('resize', () => this.onResize());
    mountEl.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.targetFrustum = Math.max(9.5, Math.min(20.5, this.targetFrustum + e.deltaY * 0.006));
    }, { passive: false });
  }

  onResize() {
    const w = this.mountEl.clientWidth || 960;
    const h = this.mountEl.clientHeight || 540;
    const aspect = w / h;
    this.camera.left = (-this.frustum * aspect) / 2;
    this.camera.right = (this.frustum * aspect) / 2;
    this.camera.top = this.frustum / 2;
    this.camera.bottom = -this.frustum / 2;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  setupLights() {
    const hemi = new THREE.HemisphereLight(0x98b2f2, 0x261a3b, 1.15);
    this.scene.add(hemi);

    // Directional moonlight whose shadow frustum follows the player across the 48x48 map!
    this.moonLight = new THREE.DirectionalLight(0xdfe8ff, 0.95);
    this.moonLight.castShadow = true;
    this.moonLight.shadow.mapSize.set(2048, 2048);
    this.moonLight.shadow.camera.near = 2;
    this.moonLight.shadow.camera.far = 65;
    this.moonLight.shadow.camera.left = -22;
    this.moonLight.shadow.camera.right = 22;
    this.moonLight.shadow.camera.top = 22;
    this.moonLight.shadow.camera.bottom = -22;
    this.moonLight.shadow.bias = -0.0005;
    this.scene.add(this.moonLight);
    this.scene.add(this.moonLight.target);
  }

  buildClickRing() {
    const geo = new THREE.RingGeometry(0.28, 0.42, 24);
    const mat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
    this.clickRing = new THREE.Mesh(geo, mat);
    this.clickRing.rotation.x = -Math.PI / 2;
    this.clickRing.position.y = 0.08;
    this.clickRing.visible = false;
    this.scene.add(this.clickRing);
  }

  // Exact camera-projected screen movement axes on the XZ ground plane!
  getScreenMoveVectors() {
    const fwd = new THREE.Vector3();
    this.camera.getWorldDirection(fwd);
    fwd.y = 0;
    fwd.normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    return { fwd, right };
  }

  buildPlayerAvatar() {
    const g = new THREE.Group();
    const matSkin = new THREE.MeshStandardMaterial({ color: 0xffdfc4, roughness: 0.6 });
    const matDark = new THREE.MeshStandardMaterial({ color: 0x252036, roughness: 0.7 });
    this.matJacket = new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.5 });
    this.matAccent = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.4, emissive: 0x501540, emissiveIntensity: 0.4 });
    this.matHair = new THREE.MeshStandardMaterial({ color: 0x2d1e2f, roughness: 0.55 });

    const legGeo = new THREE.CapsuleGeometry(0.09, 0.2, 6, 10);
    this.legL = new THREE.Mesh(legGeo, matDark);
    this.legL.position.set(-0.12, 0.18, 0);
    this.legL.castShadow = true;
    this.legR = new THREE.Mesh(legGeo, matDark);
    this.legR.position.set(0.12, 0.18, 0);
    this.legR.castShadow = true;
    g.add(this.legL, this.legR);

    const shoeGeo = new THREE.BoxGeometry(0.16, 0.1, 0.24);
    const shoeL = new THREE.Mesh(shoeGeo, this.matJacket); shoeL.position.set(0, -0.14, 0.04); this.legL.add(shoeL);
    const shoeR = new THREE.Mesh(shoeGeo, this.matJacket); shoeR.position.set(0, -0.14, 0.04); this.legR.add(shoeR);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.46, 14), this.matJacket);
    torso.position.y = 0.56; torso.castShadow = true; g.add(torso);

    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.16), matDark);
    pack.position.set(0, 0.58, -0.24); pack.castShadow = true; g.add(pack);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 16), matSkin);
    head.position.y = 1.04; head.castShadow = true; g.add(head);

    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.345, 18, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), this.matHair);
    hair.position.set(0, 1.07, -0.02); hair.castShadow = true; g.add(hair);

    const eyeGeo = new THREE.SphereGeometry(0.045, 10, 10);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1024 });
    const eyeL = new THREE.Mesh(eyeGeo, eyeMat); eyeL.position.set(-0.11, 1.02, 0.29);
    const eyeR = new THREE.Mesh(eyeGeo, eyeMat); eyeR.position.set(0.11, 1.02, 0.29);
    g.add(eyeL, eyeR);

    const band = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.035, 8, 20, Math.PI), matDark);
    band.position.y = 1.08; g.add(band);
    const cupGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.09, 14);
    const cupL = new THREE.Mesh(cupGeo, this.matAccent); cupL.rotation.z = Math.PI / 2; cupL.position.set(-0.34, 1.05, 0);
    const cupR = new THREE.Mesh(cupGeo, this.matAccent); cupR.rotation.z = Math.PI / 2; cupR.position.set(0.34, 1.05, 0);
    g.add(cupL, cupR);

    // Soft warm lantern aura following the player so nearby cobblestones always glow nicely
    this.playerGlow = new THREE.PointLight(0xffd28a, 1.8, 9.5, 1.5);
    this.playerGlow.position.set(0, 2.2, 0);
    g.add(this.playerGlow);

    this.playerRig = g;
    this.scene.add(g);
  }

  updateAvatarCosmetics(outfit, hair) {
    if (!outfit || !hair) return;
    this.matJacket.color.set(outfit.jacket);
    this.matAccent.color.set(outfit.accent);
    this.matHair.color.set(hair.color);
  }

  createSpirit3D(speciesId, auraOverride = null) {
    const sp = window.SPIRIT_SPECIES[speciesId] || window.SPIRIT_SPECIES.whale;
    const col = new THREE.Color(auraOverride || sp.color);
    const g = new THREE.Group();

    const glowMat = new THREE.MeshStandardMaterial({
      color: col, emissive: col, emissiveIntensity: 0.95, roughness: 0.2, transparent: true, opacity: 0.92
    });

    if (speciesId === 'whale') {
      const whaleMat = new THREE.MeshStandardMaterial({
        map: this.textures.starry, emissive: new THREE.Color(auraOverride || '#6d28d9'), emissiveIntensity: 0.8, roughness: 0.25, transparent: true, opacity: 0.94
      });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 14), whaleMat);
      body.scale.set(1.35, 0.75, 0.8);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.44, 8), glowMat);
      tail.rotation.z = Math.PI / 2; tail.position.x = -0.5;
      const finL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.28), glowMat);
      finL.position.set(0.05, -0.1, 0.26); finL.rotation.y = -0.4;
      const finR = finL.clone(); finR.position.z = -0.26; finR.rotation.y = 0.4;
      g.add(body, tail, finL, finR);
    } else if (speciesId === 'cat') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 14), glowMat);
      body.scale.set(0.95, 1.15, 0.95); body.position.y = -0.05;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 14), glowMat); head.position.y = 0.25;
      const earGeo = new THREE.ConeGeometry(0.08, 0.18, 6);
      const earL = new THREE.Mesh(earGeo, glowMat); earL.position.set(-0.12, 0.45, 0);
      const earR = new THREE.Mesh(earGeo, glowMat); earR.position.set(0.12, 0.45, 0);
      const tail = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 8, 16, Math.PI * 1.4), glowMat);
      tail.position.set(0.22, 0.08, -0.08);
      g.add(body, head, earL, earR, tail);
    } else if (speciesId === 'smeraldo') {
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      g.add(center);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const pet = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), glowMat);
        pet.scale.set(1.2, 0.5, 0.8); pet.position.set(Math.cos(a) * 0.24, 0, Math.sin(a) * 0.24); pet.rotation.y = -a;
        g.add(pet);
      }
    } else {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 1), glowMat);
      const earL = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.26, 6), glowMat); earL.position.set(-0.14, 0.32, 0);
      const earR = earL.clone(); earR.position.x = 0.14;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.028, 8, 20), glowMat); halo.rotation.x = Math.PI / 2;
      g.add(core, earL, earR, halo);
    }
    return g;
  }

  loadZone(zone, wildEntities) {
    while (this.worldGroup.children.length > 0) this.worldGroup.remove(this.worldGroup.children[0]);
    this.wildMeshes.clear();
    this.fountainDrops = [];
    this.zoneSize = zone.size;

    const size = zone.size;
    const isTokyo = zone.id === 'tokyo';
    this.scene.background = new THREE.Color(isTokyo ? 0x100c22 : 0x15122b);

    // 1. Massive Textured Cobblestone Base Ground
    const ground = new THREE.Mesh(
      new THREE.BoxGeometry(size + 14, 0.8, size + 14),
      new THREE.MeshStandardMaterial({ map: this.textures.cobble, roughness: isTokyo ? 0.5 : 0.8 })
    );
    ground.position.set(size / 2, -0.4, size / 2);
    ground.receiveShadow = true;
    this.worldGroup.add(ground);

    // 2. Paved City Avenues
    const roadMat = new THREE.MeshStandardMaterial({ map: this.textures.road, roughness: 0.72 });
    (zone.roads || []).forEach((r) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(r.w, 0.04, r.h), roadMat);
      mesh.position.set(r.x + r.w / 2, 0.02, r.y + r.h / 2);
      mesh.receiveShadow = true;
      this.worldGroup.add(mesh);
    });

    // 3. Lush Textured Grass Park Lawns with Stone Curbs
    const grassMat = new THREE.MeshStandardMaterial({ map: this.textures.grass, roughness: 0.92 });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8 });
    (zone.parks || []).forEach((pk) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(pk.w + 0.35, 0.08, pk.h + 0.35), curbMat);
      curb.position.set(pk.x + pk.w / 2, 0.04, pk.y + pk.h / 2);
      curb.receiveShadow = true;
      const lawn = new THREE.Mesh(new THREE.BoxGeometry(pk.w, 0.1, pk.h), grassMat);
      lawn.position.set(pk.x + pk.w / 2, 0.05, pk.y + pk.h / 2);
      lawn.receiveShadow = true;
      this.worldGroup.add(curb, lawn);
    });

    // 4. Shimmering 3D River + Arched Wooden Bridges!
    if (zone.river) {
      const rv = zone.river;
      const water = new THREE.Mesh(
        new THREE.BoxGeometry(rv.w, 0.12, size + 8),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0369a1, emissiveIntensity: 0.65, roughness: 0.15, metalness: 0.2 })
      );
      water.position.set(rv.x + rv.w / 2, 0.02, size / 2);
      this.worldGroup.add(water);

      const bridgeMat = new THREE.MeshStandardMaterial({ map: this.textures.woodBridge, roughness: 0.75 });
      const railMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.7 });
      rv.bridges.forEach((bz) => {
        const bg = new THREE.Group();
        const deck = new THREE.Mesh(new THREE.BoxGeometry(rv.w + 1.4, 0.16, 3.0), bridgeMat);
        deck.position.y = 0.14;
        deck.receiveShadow = true;
        deck.castShadow = true;
        const r1 = new THREE.Mesh(new THREE.BoxGeometry(rv.w + 1.4, 0.42, 0.14), railMat);
        r1.position.set(0, 0.38, -1.42); r1.castShadow = true;
        const r2 = r1.clone(); r2.position.z = 1.42;
        bg.add(deck, r1, r2);
        bg.position.set(rv.x + rv.w / 2, 0, bz);
        this.worldGroup.add(bg);
      });
    }

    // 5. Elevated Concrete Metro Viaduct + 3D Purple Bora-Express Train along North Edge!
    this.buildMetroViaduct3D(size);

    // 6. Rich Varied Buildings across all Districts
    zone.buildings.forEach((b) => this.buildDioramaBuilding3D(b));

    // 7. Props (Sakura Trees, Fountain, Benches, Streetlamps, Heal Crystals)
    zone.props.forEach((p) => this.buildProp3D(p));

    // 8. NPCs
    zone.npcs.forEach((npc, idx) => {
      const colors = [0xec4899, 0x3b82f6, 0x10b981, 0xf59e0b];
      const nRig = this.createSimpleNPC(colors[idx % colors.length]);
      nRig.position.set(npc.x, 0, npc.y);
      this.worldGroup.add(nRig);
    });

    // 9. Roaming 3D Luminous Wild Spirits
    wildEntities.forEach((w) => {
      const mesh = this.createSpirit3D(w.species, null);
      mesh.position.set(w.x, 0.72, w.y);
      this.worldGroup.add(mesh);
      this.wildMeshes.set(w.id, mesh);
    });

    // 10. Wide-Area 3D Floating Sakura Petals / Rain
    const count = 220;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = Math.random() * size;
      pos[i * 3 + 1] = 0.4 + Math.random() * 6.5;
      pos[i * 3 + 2] = Math.random() * size;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.petals = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: isTokyo ? 0xbae6fd : 0xf9a8d4, size: 0.16, transparent: true, opacity: 0.82 })
    );
    this.worldGroup.add(this.petals);

    // Snap camera immediately to player spawn
    this.camTarget.set(zone.spawn.x, 0.6, zone.spawn.y);
  }

  buildDioramaBuilding3D(b) {
    const g = new THREE.Group();
    const w = b.w;
    const d = b.h;
    const st = b.style || 'brick';
    const h = st === 'arena' ? 3.8 : st === 'neon' ? 3.2 : st === 'cafe' ? 2.6 : st === 'station' ? 2.2 : 2.1;

    const wallColor =
      st === 'cafe' || st === 'brick' ? 0xffffff :
      st === 'arena' ? 0x4c1d95 :
      st === 'neon' ? 0x1e1b4b :
      st === 'studio' ? 0x2e1f4d :
      st === 'station' ? 0x3b2a5e : 0x4b3c54;

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({
        map: (st === 'cafe' || st === 'brick') ? this.textures.brick : null,
        color: wallColor,
        roughness: 0.78
      })
    );
    body.position.y = h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Roof style per architecture type
    if (st === 'hanok' || st === 'cafe' || st === 'brick') {
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(Math.max(w, d) * 0.76, 1.15, 4),
        new THREE.MeshStandardMaterial({ map: this.textures.roofTiles, roughness: 0.55 })
      );
      roof.position.y = h + 0.56;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      g.add(roof);
    } else if (st === 'arena') {
      const dome = new THREE.Mesh(
        new THREE.CylinderGeometry(w * 0.42, w * 0.52, 0.9, 12),
        new THREE.MeshStandardMaterial({ color: 0x9333ea, emissive: 0x581c87, emissiveIntensity: 0.5, roughness: 0.35 })
      );
      dome.position.y = h + 0.45;
      dome.castShadow = true;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(w * 0.46, 0.08, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0xf472b6 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = h + 0.1;
      g.add(dome, ring);
    } else {
      // Modern flat roof with glowing neon billboard sign!
      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.16, 0.18, d + 0.16),
        new THREE.MeshStandardMaterial({ color: st === 'neon' ? 0x38bdf8 : 0xc084fc, emissive: st === 'neon' ? 0x0284c7 : 0x7e22ce, emissiveIntensity: 0.7 })
      );
      trim.position.y = h + 0.08;
      g.add(trim);
    }

    // Glowing Mullioned Windows
    const winMat = new THREE.MeshStandardMaterial({
      map: this.textures.windowWarm,
      emissive: new THREE.Color(st === 'neon' ? 0x38bdf8 : st === 'arena' ? 0xf472b6 : 0xffb74d),
      emissiveIntensity: 0.85
    });
    const cols = w > 4.5 ? [-1.5, 0, 1.5] : [-w * 0.26, w * 0.26];
    cols.forEach((wx) => {
      const wf = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.7), winMat);
      wf.position.set(wx, h * 0.36, d / 2 + 0.03);
      g.add(wf);
      if (h >= 2.5) {
        const wf2 = wf.clone();
        wf2.position.y = h * 0.72;
        g.add(wf2);
      }
    });

    // Awning & Outdoor Bistro Table on Café / Hanok
    if (st === 'cafe' || st === 'hanok') {
      const awn = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.86, 0.08, 0.72),
        new THREE.MeshStandardMaterial({ map: this.textures.awning, roughness: 0.7 })
      );
      awn.position.set(0, 1.25, d / 2 + 0.3);
      awn.rotation.x = 0.28;
      awn.castShadow = true;
      g.add(awn);
    }
    if (st === 'cafe') {
      const tMat = new THREE.MeshStandardMaterial({ color: 0x854d27, roughness: 0.65 });
      [-0.7, 0.7].forEach((tx) => {
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 12), tMat);
        top.position.set(tx, 0.44, d / 2 + 0.85); top.castShadow = true;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.44, 8), tMat);
        leg.position.set(tx, 0.22, d / 2 + 0.85);
        g.add(top, leg);
      });
    }

    g.position.set(b.x + w / 2, 0, b.y + d / 2);
    this.worldGroup.add(g);
  }

  buildMetroViaduct3D(size) {
    const g = new THREE.Group();
    const concMat = new THREE.MeshStandardMaterial({ color: 0x4a4663, roughness: 0.85 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(size + 12, 0.42, 2.0), concMat);
    deck.position.set(size / 2, 2.5, 2.0);
    deck.castShadow = true;
    deck.receiveShadow = true;
    g.add(deck);

    for (let x = 2; x < size; x += 6) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.5, 0.75), concMat);
      pil.position.set(x, 1.25, 2.0);
      pil.castShadow = true;
      g.add(pil);
    }

    // 4-Car 3D Purple Bora-Express Train!
    const train = new THREE.Group();
    const carBodyMat = new THREE.MeshStandardMaterial({ color: 0x9333ea, roughness: 0.35 });
    const carRoofMat = new THREE.MeshStandardMaterial({ color: 0xf3e8ff, roughness: 0.4 });
    const carWinMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });

    for (let i = 0; i < 4; i++) {
      const car = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.0, 1.25), carBodyMat);
      body.castShadow = true;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.16, 1.15), carRoofMat);
      roof.position.y = 0.56;
      car.add(body, roof);
      for (let w = -1; w <= 1; w++) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.38), carWinMat);
        win.position.set(w * 0.9, 0.08, 0.64);
        car.add(win);
      }
      car.position.x = i * 3.45;
      train.add(car);
    }
    train.position.set(0, 3.22, 2.0);
    g.add(train);
    this.trainGroup = train;
    this.worldGroup.add(g);
  }

  buildProp3D(p) {
    const g = new THREE.Group();
    g.position.set(p.x, 0, p.y);

    if (p.type === 'tree') {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.22, 1.25, 8),
        new THREE.MeshStandardMaterial({ color: 0x5c3a28, roughness: 0.9 })
      );
      trunk.position.y = 0.62; trunk.castShadow = true; g.add(trunk);
      const pinkCols = [0xf472b6, 0xf9a8d4, 0xfbcfe8, 0xec78b0];
      [[0, 1.65, 0, 0.72], [-0.42, 1.4, 0.24, 0.5], [0.44, 1.38, -0.2, 0.52], [0.1, 1.48, 0.42, 0.46]].forEach(([ox, oy, oz, r], i) => {
        const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), new THREE.MeshStandardMaterial({ color: pinkCols[i % 4], roughness: 0.8 }));
        puff.position.set(ox, oy, oz); puff.castShadow = true; g.add(puff);
      });
    } else if (p.type === 'fountain') {
      const st = new THREE.MeshStandardMaterial({ color: 0x7c8aa3, roughness: 0.72 });
      const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.38, 0.38, 20), st);
      basin.position.y = 0.19; basin.castShadow = true; basin.receiveShadow = true;
      const water = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.16, 0.08, 20), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.8 }));
      water.position.y = 0.36;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 1.0, 12), st); ped.position.y = 0.6;
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.18, 0.26, 16), st); bowl.position.y = 1.1;
      g.add(basin, water, ped, bowl);
      for (let i = 0; i < 8; i++) {
        const drop = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
        g.add(drop);
        this.fountainDrops.push({ mesh: drop, angle: (i / 8) * Math.PI * 2, phase: i * 0.4 });
      }
    } else if (p.type === 'bench') {
      const wMat = new THREE.MeshStandardMaterial({ color: 0x7c4a2d, roughness: 0.75 });
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 0.45), wMat); seat.position.y = 0.34; seat.castShadow = true;
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.35, 0.08), wMat); back.position.set(0, 0.54, -0.2); back.castShadow = true;
      g.add(seat, back);
    } else if (p.type === 'lamp') {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.0, 8), new THREE.MeshStandardMaterial({ color: 0x2a3142, metalness: 0.5 }));
      pole.position.y = 1.0; pole.castShadow = true;
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.26), new THREE.MeshBasicMaterial({ color: 0xfff3c4 }));
      bulb.position.y = 2.1;
      const halo = new THREE.Mesh(
        new THREE.CircleGeometry(1.5, 16),
        new THREE.MeshBasicMaterial({ color: 0xffb84d, transparent: true, opacity: 0.18 })
      );
      halo.rotation.x = -Math.PI / 2; halo.position.y = 0.06;
      g.add(pole, bulb, halo);
    } else if (p.type === 'heal_pillar') {
      const crys = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.36, 0),
        new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.95 })
      );
      crys.position.y = 0.95;
      g.add(crys);
    }

    this.worldGroup.add(g);
  }

  createSimpleNPC(shirtColor) {
    const g = new THREE.Group();
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.52, 12), new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.55 }));
    torso.position.y = 0.52; torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.29, 14, 14), new THREE.MeshStandardMaterial({ color: 0xffdfc4, roughness: 0.6 }));
    head.position.y = 0.98; head.castShadow = true;
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.31, 14, 14, 0, Math.PI * 2, 0, Math.PI * 0.6), new THREE.MeshStandardMaterial({ color: 0x1e1b4b }));
    hair.position.y = 1.01;
    g.add(torso, head, hair);
    return g;
  }

  raycastGround(ndcX, ndcY) {
    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const pt = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.groundPlane, pt)) return { x: pt.x, y: pt.z };
    return null;
  }

  syncAndRender({ playerPos, playerAngle, isWalking, isSprinting, walkTarget, companionPos, leadSpecies, skinAura, wildEntities, tick }) {
    // 1. Smooth Zoom
    if (Math.abs(this.frustum - this.targetFrustum) > 0.02) {
      this.frustum += (this.targetFrustum - this.frustum) * 0.14;
      this.onResize();
    }

    // 2. Player 3D Rig + Smooth Turning + Sprint Leg Cadence
    this.playerRig.position.set(playerPos.x, isWalking ? Math.abs(Math.sin(tick * (isSprinting ? 0.38 : 0.26))) * 0.09 : 0, playerPos.y);
    let diff = playerAngle - this.playerRig.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.playerRig.rotation.y += diff * 0.22;

    const swing = isWalking ? Math.sin(tick * (isSprinting ? 0.38 : 0.26)) * (isSprinting ? 0.8 : 0.55) : 0;
    this.legL.rotation.x = swing;
    this.legR.rotation.x = -swing;

    // Click-to-walk target ring
    if (walkTarget) {
      this.clickRing.visible = true;
      this.clickRing.position.set(walkTarget.x, 0.09, walkTarget.y);
      const s = 0.85 + Math.sin(tick * 0.2) * 0.18;
      this.clickRing.scale.set(s, s, 1);
    } else {
      this.clickRing.visible = false;
    }

    // 3. Companion 3D Spirit
    if (leadSpecies && (leadSpecies !== this.companionSpecies || skinAura !== this.companionAura)) {
      if (this.companionMesh) this.scene.remove(this.companionMesh);
      this.companionSpecies = leadSpecies;
      this.companionAura = skinAura;
      this.companionMesh = this.createSpirit3D(leadSpecies, skinAura);
      this.scene.add(this.companionMesh);
    }
    if (this.companionMesh) {
      this.companionMesh.position.set(companionPos.x, 0.82 + Math.sin(tick * 0.08) * 0.14, companionPos.y);
      this.companionMesh.rotation.y = Math.atan2(playerPos.x - companionPos.x, playerPos.y - companionPos.y) - Math.PI / 2;
    }

    // 4. Wild Spirits
    wildEntities.forEach((w) => {
      const m = this.wildMeshes.get(w.id);
      if (!m) return;
      m.visible = w.respawn <= 0;
      m.position.set(w.x, 0.74 + Math.sin(tick * 0.09 + w.phase) * 0.14, w.y);
      m.rotation.y = tick * 0.02 + w.phase;
    });

    // 5. Animated Bora-Express Train across full 48-unit viaduct
    if (this.trainGroup) {
      this.trainGroup.position.x = ((tick * 0.075) % (this.zoneSize + 24)) - 14;
    }

    // 6. Fountain & Petals
    this.fountainDrops.forEach((d) => {
      const p = ((tick * 0.035 + d.phase) % 1);
      const r = p * 0.8;
      const y = 1.2 + Math.sin(p * Math.PI) * 0.5 - p * 0.72;
      d.mesh.position.set(Math.cos(d.angle) * r, y, Math.sin(d.angle) * r);
    });
    if (this.petals) {
      const arr = this.petals.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i] -= 0.015;
        arr[i + 1] -= 0.015;
        if (arr[i + 1] < 0.1) { arr[i + 1] = 6.2; arr[i] = Math.random() * this.zoneSize; }
      }
      this.petals.geometry.attributes.position.needsUpdate = true;
    }

    // 7. Smooth Pokémon-Style Camera Tracking + Shadow Frustum Follow
    this.camTarget.x += (playerPos.x - this.camTarget.x) * 0.11;
    this.camTarget.z += (playerPos.y - this.camTarget.z) * 0.11;
    this.camera.position.set(this.camTarget.x + 15, 14.2, this.camTarget.z + 15);
    this.camera.lookAt(this.camTarget.x, 0.7, this.camTarget.z);

    // Keep shadow map centered around player so shadows stay razor sharp everywhere!
    this.moonLight.position.set(this.camTarget.x + 14, 24, this.camTarget.z + 10);
    this.moonLight.target.position.set(this.camTarget.x, 0, this.camTarget.z);
    this.moonLight.target.updateMatrixWorld();

    this.renderer.render(this.scene, this.camera);
  }
}
