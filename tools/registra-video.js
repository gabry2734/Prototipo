// Video "Test in volo": il Falco X4 decolla e ispeziona la pala di una turbina eolica.
// Ogni fotogramma è funzione del tempo: renderFrame(i) dà sempre la stessa immagine,
// così la registrazione è fluida anche se il PC disegna lentamente.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const { Muxer, ArrayBufferTarget } = window.Mp4Muxer;   // da node_modules/mp4-muxer/build/mp4-muxer.js

const W = 1920, H = 1080, FPS = 30, DURATA = 12.5;
const TOT = Math.round(DURATA * FPS);            // 375 fotogrammi

const canvas = document.getElementById('scena');
const stato = document.getElementById('stato');

/* ---------- Renderer e scena ---------- */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
const CIELO_ORIZZONTE = '#DCE5EE';
scene.background = gradiente('#7FA6CF', '#C3D5E6', CIELO_ORIZZONTE);
scene.fog = new THREE.Fog(CIELO_ORIZZONTE, 120, 900);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;

const camera = new THREE.PerspectiveCamera(35, W / H, 0.1, 3000);

/* ---------- Luce del sole e del cielo ---------- */
scene.add(new THREE.HemisphereLight('#D6E6F5', '#8D9C7F', 1.1));
const sole = new THREE.DirectionalLight('#FFF3E2', 2.8);
sole.castShadow = true;
sole.shadow.mapSize.set(2048, 2048);
Object.assign(sole.shadow.camera, { left: -75, right: 75, top: 75, bottom: -75, near: 10, far: 420 });
sole.shadow.bias = -0.0004;
sole.shadow.normalBias = 0.06;
const MIRA_SOLE = new THREE.Vector3(12, 30, 20);
sole.position.copy(MIRA_SOLE).add(new THREE.Vector3(70, 130, 55));
sole.target.position.copy(MIRA_SOLE);
scene.add(sole, sole.target);

/* ---------- Terreno, colline, piazzola ---------- */
const terreno = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshStandardMaterial({ color: '#AEBD9E', roughness: 1 }));
terreno.rotation.x = -Math.PI / 2;
terreno.receiveShadow = true;
scene.add(terreno);

const collinaMat = new THREE.MeshStandardMaterial({ color: '#9FB094', roughness: 1 });
[[-420, -620, 260, 70], [-80, -760, 340, 95], [330, -640, 280, 80], [620, -420, 220, 60], [-700, -300, 240, 65]]
  .forEach(([x, z, r, h]) => {
    const c = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), collinaMat);
    c.scale.set(r, h, r * 0.8);
    c.position.set(x, -h * 0.15, z);
    scene.add(c);
  });

// ghiaia attorno alla turbina
const ghiaia = new THREE.Mesh(new THREE.CircleGeometry(13, 48), new THREE.MeshStandardMaterial({ color: '#C8C5BB', roughness: 1 }));
ghiaia.rotation.x = -Math.PI / 2;
ghiaia.position.y = 0.02;
ghiaia.receiveShadow = true;
scene.add(ghiaia);

// piazzola di decollo con il segno arancio di ispezione
const PIAZZOLA = new THREE.Vector3(14, 0, 40);
const pad = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.08, 4.2), new THREE.MeshStandardMaterial({ color: '#D7DCE1', roughness: 0.9 }));
pad.position.set(PIAZZOLA.x, 0.04, PIAZZOLA.z);
pad.receiveShadow = true;
scene.add(pad);
const anello = new THREE.Mesh(new THREE.RingGeometry(1.45, 1.6, 64), new THREE.MeshBasicMaterial({ color: '#FF5A1F' }));
anello.rotation.x = -Math.PI / 2;
anello.position.set(PIAZZOLA.x, 0.09, PIAZZOLA.z);
scene.add(anello);

/* ---------- Turbine eoliche ---------- */
const bianco = new THREE.MeshStandardMaterial({ color: '#EEF1F4', roughness: 0.45, metalness: 0.05 });
const HUB_Y = 61.5, HUB_Z = 5.2, PALA = 34;

function pala() {
  const g = new THREE.BoxGeometry(2.6, PALA, 0.7, 1, 16, 1);
  g.translate(0, -PALA / 2, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = -p.getY(i) / PALA;                       // 0 alla radice, 1 alla punta
    p.setX(i, p.getX(i) * THREE.MathUtils.lerp(1, 0.28, t) + 0.35 * t);
    p.setZ(i, p.getZ(i) * THREE.MathUtils.lerp(1, 0.45, t));
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, bianco);
  m.position.y = -1.4;
  m.castShadow = m.receiveShadow = true;
  return m;
}

