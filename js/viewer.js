// Viewer 3D del Falco X4: drone fatto in codice, luce da studio fotografico.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const host = document.querySelector('[data-viewer]');
const stage = document.querySelector('[data-stage]');
const fallback = document.querySelector('[data-viewer-fallback]');
const controlsBar = document.querySelector('[data-viewer-controls]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

if (host && hasWebGL()) {
  try { init(); } catch (err) { console.error(err); showFallback(); }
} else {
  showFallback();
}

function showFallback() {
  if (fallback) fallback.hidden = false;
  if (controlsBar) controlsBar.hidden = true;
}

function init() {
  let visible = true;     // il canvas è nello schermo?
  let running = false;    // il ciclo requestAnimationFrame è attivo?

  /* ---------- Renderer, scena, camera ---------- */
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  host.append(renderer.domElement);

  const labels = new CSS2DRenderer();
  Object.assign(labels.domElement.style, { position: 'absolute', inset: '0', pointerEvents: 'none' });
  host.append(labels.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const TARGET = new THREE.Vector3(0, 0.82, 0);
  const HOME = { radius: 6.5, polar: 1.18, azimuth: 0.62 };

  /* ---------- Luci: chiave morbida, riempimento, contorno ---------- */
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(0, 9, 0.3);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 16 });
  key.shadow.radius = 18;
  key.shadow.blurSamples = 24;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xfff1e8, 0.55);
  fill.position.set(4.5, 2.2, 3.5);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xcfe0ff, 2.2);
  rim.position.set(1.2, 3.6, -5.5);
  scene.add(rim);

  /* ---------- Pavimento: solo l'ombra ---------- */
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.ShadowMaterial({ color: 0x0e1726, opacity: 0.07 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Ombra di contatto morbida: si allarga e sfuma quando il drone sale
  const blob = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: radialTexture(), color: 0x0e1726, transparent: true, depthWrite: false, opacity: 0.4 }),
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.002;
  scene.add(blob);

  /* ---------- Materiali ---------- */
  const VARIANTS = {
    ice: { name: 'Bianco ghiaccio', shell: '#E7EBEF', frame: '#2A313B', accent: '#FF5A1F' },
    graphite: { name: 'Grafite', shell: '#2E3540', frame: '#171B21', accent: '#FF5A1F' },
    signal: { name: 'Arancio segnale', shell: '#FF5A1F', frame: '#232A33', accent: '#0E1726' },
  };
  const mat = {
    shell: new THREE.MeshPhysicalMaterial({ color: VARIANTS.ice.shell, roughness: 0.42, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.28 }),
    frame: new THREE.MeshStandardMaterial({ color: VARIANTS.ice.frame, roughness: 0.55, metalness: 0.2 }),
    metal: new THREE.MeshStandardMaterial({ color: '#3A424D', roughness: 0.3, metalness: 0.85 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#0A0E15', roughness: 0.1, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05 }),
    accent: new THREE.MeshStandardMaterial({ color: VARIANTS.ice.accent, roughness: 0.45 }),
    prop: new THREE.MeshStandardMaterial({ color: '#1C222B', roughness: 0.6 }),
    ledFront: new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 2.5 }),
    ledRear: new THREE.MeshStandardMaterial({ color: '#FF5A1F', emissive: '#FF5A1F', emissiveIntensity: 2.5 }),
    disc: new THREE.MeshBasicMaterial({ color: '#0E1726', alphaMap: ringTexture(), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
  };

  /* ---------- Il drone ---------- */
  const drone = new THREE.Group();
  const add = (geo, material, x = 0, y = 0, z = 0, parent = drone) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  // Corpo, calotta, batteria (avanti = +z)
  add(new RoundedBoxGeometry(0.7, 0.3, 1.05, 4, 0.12), mat.shell);
  add(new RoundedBoxGeometry(0.52, 0.12, 0.78, 4, 0.05), mat.shell, 0, 0.19, -0.04);
  add(new RoundedBoxGeometry(0.44, 0.1, 0.42, 3, 0.04), mat.frame, 0, 0.27, -0.2);
  add(new THREE.BoxGeometry(0.14, 0.035, 0.05), mat.accent, 0, 0.3, -0.43);
  add(new THREE.BoxGeometry(0.03, 0.012, 0.3), mat.accent, 0, 0.255, 0.2);
  // Sensori frontali e laterali
  for (const sx of [-0.14, 0.14]) {
    add(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 24), mat.glass, sx, 0.03, 0.52).rotation.x = Math.PI / 2;
  }
  for (const side of [-1, 1]) {
    add(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 20), mat.glass, side * 0.35, 0.03, 0.18).rotation.z = Math.PI / 2;
  }
  // Antenne posteriori
  for (const sx of [-0.2, 0.2]) {
    const a = add(new THREE.CylinderGeometry(0.012, 0.016, 0.24, 8), mat.frame, sx, 0.16, -0.52);
    a.rotation.x = -0.55;
  }

  // Bracci, motori, eliche
  const R = 1.05;
  const props = [];
  [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4].forEach((ang, i) => {
    const dx = Math.sin(ang), dz = Math.cos(ang);
    const arm = add(new RoundedBoxGeometry(0.09, 0.07, 0.86, 2, 0.03), mat.frame, dx * 0.72, 0.02, dz * 0.72);
    arm.rotation.y = ang;
    const mx = dx * R, mz = dz * R;
    add(new THREE.CylinderGeometry(0.11, 0.12, 0.14, 32), mat.metal, mx, 0.06, mz);
    add(new THREE.CylinderGeometry(0.115, 0.115, 0.022, 32), mat.accent, mx, 0.0, mz);
    add(new THREE.SphereGeometry(0.028, 16, 12), dz > 0 ? mat.ledFront : mat.ledRear, mx, -0.03, mz);

    const prop = new THREE.Group();
    prop.position.set(mx, 0.165, mz);
    add(new THREE.CylinderGeometry(0.045, 0.045, 0.045, 20), mat.metal, 0, 0, 0, prop);
    for (const s of [0, Math.PI]) {
      const blade = add(new RoundedBoxGeometry(0.56, 0.014, 0.08, 1, 0.006), mat.prop, 0, 0, 0, prop);
      blade.geometry.translate(0.3, 0, 0);
      blade.rotation.set(0.18, s, 0);
    }
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.6, 48), mat.disc);
    disc.rotation.x = -Math.PI / 2;
    prop.add(disc);
    prop.userData.dir = i % 2 ? 1 : -1;
    drone.add(prop);
    props.push(prop);
  });

  // Carrello
  for (const side of [-1, 1]) {
    for (const fz of [-0.26, 0.26]) {
      const leg = add(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 10), mat.frame, side * 0.29, -0.3, fz);
      leg.rotation.z = side * -0.22;
    }
    const skid = add(new THREE.CylinderGeometry(0.022, 0.022, 0.9, 12), mat.frame, side * 0.33, -0.46, 0);
    skid.rotation.x = Math.PI / 2;
    for (const fz of [-0.45, 0.45]) add(new THREE.SphereGeometry(0.03, 12, 8), mat.prop, side * 0.33, -0.46, fz);
  }

  // Gimbal con camera
  add(new THREE.BoxGeometry(0.05, 0.14, 0.05), mat.frame, 0, -0.2, 0.32);
  add(new RoundedBoxGeometry(0.24, 0.19, 0.21, 3, 0.05), mat.frame, 0, -0.32, 0.34);
  add(new THREE.CylinderGeometry(0.075, 0.075, 0.012, 32), mat.accent, 0, -0.32, 0.447).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(0.062, 0.062, 0.05, 32), mat.glass, 0, -0.32, 0.46).rotation.x = Math.PI / 2;

  const BASE_Y = 1.0;
  drone.position.y = BASE_Y;
  scene.add(drone);

  /* ---------- Hotspot ---------- */
  const HOTSPOTS = [
    { pos: [0, -0.32, 0.5], normal: [0, -0.3, 1], title: 'Gimbal a 3 assi', text: 'Termocamera, LiDAR o zoom 30×. Si cambia in 10 secondi, senza attrezzi.' },
    { pos: [0, 0.34, -0.2], normal: [0, 1, -0.4], title: 'Batteria sostituibile a caldo', text: '45 minuti di volo. Si cambia senza spegnere il drone.' },
    { pos: [Math.sin(Math.PI / 4) * R, 0.2, Math.cos(Math.PI / 4) * R], normal: [0.5, 1, 0.5], title: 'Eliche ripiegabili da 9″', text: 'Profilo a basso rumore. Si chiudono per il trasporto.' },
    { pos: [-0.14, 0.03, 0.54], normal: [0, 0, 1], title: 'Visione a 360°', text: 'Sensori stereo su ogni lato: il drone evita gli ostacoli da solo.' },
  ];
  const hotspots = HOTSPOTS.map((h, i) => {
    const el = document.createElement('div');
    el.className = 'hotspot';
    el.innerHTML = `
      <button class="hotspot__dot" type="button" aria-expanded="false" aria-describedby="hs-${i}" aria-label="${h.title}"></button>
      <div class="hotspot__label" id="hs-${i}"><strong>${h.title}</strong><span class="hotspot__desc">${h.text}</span></div>`;
    const obj = new CSS2DObject(el);
    obj.position.set(...h.pos);
    drone.add(obj);
    const btn = el.querySelector('button');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !el.classList.contains('is-open');
      closeHotspots();
      el.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    btn.addEventListener('pointerdown', (e) => e.stopPropagation());
    return { el, obj, btn, normal: new THREE.Vector3(...h.normal).normalize() };
  });
  function closeHotspots() {
    hotspots.forEach((h) => { h.el.classList.remove('is-open'); h.btn.setAttribute('aria-expanded', 'false'); });
  }
  renderer.domElement.addEventListener('pointerdown', closeHotspots);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeHotspots(); });

  /* ---------- Controlli orbitali ---------- */
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(TARGET);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.enableZoom = false;          // la rotella scorre la pagina; lo zoom è sui bottoni
  controls.minPolarAngle = 0.25;
  controls.maxPolarAngle = 1.52;
  controls.rotateSpeed = 0.7;
  controls.autoRotate = !reduceMotion;
  controls.autoRotateSpeed = 0.55;

  // Su schermi stretti la camera si avvicina, così il drone riempie la larghezza
  const homeRadius = () => (host.clientWidth < 600 ? 5.7 : HOME.radius);
  const sph = new THREE.Spherical(homeRadius(), HOME.polar, HOME.azimuth);
  camera.position.setFromSpherical(sph).add(TARGET);
  controls.update();

  let idleTimer;
  controls.addEventListener('start', () => {
    controls.autoRotate = false;
    tween = null;
    clearTimeout(idleTimer);
  });
  controls.addEventListener('end', () => {
    clearTimeout(idleTimer);
    if (!reduceMotion) idleTimer = setTimeout(() => { controls.autoRotate = true; }, 9000);
  });

  // Zoom e reset animati (distanza e angoli verso un obiettivo)
  let tween = null;
  const MIN_R = 4.2, MAX_R = 11;
  function currentSpherical() {
    return new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
  }
  function animateTo(radius, polar, azimuth) {
    const from = currentSpherical();
    let dAz = azimuth - from.theta;
    dAz = Math.atan2(Math.sin(dAz), Math.cos(dAz));       // giro più corto
    tween = { from, to: { radius, polar, theta: from.theta + dAz }, t0: performance.now(), dur: reduceMotion ? 1 : 700 };
    wake();
  }
  stage.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
    const s = currentSpherical();
    const r = THREE.MathUtils.clamp(s.radius * (b.dataset.zoom === 'in' ? 0.8 : 1.25), MIN_R, MAX_R);
    animateTo(r, s.phi, s.theta);
  }));
  stage.querySelector('[data-reset]')?.addEventListener('click', () => {
    animateTo(homeRadius(), HOME.polar, HOME.azimuth);
    controls.autoRotate = !reduceMotion;
  });

  // Schermo intero sullo stage (così restano i comandi)
  const fsBtn = stage.querySelector('[data-fullscreen]');
  if (fsBtn && !document.fullscreenEnabled) fsBtn.hidden = true;
  fsBtn?.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else stage.requestFullscreen?.();
  });
  document.addEventListener('fullscreenchange', () => {
    fsBtn?.setAttribute('aria-label', document.fullscreenElement ? 'Esci da schermo intero' : 'Schermo intero');
  });

  /* ---------- Varianti colore ---------- */
  const nameEl = stage.querySelector('[data-variant-name]');
  let colorTween = null;
  stage.querySelectorAll('[data-variant]').forEach((btn) => btn.addEventListener('click', () => {
    const v = VARIANTS[btn.dataset.variant];
    stage.querySelectorAll('[data-variant]').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', String(on));
    });
    nameEl.textContent = v.name;
    colorTween = {
      t0: performance.now(), dur: reduceMotion ? 1 : 450,
      parts: ['shell', 'frame', 'accent'].map((k) => ({ m: mat[k], from: mat[k].color.clone(), to: new THREE.Color(v[k]) })),
    };
    wake();
  }));
  // Frecce sinistra/destra nel gruppo di varianti
  stage.querySelector('.variants')?.addEventListener('keydown', (e) => {
    const list = [...stage.querySelectorAll('[data-variant]')];
    const i = list.indexOf(document.activeElement);
    if (i < 0 || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const n = list[(i + (e.key === 'ArrowRight' ? 1 : list.length - 1)) % list.length];
    n.focus(); n.click();
  });

  /* ---------- Dimensioni e inquadratura ---------- */
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    labels.setSize(w, h);
    camera.aspect = w / h;
    // Su schermi larghi il drone sta a destra, il testo a sinistra
    if (w >= 900) camera.setViewOffset(w, h, -w * 0.17, h * 0.02, w, h);
    else camera.clearViewOffset();
    camera.fov = w < 600 ? 34 : 30;
    camera.updateProjectionMatrix();
    wake();
  }
  new ResizeObserver(resize).observe(host);
  resize();

  /* ---------- Ciclo di rendering ---------- */
  const clock = new THREE.Timer();
  const t0 = performance.now();
  const INTRO = reduceMotion ? 0 : 1900;
  const easeOut = (p) => 1 - Math.pow(2, -10 * p);
  const tmpV = new THREE.Vector3(), tmpN = new THREE.Vector3(), tmpC = new THREE.Vector3(), center = new THREE.Vector3();

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); }, { threshold: 0.01 }).observe(host);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

  function wake() {
    if (running || !visible || document.hidden) return;
    running = true;
    requestAnimationFrame(frame);
  }

  function frame(now) {
    if (!visible || document.hidden) { running = false; return; }
    clock.update(now);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = (now - t0) / 1000;

    // Entrata: il drone sale, le eliche accelerano, l'ombra si stringe
    const p = INTRO ? Math.min((now - t0) / INTRO, 1) : 1;
    const rise = easeOut(p);
    const bob = reduceMotion ? 0 : Math.sin(t * 1.4) * 0.035 * rise;
    drone.position.y = THREE.MathUtils.lerp(0.42, BASE_Y, rise) + bob;
    if (!reduceMotion) {
      drone.rotation.z = Math.sin(t * 0.9) * 0.018;
      drone.rotation.x = Math.sin(t * 1.1) * 0.012;
    }
    const spin = reduceMotion ? 2 : THREE.MathUtils.lerp(4, 26, Math.min(p * 1.4, 1));
    props.forEach((pr) => { pr.rotation.y += pr.userData.dir * spin * dt; });
    mat.disc.opacity = reduceMotion ? 0 : 0.22 * Math.min(p * 1.4, 1);

    const h = drone.position.y - 0.48;                  // quota dei pattini dal suolo
    const s = 1.9 + h * 0.8;
    blob.scale.set(s, s, 1);
    blob.position.x = drone.position.x;
    blob.position.z = drone.position.z;
    blob.material.opacity = THREE.MathUtils.clamp(0.7 - h * 0.3, 0.2, 0.62);

    // Animazioni di camera e colore
    if (tween) {
      const k = easeOut(Math.min((now - tween.t0) / tween.dur, 1));
      const sp = new THREE.Spherical(
        THREE.MathUtils.lerp(tween.from.radius, tween.to.radius, k),
        THREE.MathUtils.lerp(tween.from.phi, tween.to.polar, k),
        THREE.MathUtils.lerp(tween.from.theta, tween.to.theta, k),
      );
      camera.position.setFromSpherical(sp).add(controls.target);
      if (k >= 1) tween = null;
    }
    if (colorTween) {
      const k = easeOut(Math.min((now - colorTween.t0) / colorTween.dur, 1));
      colorTween.parts.forEach(({ m, from, to }) => m.color.copy(from).lerp(to, k));
      if (k >= 1) colorTween = null;
    }

    controls.update(dt);

    // Hotspot: nascosti quando sono sul lato lontano; etichetta dal lato esterno
    drone.updateMatrixWorld();
    center.setFromMatrixPosition(drone.matrixWorld).project(camera);
    hotspots.forEach((hs) => {
      hs.obj.getWorldPosition(tmpV);
      tmpN.copy(hs.normal).transformDirection(drone.matrixWorld);
      tmpC.copy(camera.position).sub(tmpV).normalize();
      const facing = tmpN.dot(tmpC) > -0.05;
      hs.el.classList.toggle('is-hidden', !facing);
      if (!facing && hs.el.classList.contains('is-open')) { hs.el.classList.remove('is-open'); hs.btn.setAttribute('aria-expanded', 'false'); }
      hs.btn.tabIndex = facing ? 0 : -1;
      const sx = tmpV.clone().project(camera).x;
      hs.el.classList.toggle('hotspot--left', sx < center.x - 0.02);
    });

    renderer.render(scene, camera);
    labels.render(scene, camera);
    requestAnimationFrame(frame);
  }
  wake();

  /* ---------- Foto del drone per specifiche e video ---------- */
  const idle = window.requestIdleCallback
    ? (fn) => window.requestIdleCallback(fn, { timeout: 1500 })
    : (fn) => setTimeout(fn, 200);
  setTimeout(() => idle(() => {
    try { makeStills(); } catch (err) { console.warn('Foto del drone non generate:', err); }
  }), INTRO + 400);

  function makeStills() {
    const r2 = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r2.toneMapping = THREE.ACESFilmicToneMapping;
    r2.setPixelRatio(1);
    r2.shadowMap.enabled = false;           // le mappe d'ombra sono legate al primo renderer: qui basta l'ombra di contatto
    const pm2 = new THREE.PMREMGenerator(r2);
    const env2 = pm2.fromScene(new RoomEnvironment(), 0.04).texture;

    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    const saved = {
      env: scene.environment, bg: scene.background, y: drone.position.y,
      rot: drone.rotation.clone(), rimColor: rim.color.clone(), rimI: rim.intensity, keyI: key.intensity,
      disc: mat.disc.opacity, floor: floor.visible, blobOp: blob.material.opacity,
    };
    scene.environment = env2;
    floor.visible = false;
    hotspots.forEach((h) => { h.obj.visible = false; });

    const shot = ({ w, h, radius, polar, azimuth, fov = 30, target = TARGET, pose = {}, bg = null, type = 'image/webp', light, shift = 0 }) => {
      r2.setSize(w, h, false);
      cam.aspect = w / h; cam.fov = fov;
      if (shift) cam.setViewOffset(w, h, -w * shift, 0, w, h); else cam.clearViewOffset();
      cam.updateProjectionMatrix();
      cam.position.setFromSpherical(new THREE.Spherical(radius, polar, azimuth)).add(target);
      cam.lookAt(target);
      drone.position.y = pose.y ?? BASE_Y;
      drone.rotation.set(pose.rx ?? 0, pose.ry ?? 0, pose.rz ?? 0);
      mat.disc.opacity = pose.disc ?? 0.22;
      scene.background = bg;
      blob.visible = pose.blob !== false;
      blob.material.opacity = 0.42;
      const s = 1.7 + (drone.position.y - 0.48) * 0.9; blob.scale.set(s, s, 1);
      rim.color.copy(saved.rimColor); rim.intensity = saved.rimI; key.intensity = saved.keyI;
      light?.();
      r2.render(scene, cam);
      return r2.domElement.toDataURL(type, 0.88);
    };

    const spec = [
      shot({ w: 1200, h: 900, radius: 5.3, polar: 1.18, azimuth: 0.78, pose: { rx: 0.07 } }),
      shot({ w: 1200, h: 900, radius: 5.6, polar: 0.08, azimuth: 0, pose: { disc: 0.14 } }),
      shot({ w: 1200, h: 900, radius: 5.2, polar: 1.42, azimuth: 0.12, target: new THREE.Vector3(0, 0.92, 0) }),
      shot({ w: 1200, h: 900, radius: 5.3, polar: 1.12, azimuth: Math.PI + 0.75 }),
      shot({ w: 1200, h: 900, radius: 11, polar: 1.5, azimuth: Math.PI / 2, fov: 18, pose: { disc: 0 } }),
    ];
    const video = [
      shot({ w: 1280, h: 720, radius: 6.8, polar: 1.78, azimuth: 0.5, bg: gradientTexture('#BFCCDA', '#EEF2F6'), type: 'image/jpeg', shift: 0.32, pose: { rz: 0.16, rx: 0.08, blob: false } }),
      shot({ w: 1280, h: 720, radius: 4.3, polar: 1.25, azimuth: -0.6, bg: gradientTexture('#E1E6EC', '#F5F7F9'), type: 'image/jpeg', shift: 0.32 }),
      shot({ w: 1280, h: 720, radius: 4.6, polar: 1.3, azimuth: 2.3, bg: gradientTexture('#0B1220', '#1B2638'), type: 'image/jpeg', shift: 0.32, pose: { disc: 0 },
        light: () => { rim.color.set('#FF8A5C'); rim.intensity = 4; key.intensity = 0.9; } }),
    ];

    // Ripristina la scena del viewer
    scene.environment = saved.env; scene.background = saved.bg;
    drone.position.y = saved.y; drone.rotation.copy(saved.rot);
    rim.color.copy(saved.rimColor); rim.intensity = saved.rimI; key.intensity = saved.keyI;
    mat.disc.opacity = saved.disc; floor.visible = saved.floor; blob.visible = true; blob.material.opacity = saved.blobOp;
    hotspots.forEach((h) => { h.obj.visible = true; });
    pm2.dispose(); env2.dispose(); r2.dispose(); r2.forceContextLoss();

    window.dispatchEvent(new CustomEvent('falco:stills', { detail: { spec, video } }));
    wake();
  }
}

/* ---------- Texture di supporto ---------- */
function radialTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Alone delle eliche in rotazione: trasparente al centro, più denso verso il bordo
function ringTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, '#000');
  grd.addColorStop(0.25, '#222');
  grd.addColorStop(0.82, '#bbb');
  grd.addColorStop(0.93, '#fff');
  grd.addColorStop(1, '#000');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function gradientTexture(top, bottom) {
  const c = document.createElement('canvas');
  c.width = 4; c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, top);
  grd.addColorStop(1, bottom);
  g.fillStyle = grd;
  g.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
