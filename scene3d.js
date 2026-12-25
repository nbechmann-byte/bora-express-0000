// STARLIGHT SPIRITS 3D — True 3D Isometric Diorama Engine (Three.js WebGL)
import * as THREE from 'three';
import { createDioramaTextures } from './textures3d.js';

export class StarlightScene3D {
  constructor(mountEl) {
    this.mountEl = mountEl;
    this.textures = createDioramaTextures();

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x131126);
    this.scene.fog = new THREE.FogExp2(0x16122b, 0.018);

    const w = mountEl.clientWidth || 960;
    const h = mountEl.clientHeight || 540;
    const aspect = w / h;
    this.frustum = 10.2;
    this.camera = new THREE.OrthographicCamera(
      (-this.frustum * aspect) / 2,
      (this.frustum * aspect) / 2,
      this.frustum / 2,
      -this.frustum / 2,
      0.1,
      100
    );

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    mountEl.appendChild(this.renderer.domElement);

    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    this.raycaster = new THREE.Raycaster();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    this.camTarget = new THREE.Vector3(5, 0.6, 7);
    this.trainGroup = null;
    this.fountainDrops = [];
    this.petals = null;
    this.wildMeshes = new Map();
    this.npcMeshes = [];
    this.playerRig = null;
    this.companionMesh = null;
    this.companionSpecies = null;
    this.companionAura = null;

    this.setupLights();
    this.buildPlayerAvatar();

    window.addEventListener('resize', () => this.onResize());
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
    // Cozy midnight twilight hemisphere light
    const hemi = new THREE.HemisphereLight(0x8fa8e8, 0x261a3b, 1.05);
    this.scene.add(hemi);

