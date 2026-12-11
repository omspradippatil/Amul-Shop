/**
 * Shree Laxmi Amul Shopiee — Next-Gen 3D Creamery WebGL Engine
 * Procedural frosty ice-cream micro-texture, glossy drip glaze collar,
 * crispy waffle cone lattice, sculpted scoops, wafer curl, and instanced toppings.
 */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const FLAVORS = {
  kesarPista: {
    label: 'Royal Kesar Pista',
    kicker: 'Signature Heritage Scoop',
    notes: 'Saffron strands • Roasted green pistachio • Rich Amul cream',
    bottomScoop: '#F2AE3C',
    topScoop: '#8BBF68',
    swirl: '#FFF7E2',
    glaze: '#C96A0B',
    topper: '#C81D25',
    sprinkles: ['#F59E0B', '#65A30D', '#FEF3C7', '#D97706'],
    rimLight: '#FBBF24'
  },
  chocoRoyale: {
    label: 'Belgian Choco Royale',
    kicker: 'Double Cocoa Indulgence',
    notes: 'Dark Belgian cocoa • Velvety fudge • Roasted praline crunch',
    bottomScoop: '#482216',
    topScoop: '#7D422B',
    swirl: '#F5E4D0',
    glaze: '#1F0E08',
    topper: '#E59524',
    sprinkles: ['#3E1F14', '#D97706', '#FDE68A', '#78350F'],
    rimLight: '#F59E0B'
  },
  berryTricone: {
    label: 'Wild Berry Tricone',
    kicker: 'Fruity Gelato Swirl',
    notes: 'Ripe strawberry • Tart black currant • Madagascar vanilla',
    bottomScoop: '#E34E6F',
    topScoop: '#7348A8',
    swirl: '#FFF5F7',
    glaze: '#9D174D',
    topper: '#D71920',
    sprinkles: ['#FB7185', '#C084FC', '#FFF1F2', '#F43F5E'],
    rimLight: '#FB7185'
  },
  alphonsoMango: {
    label: 'Alphonso Mango & Cream',
    kicker: 'Summer Parlor Favorite',
    notes: 'Ratnagiri Alphonso mango • Sweet dairy cream • Honey glaze',
    bottomScoop: '#F79D1E',
    topScoop: '#FDE68A',
    swirl: '#FFFDF5',
    glaze: '#D9530F',
    topper: '#C81D25',
    sprinkles: ['#F97316', '#FACC15', '#FFFBEB', '#16A34A'],
    rimLight: '#FB923C'
  },
  vanillaBean: {
    label: 'Classic Vanilla Bean',
    kicker: 'Timeless Amul Gold Cream',
    notes: 'Pure vanilla pod • Butterscotch caramel • Choco truffle drizzle',
    bottomScoop: '#F8E6CA',
    topScoop: '#E6B170',
    swirl: '#FFFFFF',
    glaze: '#4F2815',
    topper: '#D71920',
    sprinkles: ['#4F2815', '#F59E0B', '#FFFFFF', '#0A4DA3'],
    rimLight: '#93C5FD'
  }
};

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function createWaffleTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const grad = cctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#E6B26E');
  grad.addColorStop(0.55, '#D18F48');
  grad.addColorStop(1, '#AD6A28');
  cctx.fillStyle = grad;
  cctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, size, size);

  const step = 32;
  cctx.lineWidth = 4;
  bctx.lineWidth = 5;

  for (let i = -size; i < size * 2; i += step) {
    cctx.strokeStyle = 'rgba(110, 52, 12, 0.44)';
    cctx.beginPath();
    cctx.moveTo(i, 0);
    cctx.lineTo(i + size, size);
    cctx.stroke();

    cctx.beginPath();
    cctx.moveTo(i + size, 0);
    cctx.lineTo(i, size);
    cctx.stroke();

    bctx.strokeStyle = '#303030';
    bctx.beginPath();
    bctx.moveTo(i, 0);
    bctx.lineTo(i + size, size);
    bctx.stroke();

    bctx.beginPath();
    bctx.moveTo(i + size, 0);
    bctx.lineTo(i, size);
    bctx.stroke();
  }

  cctx.strokeStyle = 'rgba(255, 229, 188, 0.28)';
  cctx.lineWidth = 2;
  for (let i = -size + 4; i < size * 2; i += step) {
    cctx.beginPath();
    cctx.moveTo(i, 0);
    cctx.lineTo(i + size, size);
    cctx.stroke();
  }

  const colorTex = new THREE.CanvasTexture(colorCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.wrapS = THREE.RepeatWrapping;
  colorTex.wrapT = THREE.RepeatWrapping;
  colorTex.repeat.set(2, 2);

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(2, 2);

  return { colorTex, bumpTex };
}