function turbina() {
  const g = new THREE.Group();
  const torre = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 2.3, 60, 40), bianco);
  torre.position.y = 30;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.6, 0.8, 40), new THREE.MeshStandardMaterial({ color: '#B9BDBF', roughness: 0.9 }));
  base.position.y = 0.4;
  const navicella = new THREE.Mesh(new RoundedBoxGeometry(3.8, 3.6, 9, 4, 0.9), bianco);
  navicella.position.set(0, HUB_Y, 0);
  const rotore = new THREE.Group();
  rotore.position.set(0, HUB_Y, HUB_Z);
  const ogiva = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3.2, 32), bianco);
  ogiva.rotation.x = Math.PI / 2;
  ogiva.position.z = 1.2;
  rotore.add(ogiva);
  const pale = [0, 1, 2].map((k) => {
    const braccio = new THREE.Group();
    braccio.rotation.z = Math.PI / 2 + (k * 2 * Math.PI) / 3;   // k = 0: pala orizzontale verso +x
    braccio.add(pala());
    rotore.add(braccio);
    return braccio;
  });
  [torre, base, navicella, ogiva].forEach((m) => { m.castShadow = m.receiveShadow = true; });
  g.add(torre, base, navicella, rotore);
  return { g, rotore, pale };
}

const principale = turbina();                     // ferma per l'ispezione: una pala è orizzontale
scene.add(principale.g);
const lontane = [[-95, -175, 0.4], [135, -235, -0.3], [-235, -330, 0.2], [300, -420, -0.5]].map(([x, z, ry]) => {
  const t = turbina();
  t.g.position.set(x, 0, z);
  t.g.rotation.y = ry;
  scene.add(t.g);
  return t;
});