    // Moonlight casting soft isometric shadows
    const moon = new THREE.DirectionalLight(0xd8e4ff, 0.95);
    moon.position.set(16, 26, 12);
    moon.castShadow = true;
    moon.shadow.mapSize.set(2048, 2048);
    moon.shadow.camera.near = 2;
    moon.shadow.camera.far = 65;
    moon.shadow.camera.left = -18;
    moon.shadow.camera.right = 18;
    moon.shadow.camera.top = 18;
    moon.shadow.camera.bottom = -18;
    moon.shadow.bias = -0.0005;
    this.scene.add(moon);
  }

  // Build 3D Chibi Customizable Trainer Avatar
  buildPlayerAvatar() {
    const g = new THREE.Group();

    const matSkin = new THREE.MeshStandardMaterial({ color: 0xffdfC4, roughness: 0.6 });
    const matDark = new THREE.MeshStandardMaterial({ color: 0x252036, roughness: 0.7 });
    this.matJacket = new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.5 });
    this.matAccent = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.4, emissive: 0x501540, emissiveIntensity: 0.4 });
    this.matHair = new THREE.MeshStandardMaterial({ color: 0x2d1e2f, roughness: 0.55 });

    // Legs (animated)
    const legGeo = new THREE.CapsuleGeometry(0.09, 0.2, 6, 10);
    this.legL = new THREE.Mesh(legGeo, matDark);
    this.legL.position.set(-0.12, 0.18, 0);
    this.legL.castShadow = true;
    this.legR = new THREE.Mesh(legGeo, matDark);
    this.legR.position.set(0.12, 0.18, 0);
    this.legR.castShadow = true;
    g.add(this.legL, this.legR);

    // Sneakers
    const shoeGeo = new THREE.BoxGeometry(0.16, 0.1, 0.24);
    const shoeL = new THREE.Mesh(shoeGeo, this.matJacket);
    shoeL.position.set(0, -0.14, 0.04);
    this.legL.add(shoeL);
    const shoeR = new THREE.Mesh(shoeGeo, this.matJacket);
    shoeR.position.set(0, -0.14, 0.04);
    this.legR.add(shoeR);

    // Hoodie Torso
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.46, 14), this.matJacket);
    torso.position.y = 0.56;
    torso.castShadow = true;
    g.add(torso);

    // Cute Backpack
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.16), matDark);
    pack.position.set(0, 0.58, -0.24);
    pack.castShadow = true;
    g.add(pack);

    // Chibi Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 16), matSkin);
    head.position.y = 1.04;
    head.castShadow = true;
    g.add(head);

    // Hair Cap + Bangs
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.345, 18, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), this.matHair);
    hair.position.set(0, 1.07, -0.02);
    hair.castShadow = true;
    g.add(hair);

    // Eyes
    const eyeGeo = new THREE.SphereGeometry(0.045, 10, 10);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1024 });
    const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    eyeL.position.set(-0.11, 1.02, 0.29);
    const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    eyeR.position.set(0.11, 1.02, 0.29);
    g.add(eyeL, eyeR);

    // Studio Headphones
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.035, 8, 20, Math.PI), matDark);
    band.position.y = 1.08;
    g.add(band);
    const cupGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.09, 14);
    const cupL = new THREE.Mesh(cupGeo, this.matAccent);
    cupL.rotation.z = Math.PI / 2;
    cupL.position.set(-0.34, 1.05, 0);
    const cupR = new THREE.Mesh(cupGeo, this.matAccent);
    cupR.rotation.z = Math.PI / 2;
    cupR.position.set(0.34, 1.05, 0);
    g.add(cupL, cupR);

    this.playerRig = g;
    this.scene.add(g);
  }

  updateAvatarCosmetics(outfit, hair) {
    if (!outfit || !hair) return;
    this.matJacket.color.set(outfit.jacket);
    this.matAccent.color.set(outfit.accent);
    this.matHair.color.set(hair.color);
  }

  // Build 3D Luminous Starlight Spirit Mesh
  createSpirit3D(speciesId, auraOverride = null) {
    const sp = window.SPIRIT_SPECIES[speciesId] || window.SPIRIT_SPECIES.whale;
    const col = new THREE.Color(auraOverride || sp.color);
    const g = new THREE.Group();

    const glowMat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.95,
      roughness: 0.2,
      transparent: true,
      opacity: 0.9
    });

    if (speciesId === 'whale') {
      const whaleMat = new THREE.MeshStandardMaterial({
        map: this.textures.starry,
        emissive: new THREE.Color(auraOverride || '#6d28d9'),
        emissiveIntensity: 0.75,
        roughness: 0.25,
        transparent: true,
        opacity: 0.92
      });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.34, 18, 14), whaleMat);
      body.scale.set(1.35, 0.75, 0.8);
      g.add(body);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.42, 8), glowMat);
      tail.rotation.z = Math.PI / 2;
      tail.position.x = -0.48;
      g.add(tail);
      const finL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.28), glowMat);
      finL.position.set(0.05, -0.1, 0.26);
      finL.rotation.y = -0.4;
      const finR = finL.clone();
      finR.position.z = -0.26;
      finR.rotation.y = 0.4;
      g.add(finL, finR);
    } else if (speciesId === 'cat') {
      // Glowing Golden Musical Cat!
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), glowMat);
      body.scale.set(0.95, 1.15, 0.95);
      body.position.y = -0.05;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 14), glowMat);
      head.position.y = 0.24;
      const earGeo = new THREE.ConeGeometry(0.08, 0.18, 6);
      const earL = new THREE.Mesh(earGeo, glowMat);
      earL.position.set(-0.12, 0.44, 0);
      const earR = new THREE.Mesh(earGeo, glowMat);
      earR.position.set(0.12, 0.44, 0);
      const tail = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 8, 16, Math.PI * 1.4), glowMat);
      tail.position.set(0.22, 0.08, -0.08);
      g.add(body, head, earL, earR, tail);
    } else if (speciesId === 'smeraldo') {
      // Glowing 6-Petal Smeraldo Flower!
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      g.add(center);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const pet = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), glowMat);
        pet.scale.set(1.2, 0.5, 0.8);
        pet.position.set(Math.cos(a) * 0.24, 0, Math.sin(a) * 0.24);
        pet.rotation.y = -a;
        g.add(pet);
      }
    } else {
      // Fox / Wolf / Phoenix / Owl / Dragon glowing creature
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 1), glowMat);
      const earL = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 6), glowMat);
      earL.position.set(-0.14, 0.3, 0);
      const earR = earL.clone();
      earR.position.x = 0.14;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 8, 20), glowMat);
      halo.rotation.x = Math.PI / 2;
      g.add(core, earL, earR, halo);
    }

    // Soft local PointLight so the Spirit actually illuminates cobblestones beneath it!
    const pl = new THREE.PointLight(col, 1.5, 4.2, 1.8);
    pl.position.y = 0.2;
    g.add(pl);

    return g;
  }

  // Build Complete 3D Zone (Seoul Park or Tokyo Neon)
  loadZone(zone, wildEntities) {
    // Clear previous world objects
    while (this.worldGroup.children.length > 0) {
      this.worldGroup.remove(this.worldGroup.children[0]);
    }
    this.wildMeshes.clear();
    this.npcMeshes = [];
    this.fountainDrops = [];

    const size = zone.size;
    const isTokyo = zone.id === 'tokyo';
    this.scene.background = new THREE.Color(isTokyo ? 0x100c22 : 0x15122b);

    // 1. Textured Cobblestone Plaza Ground
    const groundGeo = new THREE.BoxGeometry(size + 8, 0.6, size + 8);
    const groundMat = new THREE.MeshStandardMaterial({
      map: this.textures.cobble,
      roughness: isTokyo ? 0.45 : 0.78,
      metalness: isTokyo ? 0.18 : 0.05
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.set(size / 2 - 0.5, -0.3, size / 2 - 0.5);
    ground.receiveShadow = true;
    this.worldGroup.add(ground);

    // Raised Stone Park Curb & Lush Green Lawn Patch (center-right park!)
    const lawn = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 0.08, 5.4),
      new THREE.MeshStandardMaterial({ color: isTokyo ? 0x223d42 : 0x2b4d3f, roughness: 0.9 })
    );
    lawn.position.set(7.6, 0.04, 5.5);
    lawn.receiveShadow = true;
    this.worldGroup.add(lawn);

    // Cozy Green Hedges + Pink Flower Planters + Wooden Benches
    const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x2d5a3c, roughness: 0.85 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4a2d, roughness: 0.75 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8 });

    const addBench = (x, z, rotY) => {
      const b = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.09, 0.42), woodMat);
      seat.position.y = 0.32;
      seat.castShadow = true;
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.32, 0.08), woodMat);
      back.position.set(0, 0.52, -0.18);
      back.castShadow = true;
      b.add(seat, back);
      b.position.set(x, 0, z);
      b.rotation.y = rotY;
      this.worldGroup.add(b);
    };
    addBench(4.0, 4.1, Math.PI / 4);
    addBench(6.3, 4.1, -Math.PI / 4);
    addBench(6.4, 6.8, Math.PI * 0.75);

    const addPlanter = (x, z) => {
      const p = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.34, 0.48), stoneMat);
      box.position.y = 0.17;
      box.castShadow = true;
      const bush = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.32, 0.38), hedgeMat);
      bush.position.y = 0.42;
      bush.castShadow = true;
      p.add(box, bush);
      for (let i = -1; i <= 1; i++) {
        const fl = new THREE.Mesh(
          new THREE.SphereGeometry(0.08, 8, 8),
          new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0x9d174d, emissiveIntensity: 0.4 })
        );
        fl.position.set(i * 0.28, 0.6, 0);
        p.add(fl);
      }
      p.position.set(x, 0, z);
      this.worldGroup.add(p);
    };
    addPlanter(3.4, 6.9);
    addPlanter(6.8, 7.8);

    // 2. Detailed 3D Diorama Buildings
    zone.buildings.forEach((b) => this.buildDioramaBuilding3D(b));

    // 3. Elevated Concrete Metro Viaduct + 3D Purple Bora-Express Train!
    this.buildMetroViaduct3D(size);

    // 4. Props (Sakura Trees, Multi-Tiered Fountain, Warm Amber Streetlamps, Heal Crystal)
    zone.props.forEach((p) => this.buildProp3D(p));

    // 5. NPCs
    zone.npcs.forEach((npc) => {
      const nRig = this.createSimpleNPC(npc.id === 'npc_minji' ? 0xec4899 : 0x3b82f6);
      nRig.position.set(npc.x, 0, npc.y);
      this.worldGroup.add(nRig);
      this.npcMeshes.push({ npc, mesh: nRig });
    });

    // 6. Visible Wild 3D Spirits
    wildEntities.forEach((w) => {
      const mesh = this.createSpirit3D(w.species, null);
      mesh.position.set(w.x, 0.72, w.y);
      this.worldGroup.add(mesh);
      this.wildMeshes.set(w.id, mesh);
    });

    // 7. 3D Floating Cherry Petals & Golden Fireflies
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = Math.random() * (size + 4) - 2;
      pos[i * 3 + 1] = 0.4 + Math.random() * 5.2;
      pos[i * 3 + 2] = Math.random() * (size + 4) - 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: isTokyo ? 0xbae6fd : 0xf9a8d4,
      size: 0.14,
      transparent: true,
      opacity: 0.85
    });
    this.petals = new THREE.Points(pGeo, pMat);
    this.worldGroup.add(this.petals);
  }

  buildDioramaBuilding3D(b) {
    const isCafe = b.interact === 'heal';
    const isShop = b.interact === 'shop';
    const isArena = b.interact && b.interact.startsWith('arena');
    const isTrain = b.interact && b.interact.startsWith('train');
    if (isTrain) return; // Handled by the grand 3D Metro Viaduct!

    const g = new THREE.Group();
    const w = b.w + 0.35;
    const d = b.h + 0.35;
    const h = isArena ? 2.8 : isCafe ? 2.4 : 1.95;

    const wallMat = new THREE.MeshStandardMaterial({
      map: isCafe ? this.textures.brick : null,
      color: isCafe ? 0xffffff : isArena ? 0x4c1d95 : 0x4b3c54,
      roughness: 0.78
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    body.position.y = h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Pitched Hanok / Cozy Sloped Roof
    const roofMat = new THREE.MeshStandardMaterial({
      map: this.textures.roofTiles,
      color: isArena ? 0xc084fc : 0xffffff,
      roughness: 0.55
    });
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.84, 1.05, 4), roofMat);
    roof.position.y = h + 0.52;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    g.add(roof);

    // Glowing Warm Mullioned Windows on front & right faces
    const winMat = new THREE.MeshStandardMaterial({
      map: this.textures.windowWarm,
      emissive: new THREE.Color(isArena ? 0xf472b6 : 0xffb74d),
      emissiveIntensity: 0.85
    });
    for (const wx of [-w * 0.26, w * 0.26]) {
      const winF = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.62), winMat);
      winF.position.set(wx, h * 0.38, d / 2 + 0.02);
      g.add(winF);
      if (h > 2.1) {
        const winF2 = winF.clone();
        winF2.position.y = h * 0.74;
        g.add(winF2);
      }
    }
    const winR = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.62), winMat);
    winR.rotation.y = Math.PI / 2;
    winR.position.set(w / 2 + 0.02, h * 0.38, 0);
    g.add(winR);

    // Striped Café Awning & Outdoor Bistro Table!
    if (isCafe || isShop) {
      const awn = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.92, 0.08, 0.65),
        new THREE.MeshStandardMaterial({ map: this.textures.awning, roughness: 0.7 })
      );
      awn.position.set(0, 1.18, d / 2 + 0.25);
      awn.rotation.x = 0.28;
      awn.castShadow = true;
      g.add(awn);

      // Warm amber PointLight spilling onto cobblestones
      const pl = new THREE.PointLight(0xffb85c, 2.8, 6.5, 1.5);
      pl.position.set(0, 1.0, d / 2 + 0.8);
      g.add(pl);
    }

    // Outdoor Bistro Table in front of Café
    if (isCafe) {
      const tMat = new THREE.MeshStandardMaterial({ color: 0x854d27, roughness: 0.65 });
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 12), tMat);
      top.position.set(-0.4, 0.42, d / 2 + 0.72);
      top.castShadow = true;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.42, 8), tMat);
      leg.position.set(-0.4, 0.21, d / 2 + 0.72);
      g.add(top, leg);
    }

    // Glowing Colorful Vending Machine beside Boutique!
    if (isShop) {
      const vm = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.95, 0.36),
        new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d, emissiveIntensity: 0.35 })
      );
      vm.position.set(w / 2 + 0.32, 0.48, 0.2);
      vm.castShadow = true;
      const vmScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.32, 0.45),
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
      );
      vmScreen.position.set(w / 2 + 0.32, 0.62, 0.39);
      g.add(vm, vmScreen);
    }

    // Arena Neon Rim Light
    if (isArena) {
      const arenaLight = new THREE.PointLight(0xf472b6, 3.6, 8.5, 1.4);
      arenaLight.position.set(0, 1.8, d / 2 + 1.0);
      g.add(arenaLight);
    }

    g.position.set(b.x + b.w / 2 - 0.5, 0, b.y + b.h / 2 - 0.5);
    this.worldGroup.add(g);
  }

  buildMetroViaduct3D(size) {
    const g = new THREE.Group();
    const concMat = new THREE.MeshStandardMaterial({ color: 0x4a4663, roughness: 0.85 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6, roughness: 0.3 });

    // Viaduct Deck along z = -0.3
    const deck = new THREE.Mesh(new THREE.BoxGeometry(size + 10, 0.36, 1.85), concMat);
    deck.position.set(size / 2, 2.35, -0.35);
    deck.castShadow = true;
    deck.receiveShadow = true;
    g.add(deck);

    // Concrete Support Pillars
    for (let x = 0; x <= size; x += 3.5) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.35, 0.65), concMat);
      pil.position.set(x, 1.18, -0.35);
      pil.castShadow = true;
      g.add(pil);
    }

    // Steel Rails
    [-0.45, 0.45].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(size + 10, 0.06, 0.08), railMat);
      rail.position.set(size / 2, 2.56, -0.35 + rz);
      g.add(rail);
    });

    // 3D Purple & White Bora-Express Metro Train (3 cars!)
    const train = new THREE.Group();
    const carBodyMat = new THREE.MeshStandardMaterial({ color: 0x9333ea, roughness: 0.35, metalness: 0.15 });
    const carRoofMat = new THREE.MeshStandardMaterial({ color: 0xf3e8ff, roughness: 0.4 });
    const carWinMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });

    for (let i = 0; i < 3; i++) {
      const car = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.95, 1.18), carBodyMat);
      body.castShadow = true;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.16, 1.1), carRoofMat);
      roof.position.y = 0.54;
      car.add(body, roof);
      for (let w = -1; w <= 1; w++) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.36), carWinMat);
        win.position.set(w * 0.78, 0.08, 0.6);
        car.add(win);
      }
      car.position.x = i * 3.05;
      train.add(car);
    }
    const trainGlow = new THREE.PointLight(0xc084fc, 2.5, 7, 1.5);
    trainGlow.position.set(3, 0.5, 1.0);
    train.add(trainGlow);

    train.position.set(0, 3.05, -0.35);
    g.add(train);
    this.trainGroup = train;

    this.worldGroup.add(g);
  }

  buildProp3D(p) {
    const g = new THREE.Group();
    g.position.set(p.x, 0, p.y);

    if (p.type === 'tree') {
      // Sculpted 3D Cherry Blossom Sakura Tree!
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.19, 1.1, 8),
        new THREE.MeshStandardMaterial({ color: 0x5c3a28, roughness: 0.9 })
      );
      trunk.position.y = 0.55;
      trunk.castShadow = true;
      g.add(trunk);

      const pinkCols = [0xf472b6, 0xf9a8d4, 0xfbcfe8, 0xec78b0];
      const offsets = [
        [0, 1.48, 0, 0.65], [-0.38, 1.26, 0.22, 0.46],
        [0.4, 1.24, -0.18, 0.48], [0.1, 1.32, 0.38, 0.42],
        [-0.18, 1.36, -0.34, 0.44]
      ];
      offsets.forEach(([ox, oy, oz, r], i) => {
        const puff = new THREE.Mesh(
          new THREE.IcosahedronGeometry(r, 1),
          new THREE.MeshStandardMaterial({ color: pinkCols[i % pinkCols.length], roughness: 0.8 })
        );
        puff.position.set(ox, oy, oz);
        puff.castShadow = true;
        g.add(puff);
      });
    } else if (p.type === 'fountain') {
      // Multi-Tiered 3D Stone Water Fountain!
      const st = new THREE.MeshStandardMaterial({ color: 0x7c8aa3, roughness: 0.72 });
      const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.12, 0.34, 20), st);
      basin.position.y = 0.17;
      basin.castShadow = true;
      basin.receiveShadow = true;
      const water = new THREE.Mesh(
        new THREE.CylinderGeometry(0.92, 0.92, 0.08, 20),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.75, roughness: 0.15 })
      );
      water.position.y = 0.32;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.85, 12), st);
      ped.position.y = 0.55;
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.16, 0.22, 16), st);
      bowl.position.y = 0.96;
      const fLight = new THREE.PointLight(0x38bdf8, 2.2, 5.5, 1.6);
      fLight.position.y = 0.9;
      g.add(basin, water, ped, bowl, fLight);

      // Animated water droplets
      for (let i = 0; i < 8; i++) {
        const drop = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 6, 6),
          new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
        );
        g.add(drop);
        this.fountainDrops.push({ mesh: drop, angle: (i / 8) * Math.PI * 2, phase: i * 0.4 });
      }
    } else if (p.type === 'lamp') {
      // Cozy Warm Amber Streetlamp casting real golden light on cobblestones!
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.07, 1.8, 8),
        new THREE.MeshStandardMaterial({ color: 0x2a3142, metalness: 0.5, roughness: 0.4 })
      );
      pole.position.y = 0.9;
      pole.castShadow = true;
      const bulb = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.32, 0.24),
        new THREE.MeshBasicMaterial({ color: 0xfff3c4 })
      );
      bulb.position.y = 1.88;
      const cap = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.16, 4),
        new THREE.MeshStandardMaterial({ color: 0x1e293b })
      );
      cap.position.y = 2.1;
      cap.rotation.y = Math.PI / 4;
      const pl = new THREE.PointLight(0xffb84d, 3.8, 7.5, 1.45);
      pl.position.y = 1.75;
      g.add(pole, bulb, cap, pl);
    } else if (p.type === 'heal_pillar') {
      const crys = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.32, 0),
        new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.9 })
      );
      crys.position.y = 0.85;
      const pl = new THREE.PointLight(0x34d399, 2.2, 4.5, 1.6);
      pl.position.y = 0.85;
      g.add(crys, pl);
    }

    this.worldGroup.add(g);
  }

  createSimpleNPC(shirtColor) {
    const g = new THREE.Group();
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.5, 12), new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.55 }));
    torso.position.y = 0.5;
    torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.29, 14, 14), new THREE.MeshStandardMaterial({ color: 0xffdfc4, roughness: 0.6 }));
    head.position.y = 0.96;
    head.castShadow = true;
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.31, 14, 14, 0, Math.PI * 2, 0, Math.PI * 0.6), new THREE.MeshStandardMaterial({ color: 0x1e1b4b }));
    hair.position.y = 0.99;
    g.add(torso, head, hair);
    return g;
  }

  raycastGround(ndcX, ndcY) {
    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const pt = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.groundPlane, pt)) {
      return { x: pt.x, y: pt.z };
    }
    return null;
  }

  syncAndRender({ playerPos, playerAngle, isWalking, companionPos, leadSpecies, skinAura, wildEntities, tick }) {
    // 1. Update 3D Player Avatar
    this.playerRig.position.set(playerPos.x, 0, playerPos.y);
    this.playerRig.rotation.y = playerAngle;
    const swing = isWalking ? Math.sin(tick * 0.28) * 0.6 : 0;
    this.legL.rotation.x = swing;
    this.legR.rotation.x = -swing;
    this.playerRig.position.y = isWalking ? Math.abs(Math.sin(tick * 0.28)) * 0.08 : 0;

    // 2. Rebuild or update 3D Companion Spirit
    if (leadSpecies && (leadSpecies !== this.companionSpecies || skinAura !== this.companionAura)) {
      if (this.companionMesh) this.scene.remove(this.companionMesh);
      this.companionSpecies = leadSpecies;
      this.companionAura = skinAura;
      this.companionMesh = this.createSpirit3D(leadSpecies, skinAura);
      this.scene.add(this.companionMesh);
    }
    if (this.companionMesh) {
      this.companionMesh.position.set(companionPos.x, 0.78 + Math.sin(tick * 0.08) * 0.14, companionPos.y);
      this.companionMesh.rotation.y = Math.atan2(playerPos.x - companionPos.x, playerPos.y - companionPos.y) - Math.PI / 2;
    }

    // 3. Update Wild Spirits
    wildEntities.forEach((w) => {
      const m = this.wildMeshes.get(w.id);
      if (!m) return;
      m.visible = w.respawn <= 0;
      m.position.set(w.x, 0.72 + Math.sin(tick * 0.09 + w.phase) * 0.14, w.y);
      m.rotation.y = tick * 0.02 + w.phase;
    });

    // 4. Animate Bora-Express 3D Metro Train
    if (this.trainGroup) {
      this.trainGroup.position.x = ((tick * 0.045) % 28) - 10;
    }

    // 5. Animate Fountain Water Spray
    this.fountainDrops.forEach((d) => {
      const p = ((tick * 0.035 + d.phase) % 1);
      const r = p * 0.65;
      const y = 1.05 + Math.sin(p * Math.PI) * 0.45 - p * 0.65;
      d.mesh.position.set(Math.cos(d.angle) * r, y, Math.sin(d.angle) * r);
    });

    // 6. Animate Drifting Sakura Petals
    if (this.petals) {
      const arr = this.petals.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i] -= 0.012;
        arr[i + 1] -= 0.014;
        if (arr[i + 1] < 0.1) { arr[i + 1] = 5.4; arr[i] = Math.random() * 14 - 1; }
      }
      this.petals.geometry.attributes.position.needsUpdate = true;
    }

    // 7. Smooth Isometric Orthographic Camera Follow
    this.camTarget.x += (playerPos.x - this.camTarget.x) * 0.08;
    this.camTarget.z += (playerPos.y - this.camTarget.z) * 0.08;
    this.camera.position.set(this.camTarget.x + 13, 13.5, this.camTarget.z + 13);
    this.camera.lookAt(this.camTarget.x, 0.6, this.camTarget.z);

    this.renderer.render(this.scene, this.camera);
  }
}