function createFrostyScoopBumpTexture() {
  const size = 256; // Power-of-two texture for organic frozen ice cream grain
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 0.7 + Math.random() * 2.4;
    const v = Math.floor(105 + Math.random() * 52);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createSculptedScoopGeometry(radius, seedOffset = 0) {
  const geo = new THREE.SphereGeometry(radius, 64, 48);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const nx = v.x / radius;
    const ny = v.y / radius;
    const nz = v.z / radius;
    const angle = Math.atan2(nz, nx);

    const dimple =
      Math.sin(nx * 6.5 + seedOffset) * Math.cos(nz * 6.5 - seedOffset) * 0.036 +
      Math.sin(ny * 8.5 + angle * 3.0) * 0.02;

    const skirtBand = Math.exp(-Math.pow((ny + 0.44) * 4.4, 2));
    const ruffle = skirtBand * (0.105 + 0.06 * Math.sin(angle * 10.0 + seedOffset * 2.0));
    const bottomSquash = ny < -0.55 ? (ny + 0.55) * 0.28 : 0;

    const scale = 1 + dimple + ruffle;
    v.x *= scale;
    v.z *= scale;
    v.y = v.y * (1 + dimple * 0.6) - bottomSquash * radius;
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

function createGlazeCapGeometry(radius) {
  // Glossy melted glaze draping over the top scoop with organic drips
  const geo = new THREE.SphereGeometry(radius, 56, 32, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const angle = Math.atan2(v.z, v.x);
    const ny = v.y / radius;
    // Create wavy melted drips along the lower rim
    if (ny < 0.35) {
      const dripFactor = (0.35 - ny) / 0.35;
      const drip = Math.sin(angle * 7.0) * 0.14 + Math.cos(angle * 11.0 + 1.2) * 0.08;
      v.y -= dripFactor * Math.max(0, drip) * radius * 1.15;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function createWhippedSwirlGeometry() {
  const points = [];
  const turns = 2.8;
  const steps = 96;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * Math.PI * 2 * turns;
    const r = 0.34 * (1 - t * 0.9);
    const y = t * 0.46;
    points.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  }
  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.TubeGeometry(curve, 90, 0.105, 14, false);
}

function disposeSceneObject(obj) {
  if (!obj) return;
  obj.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => {
        for (const key of Object.keys(m)) {
          const val = m[key];
          if (val && typeof val === 'object' && 'minFilter' in val && typeof val.dispose === 'function') {
            val.dispose();
          }
        }
        m.dispose();
      });
    }
  });
}