// striscia di scansione arancio che scorre sulla pala in basso
// (materiale senza luce e senza tone mapping: resta l'arancio esatto del sito)
const scanMat = new THREE.MeshBasicMaterial({ color: '#FF5A1F', transparent: true, opacity: 0, toneMapped: false });
const scan = new THREE.Mesh(new THREE.BoxGeometry(1, 0.36, 1), scanMat);
principale.pale[0].add(scan);                      // coordinate della pala: corda su x, lunghezza su −y
// ventaglio della scansione: dalla camera del drone ai bordi della striscia
const fanGeo = new THREE.BufferGeometry();
fanGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
const fanMat = new THREE.MeshBasicMaterial({ color: '#FF5A1F', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
const fan = new THREE.Mesh(fanGeo, fanMat);
fan.frustumCulled = false;
scene.add(fan);
const LENTE = new THREE.Vector3(0, -0.32, 0.49);

/* ---------- Il drone (stessa costruzione del viewer del sito) ---------- */
const mat = {
  shell: new THREE.MeshPhysicalMaterial({ color: '#E7EBEF', roughness: 0.42, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.28 }),
  frame: new THREE.MeshStandardMaterial({ color: '#2A313B', roughness: 0.55, metalness: 0.2 }),
  metal: new THREE.MeshStandardMaterial({ color: '#3A424D', roughness: 0.3, metalness: 0.85 }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#0A0E15', roughness: 0.1, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05 }),
  accent: new THREE.MeshStandardMaterial({ color: '#FF5A1F', roughness: 0.45 }),
  prop: new THREE.MeshStandardMaterial({ color: '#1C222B', roughness: 0.6 }),
  ledFront: new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 2.5 }),
  ledRear: new THREE.MeshStandardMaterial({ color: '#FF5A1F', emissive: '#FF5A1F', emissiveIntensity: 2.5 }),
  disc: new THREE.MeshBasicMaterial({ color: '#0E1726', alphaMap: anelloTexture(), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
};

const drone = new THREE.Group();
drone.rotation.order = 'YXZ';
const add = (geo, material, x = 0, y = 0, z = 0, parent = drone) => {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  parent.add(m);
  return m;
};
add(new RoundedBoxGeometry(0.7, 0.3, 1.05, 4, 0.12), mat.shell);
add(new RoundedBoxGeometry(0.52, 0.12, 0.78, 4, 0.05), mat.shell, 0, 0.19, -0.04);
add(new RoundedBoxGeometry(0.44, 0.1, 0.42, 3, 0.04), mat.frame, 0, 0.27, -0.2);
add(new THREE.BoxGeometry(0.14, 0.035, 0.05), mat.accent, 0, 0.3, -0.43);
add(new THREE.BoxGeometry(0.03, 0.012, 0.3), mat.accent, 0, 0.255, 0.2);
for (const sx of [-0.14, 0.14]) add(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 24), mat.glass, sx, 0.03, 0.52).rotation.x = Math.PI / 2;
for (const side of [-1, 1]) add(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 20), mat.glass, side * 0.35, 0.03, 0.18).rotation.z = Math.PI / 2;
for (const sx of [-0.2, 0.2]) add(new THREE.CylinderGeometry(0.012, 0.016, 0.24, 8), mat.frame, sx, 0.16, -0.52).rotation.x = -0.55;
const R = 1.05;
const eliche = [];
[Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4].forEach((ang, i) => {
  const dx = Math.sin(ang), dz = Math.cos(ang);
  add(new RoundedBoxGeometry(0.09, 0.07, 0.86, 2, 0.03), mat.frame, dx * 0.72, 0.02, dz * 0.72).rotation.y = ang;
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
  eliche.push(prop);
});
for (const side of [-1, 1]) {
  for (const fz of [-0.26, 0.26]) add(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 10), mat.frame, side * 0.29, -0.3, fz).rotation.z = side * -0.22;
  add(new THREE.CylinderGeometry(0.022, 0.022, 0.9, 12), mat.frame, side * 0.33, -0.46, 0).rotation.x = Math.PI / 2;
  for (const fz of [-0.45, 0.45]) add(new THREE.SphereGeometry(0.03, 12, 8), mat.prop, side * 0.33, -0.46, fz);
}
add(new THREE.BoxGeometry(0.05, 0.14, 0.05), mat.frame, 0, -0.2, 0.32);
add(new RoundedBoxGeometry(0.24, 0.19, 0.21, 3, 0.05), mat.frame, 0, -0.32, 0.34);
add(new THREE.CylinderGeometry(0.075, 0.075, 0.012, 32), mat.accent, 0, -0.32, 0.447).rotation.x = Math.PI / 2;
add(new THREE.CylinderGeometry(0.062, 0.062, 0.05, 32), mat.glass, 0, -0.32, 0.46).rotation.x = Math.PI / 2;
scene.add(drone);

/* ---------- Regia ---------- */
const A_TERRA = 0.48;                                   // quota del centro con i pattini a terra
const ISPEZIONE = new THREE.Vector3(16, 57.6, 12.4);   // sotto e davanti a metà della pala orizzontale
const T_DECOLLO = 1.2, T_ARRIVO = 7.2;

const rotta = new THREE.CatmullRomCurve3([
  new THREE.Vector3(PIAZZOLA.x, A_TERRA, PIAZZOLA.z),
  new THREE.Vector3(PIAZZOLA.x, 5, PIAZZOLA.z - 1),
  new THREE.Vector3(16, 23, 30),
  new THREE.Vector3(17, 46, 19),
  ISPEZIONE.clone(),
], false, 'centripetal');

// camera: posizione e mira come scostamento dal drone, chiavi ogni 2,5 s
const camChiavi = new THREE.CatmullRomCurve3([
  new THREE.Vector3(6.5, 0.9, 9.5),
  new THREE.Vector3(7.5, 0.8, 10.5),
  new THREE.Vector3(10, -3, 13.5),
  new THREE.Vector3(7, -5, 16),
  new THREE.Vector3(5, -4, 14),
  new THREE.Vector3(3.4, -2.4, 9),
]);
const miraChiavi = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-2.5, 2.4, -5),
  new THREE.Vector3(-2, 3.2, -6),
  new THREE.Vector3(-1, 4.5, -6),
  new THREE.Vector3(-4, 4.5, -7),
  new THREE.Vector3(-6, 3.6, -7),
  new THREE.Vector3(-5, 3.2, -7),
]);

const smooth = (a, b, x) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const posDrone = (t) => {
  if (t <= T_DECOLLO) return rotta.getPointAt(0);
  if (t >= T_ARRIVO) return ISPEZIONE.clone();
  return rotta.getPointAt(easeInOut((t - T_DECOLLO) / (T_ARRIVO - T_DECOLLO)));
};
const angolo = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

const tmp = new THREE.Vector3(), vel = new THREE.Vector3(), cam = new THREE.Vector3(), mira = new THREE.Vector3();

function renderFrame(i) {
  const t = i / FPS;

  // drone: posizione, piccolo ondeggiamento in volo, inclinazione nel senso di marcia
  const p = posDrone(t);
  const inVolo = smooth(T_DECOLLO, T_DECOLLO + 0.6, t);
  p.y += Math.sin(t * 1.7) * 0.06 * inVolo;
  p.x += Math.sin(t * 1.1) * 0.04 * inVolo;
  drone.position.copy(p);
  vel.copy(posDrone(t + 0.15)).sub(posDrone(t - 0.15)).divideScalar(0.3);
  const vOriz = Math.hypot(vel.x, vel.z);
  const rotta0 = Math.PI;                                   // muso verso la turbina
  const yaw = vOriz > 0.5 ? angolo(rotta0, Math.atan2(vel.x, vel.z), smooth(0.5, 3, vOriz)) : rotta0;
  drone.rotation.y = yaw;
  drone.rotation.x = THREE.MathUtils.clamp(vOriz * 0.028, 0, 0.22) + Math.sin(t * 1.3) * 0.01 * inVolo;
  drone.rotation.z = Math.sin(t * 0.9) * 0.02 * inVolo;

  // eliche: partono da ferme e accelerano
  // velocità che cresce in modo lineare fino a 11 rad/s in 1,4 s: l'angolo è il suo integrale
  const giri = THREE.MathUtils.clamp(t / 1.4, 0, 1);
  const angoloElica = t < 1.4 ? (11 * t * t) / (2 * 1.4) : 11 * (0.7 + (t - 1.4));
  eliche.forEach((e, k) => { e.rotation.y = e.userData.dir * angoloElica * (1 + k * 0.03); });
  mat.disc.opacity = 0.26 * giri;

  // turbine lontane in funzione
  lontane.forEach((tb, k) => { tb.rotore.rotation.z = t * (0.55 + k * 0.07) + k; });

  // scansione: durante l'hovering la striscia scorre lungo la pala in basso
  const sc = smooth(T_ARRIVO + 0.6, DURATA - 0.3, t);
  const tPala = THREE.MathUtils.lerp(0.22, 0.5, sc);              // frazione della pala, dalla radice
  scan.scale.set(2.6 * THREE.MathUtils.lerp(1, 0.28, tPala) + 0.18, 1, 0.7 * THREE.MathUtils.lerp(1, 0.45, tPala) + 0.14);
  scan.position.set(0.35 * tPala, -1.4 - tPala * PALA, 0);
  const accesa = smooth(T_ARRIVO + 0.4, T_ARRIVO + 1.0, t);
  scanMat.opacity = 0.95 * accesa;
  fanMat.opacity = 0.16 * accesa;
  drone.updateMatrixWorld();
  const lente = drone.localToWorld(tmp.copy(LENTE));
  principale.g.updateMatrixWorld();
  const fp = fanGeo.attributes.position;
  fp.setXYZ(0, lente.x, lente.y, lente.z);
  const b1 = scan.localToWorld(new THREE.Vector3(-0.5, 0, 0.5));   // bordi della faccia verso il drone
  const b2 = scan.localToWorld(new THREE.Vector3(0.5, 0, 0.5));
  fp.setXYZ(1, b1.x, b1.y, b1.z);
  fp.setXYZ(2, b2.x, b2.y, b2.z);
  fp.needsUpdate = true;

  // camera che segue il drone
  const u = THREE.MathUtils.clamp(t / DURATA, 0, 1);
  cam.copy(drone.position).add(camChiavi.getPoint(u));
  cam.y = Math.max(cam.y, 0.9);
  mira.copy(drone.position).add(miraChiavi.getPoint(u));
  camera.position.copy(cam);
  camera.lookAt(mira);

  renderer.render(scene, camera);
}

/* ---------- Registrazione MP4 ---------- */
async function scegliCodec() {
  const prove = [
    { webcodecs: 'avc1.640028', muxer: 'avc' },
    { webcodecs: 'avc1.4d0028', muxer: 'avc' },
    { webcodecs: 'vp09.00.40.08', muxer: 'vp9' },
  ];
  for (const c of prove) {
    const cfg = { codec: c.webcodecs, width: W, height: H, bitrate: 10_000_000, framerate: FPS };
    try {
      const { supported } = await VideoEncoder.isConfigSupported(cfg);
      if (supported) return { ...c, cfg };
    } catch { /* prova il successivo */ }
  }
  throw new Error('Questo browser non sa codificare video (WebCodecs).');
}