function initHero3DStage(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL unavailable, falling back gracefully.', err);
    return;
  }

  THREE.ColorManagement.enabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  canvas.setAttribute('role', 'img');
  canvas.setAttribute(
    'aria-label',
    'Interactive 3D Amul artisanal waffle cone with double scoops, glossy drip glaze, wafer stick, and toppings. Drag to spin 360 degrees.'
  );

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(0, 0.28, 7.65);

  // Studio Lighting Rig
  const hemiLight = new THREE.HemisphereLight('#FFFBF2', '#C9A482', 1.45);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#FFF5E4', 2.65);
  keyLight.position.set(4.5, 6.8, 5.5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight('#DCEBFF', 1.05);
  fillLight.position.set(-5.2, 2.2, 4.0);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(FLAVORS.kesarPista.rimLight, 6.5, 18);
  rimLight.position.set(-2.6, 3.3, -2.5);
  scene.add(rimLight);

  const coneRig = new THREE.Group();
  coneRig.position.y = -0.26;
  scene.add(coneRig);

  const coneSpinGroup = new THREE.Group();
  coneSpinGroup.rotation.z = -0.05;
  coneRig.add(coneSpinGroup);

  // 1. Crispy Waffle Cone + Chocolate-Dipped Collar
  const { colorTex, bumpTex } = createWaffleTextures();
  const frostBumpTex = createFrostyScoopBumpTexture();

  const coneGeo = new THREE.ConeGeometry(0.92, 2.35, 48, 1, true);
  coneGeo.rotateX(Math.PI);
  const coneMat = new THREE.MeshStandardMaterial({
    map: colorTex,
    bumpMap: bumpTex,
    bumpScale: 0.04,
    roughness: 0.65,
    metalness: 0.04,
    side: THREE.DoubleSide
  });
  const coneMesh = new THREE.Mesh(coneGeo, coneMat);
  coneMesh.position.y = -0.92;
  coneSpinGroup.add(coneMesh);

  const collarGeo = new THREE.TorusGeometry(0.89, 0.095, 22, 52);
  collarGeo.rotateX(Math.PI / 2);
  const glazeMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(FLAVORS.kesarPista.glaze),
    roughness: 0.14,
    metalness: 0.05,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08
  });
  const collarMesh = new THREE.Mesh(collarGeo, glazeMat);
  collarMesh.position.y = 0.22;
  coneSpinGroup.add(collarMesh);

  // 2. Sculpted Bottom Scoop with Frosty Micro-Texture
  const bottomScoopGeo = createSculptedScoopGeometry(0.95, 0.7);
  const bottomScoopMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(FLAVORS.kesarPista.bottomScoop),
    bumpMap: frostBumpTex,
    bumpScale: 0.015,
    roughness: 0.48,
    metalness: 0.0,
    clearcoat: 0.16,
    clearcoatRoughness: 0.45,
    sheen: 0.65,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color('#FFF8EC')
  });
  const bottomScoop = new THREE.Mesh(bottomScoopGeo, bottomScoopMat);
  bottomScoop.position.set(0, 0.62, 0);
  coneSpinGroup.add(bottomScoop);

  // 3. Sculpted Top Scoop
  const topScoopGeo = createSculptedScoopGeometry(0.76, 2.3);
  const topScoopMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(FLAVORS.kesarPista.topScoop),
    bumpMap: frostBumpTex,
    bumpScale: 0.014,
    roughness: 0.46,
    metalness: 0.0,
    clearcoat: 0.18,
    clearcoatRoughness: 0.42,
    sheen: 0.7,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color('#FFFFFF')
  });
  const topScoop = new THREE.Mesh(topScoopGeo, topScoopMat);
  topScoop.position.set(0.04, 1.46, -0.02);
  coneSpinGroup.add(topScoop);

  // 3b. Glossy Melted Glaze Cap on Top Scoop
  const glazeCapGeo = createGlazeCapGeometry(0.775);
  const glazeCapMesh = new THREE.Mesh(glazeCapGeo, glazeMat);
  glazeCapMesh.position.set(0.04, 1.48, -0.02);
  coneSpinGroup.add(glazeCapMesh);

  // 4. Whipped Cream Swirl Crown
  const swirlGeo = createWhippedSwirlGeometry();
  const swirlMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(FLAVORS.kesarPista.swirl),
    roughness: 0.28,
    clearcoat: 0.35,
    clearcoatRoughness: 0.35,
    sheen: 0.75
  });
  const swirlMesh = new THREE.Mesh(swirlGeo, swirlMat);
  swirlMesh.position.set(0.04, 2.04, -0.02);
  coneSpinGroup.add(swirlMesh);

  // 5. Glossy Cherry Topper + Stem
  const topperGeo = new THREE.SphereGeometry(0.175, 28, 24);
  const topperMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(FLAVORS.kesarPista.topper),
    roughness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04
  });
  const topperMesh = new THREE.Mesh(topperGeo, topperMat);
  topperMesh.position.set(0.05, 2.52, -0.02);
  coneSpinGroup.add(topperMesh);

  // Wafer biscuit roll stick
  const waferGeo = new THREE.CylinderGeometry(0.068, 0.068, 1.15, 20);
  const waferMat = new THREE.MeshStandardMaterial({
    color: '#D59852',
    bumpMap: bumpTex,
    bumpScale: 0.015,
    roughness: 0.58
  });
  const waferStick = new THREE.Mesh(waferGeo, waferMat);
  waferStick.position.set(0.56, 1.98, 0.14);
  waferStick.rotation.z = -0.48;
  waferStick.rotation.x = 0.18;
  coneSpinGroup.add(waferStick);

  // 6. Instanced 3D Orbiting Sprinkles & Roasted Nut Chunks
  const sprinkleCount = 78;
  const sprinkleGeo = new THREE.CapsuleGeometry(0.028, 0.085, 6, 10);
  const sprinkleMat = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF',
    roughness: 0.22,
    clearcoat: 0.7
  });
  const sprinklesMesh = new THREE.InstancedMesh(sprinkleGeo, sprinkleMat, sprinkleCount);
  const sprinkleData = [];
  const dummy = new THREE.Object3D();
  const tempColor = new THREE.Color();

  for (let i = 0; i < sprinkleCount; i++) {
    const angle = (i / sprinkleCount) * Math.PI * 2 + Math.random() * 0.5;
    const radius = 1.42 + Math.random() * 1.15;
    const y = -0.6 + Math.random() * 3.1;
    const speed = 0.18 + Math.random() * 0.28;
    const bobPhase = Math.random() * Math.PI * 2;
    const scale = 0.6 + Math.random() * 0.75;
    sprinkleData.push({ angle, radius, y, speed, bobPhase, scale, rotX: Math.random() * 3, rotZ: Math.random() * 3 });

    const hex = FLAVORS.kesarPista.sprinkles[i % FLAVORS.kesarPista.sprinkles.length];
    sprinklesMesh.setColorAt(i, tempColor.set(hex));
  }
  sprinklesMesh.instanceColor.needsUpdate = true;
  coneRig.add(sprinklesMesh);

  // Soft studio contact shadow disc
  const shadowGeo = new THREE.CircleGeometry(1.5, 48);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: '#2E1C14',
    transparent: true,
    opacity: 0.12
  });
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.position.y = -2.25;
  coneRig.add(shadowDisc);

  const targetColors = {
    bottomScoop: new THREE.Color(FLAVORS.kesarPista.bottomScoop),
    topScoop: new THREE.Color(FLAVORS.kesarPista.topScoop),
    swirl: new THREE.Color(FLAVORS.kesarPista.swirl),
    glaze: new THREE.Color(FLAVORS.kesarPista.glaze),
    topper: new THREE.Color(FLAVORS.kesarPista.topper),
    rimLight: new THREE.Color(FLAVORS.kesarPista.rimLight)
  };

  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let userRotY = 0.42;
  let userRotX = 0.08;
  let velY = 0;
  let velX = 0;
  let hoverX = 0;
  let hoverY = 0;
  let scrollProgress = 0;

  const container = canvas.parentElement || canvas;

  const onPointerDown = (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = 0;
    velX = 0;
  };

  const onPointerMove = (e) => {
    const rect = container.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.25;
      hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.16;
    }
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = dx * 0.013;
    velX = dy * 0.008;
    userRotY += velY;
    userRotX = THREE.MathUtils.clamp(userRotX + velX, -0.45, 0.55);
  };

  const onPointerUp = () => {
    isDragging = false;
  };

  container.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });

  const onScroll = () => {
    const maxH = Math.max(window.innerHeight, 500);
    scrollProgress = THREE.MathUtils.clamp(window.scrollY / maxH, 0, 1);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  const resize = () => {
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 520;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  resize();

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  let isCanvasVisible = true;
  const visObserver = new IntersectionObserver(
    ([entry]) => {
      isCanvasVisible = entry.isIntersecting;
    },
    { threshold: 0.05 }
  );
  visObserver.observe(canvas);

  const clock = new THREE.Clock();
  let rafId = null;

  const animate = () => {
    rafId = requestAnimationFrame(animate);
    if (!isCanvasVisible || document.hidden) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();
    const reduced = prefersReducedMotion();

    const lerpRate = Math.min(1, dt * 5.8);
    bottomScoopMat.color.lerp(targetColors.bottomScoop, lerpRate);
    topScoopMat.color.lerp(targetColors.topScoop, lerpRate);
    swirlMat.color.lerp(targetColors.swirl, lerpRate);
    glazeMat.color.lerp(targetColors.glaze, lerpRate);
    topperMat.color.lerp(targetColors.topper, lerpRate);
    rimLight.color.lerp(targetColors.rimLight, lerpRate);

    if (!isDragging) {
      userRotY += velY + (reduced ? 0 : dt * 0.36);
      userRotX = THREE.MathUtils.lerp(userRotX, 0.08 + hoverY, dt * 2.5);
      velY *= 0.94;
      velX *= 0.92;
    }

    coneSpinGroup.rotation.y = userRotY + hoverX + scrollProgress * 1.4;
    coneSpinGroup.rotation.x = userRotX;
    coneRig.position.y = -0.26 + (reduced ? 0 : Math.sin(elapsed * 1.55) * 0.08) + scrollProgress * 0.18;

    for (let i = 0; i < sprinkleCount; i++) {
      const s = sprinkleData[i];
      const a = s.angle + (reduced ? 0 : elapsed * s.speed);
      const bob = reduced ? 0 : Math.sin(elapsed * 1.8 + s.bobPhase) * 0.11;
      dummy.position.set(
        Math.cos(a) * s.radius,
        s.y + bob,
        Math.sin(a) * s.radius
      );
      dummy.rotation.set(
        s.rotX + (reduced ? 0 : elapsed * 0.6),
        a,
        s.rotZ + (reduced ? 0 : elapsed * 0.4)
      );
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      sprinklesMesh.setMatrixAt(i, dummy.matrix);
    }
    sprinklesMesh.instanceMatrix.needsUpdate = true;

    renderer.render(scene, camera);
  };
  animate();

  window.Creamery3D = {
    setFlavor(key) {
      const f = FLAVORS[key];
      if (!f) return;
      targetColors.bottomScoop.set(f.bottomScoop);
      targetColors.topScoop.set(f.topScoop);
      targetColors.swirl.set(f.swirl);
      targetColors.glaze.set(f.glaze);
      targetColors.topper.set(f.topper);
      targetColors.rimLight.set(f.rimLight);

      for (let i = 0; i < sprinkleCount; i++) {
        sprinklesMesh.setColorAt(i, tempColor.set(f.sprinkles[i % f.sprinkles.length]));
      }
      sprinklesMesh.instanceColor.needsUpdate = true;

      if (!prefersReducedMotion()) {
        velY += 0.11;
      }

      const readoutName = document.getElementById('stageFlavorName');
      const readoutKicker = document.getElementById('stageFlavorKicker');
      const readoutNotes = document.getElementById('stageFlavorNotes');
      if (readoutName) readoutName.textContent = f.label;
      if (readoutKicker) readoutKicker.textContent = f.kicker;
      if (readoutNotes) readoutNotes.textContent = f.notes;
    }
  };

  window.addEventListener('pagehide', () => {
    if (rafId) cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    visObserver.disconnect();
    container.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('scroll', onScroll);
    disposeSceneObject(scene);
    renderer.dispose();
  });
}

function initAmbient3DBackground(canvas) {
  if (prefersReducedMotion()) {
    canvas.style.display = 'none';
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return;
  }

  THREE.ColorManagement.enabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 40);
  camera.position.z = 12;

  const light1 = new THREE.DirectionalLight('#FFF6E5', 1.5);
  light1.position.set(4, 6, 8);
  scene.add(light1);
  scene.add(new THREE.AmbientLight('#FFEAD2', 1.1));

  const count = 24;
  const geo = new THREE.SphereGeometry(0.22, 18, 16);
  const mat = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF',
    roughness: 0.3,
    clearcoat: 0.5,
    transparent: true,
    opacity: 0.38
  });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const palette = ['#EED4B0', '#F7C6CF', '#BFE3B4', '#FBE3A2', '#D2E2FA'];
  const items = [];
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();

  for (let i = 0; i < count; i++) {
    items.push({
      x: (Math.random() - 0.5) * 18,
      y: (Math.random() - 0.5) * 12,
      z: (Math.random() - 0.5) * 6 - 1,
      scale: 0.45 + Math.random() * 1.1,
      speed: 0.22 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2
    });
    mesh.setColorAt(i, col.set(palette[i % palette.length]));
  }
  mesh.instanceColor.needsUpdate = true;
  scene.add(mesh);

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  };
  onResize();
  window.addEventListener('resize', onResize, { passive: true });

  const clock = new THREE.Clock();
  let rafId = null;

  const tick = () => {
    rafId = requestAnimationFrame(tick);
    if (document.hidden) return;
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      const it = items[i];
      dummy.position.set(
        it.x + Math.sin(t * it.speed * 0.5 + it.phase) * 0.45,
        it.y + Math.cos(t * it.speed * 0.6 + it.phase) * 0.5,
        it.z
      );
      dummy.scale.setScalar(it.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  };
  tick();

  window.addEventListener('pagehide', () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    disposeSceneObject(scene);
    renderer.dispose();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const heroCanvas = document.getElementById('hero-3d-canvas');
  if (heroCanvas) {
    initHero3DStage(heroCanvas);
  }
  const ambientCanvas = document.getElementById('ambient-3d-canvas');
  if (ambientCanvas) {
    initAmbient3DBackground(ambientCanvas);
  }
});