async function record(onProgress = () => {}) {
  const codec = await scegliCodec();
  const muxer = new Muxer({
    target: new ArrayBufferTarget(),
    video: { codec: codec.muxer, width: W, height: H, frameRate: FPS },
    fastStart: 'in-memory',
    firstTimestampBehavior: 'offset',
  });
  let errore = null;
  const encoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: (e) => { errore = e; },
  });
  encoder.configure({ ...codec.cfg, latencyMode: 'quality' });

  let poster = null;
  for (let i = 0; i < TOT; i++) {
    if (errore) throw errore;
    renderFrame(i);
    if (i === Math.round(10.2 * FPS)) poster = canvas.toDataURL('image/jpeg', 0.86);
    const frame = new VideoFrame(canvas, { timestamp: Math.round((i * 1e6) / FPS), duration: Math.round(1e6 / FPS) });
    encoder.encode(frame, { keyFrame: i % (FPS * 2) === 0 });
    frame.close();
    while (encoder.encodeQueueSize > 6) await new Promise((r) => setTimeout(r, 5));
    onProgress(i + 1, TOT);
    if (i % 10 === 0) await new Promise((r) => setTimeout(r, 0));
  }
  await encoder.flush();
  if (errore) throw errore;
  muxer.finalize();
  return { buffer: muxer.target.buffer, codec: codec.webcodecs, poster };
}

/* ---------- Interfaccia della pagina ---------- */
const btnRec = document.getElementById('registra');
const btnPrev = document.getElementById('anteprima');
let anteprima = 0;

btnPrev.addEventListener('click', () => {
  if (anteprima) { cancelAnimationFrame(anteprima); anteprima = 0; btnPrev.textContent = 'Anteprima'; return; }
  btnPrev.textContent = 'Ferma';
  const t0 = performance.now();
  const loop = (now) => {
    const i = Math.floor(((now - t0) / 1000) * FPS) % TOT;
    renderFrame(i);
    stato.textContent = `Anteprima ${(i / FPS).toFixed(1)} s / ${DURATA} s`;
    anteprima = requestAnimationFrame(loop);
  };
  anteprima = requestAnimationFrame(loop);
});

btnRec.addEventListener('click', async () => {
  if (anteprima) btnPrev.click();
  btnRec.disabled = btnPrev.disabled = true;
  try {
    const { buffer, codec } = await record((n, tot) => { stato.textContent = `Registrazione: fotogramma ${n} di ${tot}`; });
    const url = URL.createObjectURL(new Blob([buffer], { type: 'video/mp4' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'falco-x4-ispezione.mp4' });
    a.click();
    stato.textContent = `Fatto (${codec}, ${(buffer.byteLength / 1e6).toFixed(1)} MB). Sposta il file in assets/video/.`;
  } catch (err) {
    stato.textContent = `Errore: ${err.message}`;
  } finally {
    btnRec.disabled = btnPrev.disabled = false;
  }
});

// Per la registrazione automatica da script (Chrome senza finestra)
window.falcoVideo = {
  totale: TOT,
  renderFrame,
  frameJpeg: (i) => { renderFrame(i); return canvas.toDataURL('image/jpeg', 0.85); },
  async recordBase64() {
    const { buffer, codec, poster } = await record();
    const bytes = new Uint8Array(buffer);
    let bin = '';
    for (let k = 0; k < bytes.length; k += 0x8000) bin += String.fromCharCode(...bytes.subarray(k, k + 0x8000));
    return { mp4: btoa(bin), codec, poster };
  },
};
renderFrame(Math.round(10.2 * FPS));
stato.textContent = 'Pronto.';

/* ---------- Texture di supporto ---------- */
function gradiente(alto, medio, basso) {
  const c = document.createElement('canvas');
  c.width = 4; c.height = 512;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 512);
  grd.addColorStop(0, alto);
  grd.addColorStop(0.55, medio);
  grd.addColorStop(1, basso);
  g.fillStyle = grd;
  g.fillRect(0, 0, 4, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function anelloTexture() {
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
