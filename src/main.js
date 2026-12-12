import * as THREE from 'three';
import './style.css';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { wallColor, floorMat, bodyMat, silverMat, accentMat,
         holeMat, glassMat, bulbMat, prizeMats } from './materials.js';
import { update } from 'three/examples/jsm/libs/tween.module.js';

// ------------------------
// Scene, Kamera, Renderer
// ------------------------
const scene = new THREE.Scene();
scene.background = new THREE.Color(wallColor);
scene.fog = new THREE.FogExp2(wallColor, 0.022);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 5, 9);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 2.2, 0);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ------------------------
// Lampu dan Lantai
// ------------------------
scene.add(new THREE.HemisphereLight(0xfff5e6, 0x5c5246, 0.85));

const mainLight = new THREE.DirectionalLight(0xffeed6, 1.35);
mainLight.position.set(8, 14, 10);
mainLight.castShadow = true;
mainLight.shadow.mapSize.set(2048, 2048);
scene.add(mainLight);

const floor = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
floor.position.y = -0.001;
scene.add(floor, new THREE.GridHelper(100, 100, 0xb5aa9b, 0xb5aa9b));

// ------------------------
// Buat Objek
// ------------------------
function add(parent, geo, mat, [x, y, z] = [0, 0, 0], [rx, ry, rz] = [0, 0, 0]) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

const machine = new THREE.Group();
scene.add(machine);

add(machine, new THREE.BoxGeometry(4.2, 1.0, 4.2), bodyMat, [0, 0.5, 0]);
add(machine, new THREE.BoxGeometry(3.8, 0.05, 3.8), silverMat, [0, 1.0, 0]);

// Pillar dan trim
const pillarGeo = new THREE.BoxGeometry(0.18, 5, 0.18);
const trimZ = new THREE.BoxGeometry(3.74, 0.2, 0.16);
const trimX = new THREE.BoxGeometry(0.16, 0.2, 3.74);

for (const s of [-1, 1]) {
  add(machine, pillarGeo, silverMat, [-1.96, 2.9, 1.96 * s]);
  add(machine, pillarGeo, silverMat, [1.96, 2.9, 1.96 * s]);

  add(machine, trimX, bodyMat, [1.96 * s, 1.0, 0]);
  add(machine, trimZ, bodyMat, [0, 1.0, 1.96 * s]);
}
// Atap
add(machine, new THREE.BoxGeometry(4.3, 0.5, 4.3), bodyMat, [0, 5.5, 0]);

// Kaca
const kacaX = new THREE.BoxGeometry(0.04, 5, 3.74);
const kacaZ = new THREE.BoxGeometry(3.74, 5, 0.04);

for (const s of [-1, 1]) {
  add(machine, kacaX, glassMat, [1.96 * s, 2.9, 0]).castShadow = false;
  add(machine, kacaZ, glassMat, [0, 2.9, 1.96 * s]).castShadow = false;
}

// Drop Zone
add(machine, new THREE.BoxGeometry(1.1, 0.55, 1.1), accentMat, [-1.3, 1.30, 1.3]);
add(machine, new THREE.BoxGeometry(0.9, 0.02, 0.9), holeMat, [-1.3, 1.585, 1.3]);

const dropTrimX = new THREE.BoxGeometry(0.1, 0.05, 0.9);
const dropTrimZ = new THREE.BoxGeometry(1.1, 0.05, 0.1);

for (const s of [-1, 1]) {
  add(machine, dropTrimZ, accentMat, [-1.3, 1.6, 1.3 + 0.5 * s]);
  add(machine, dropTrimX, accentMat, [-1.3 + 0.5 * s, 1.6, 1.3]);
}

// Lampu
add(machine, new THREE.CylinderGeometry(0.5, 0.45, 0.2, 16), bodyMat, [0, 5.2, 0]);
add(machine, new THREE.SphereGeometry(0.2, 16, 16), bulbMat,[0, 5.1, 0]);

const bulbLight = new THREE.PointLight(0xffeb8b, 5, 10);
bulbLight.position.set(0, 5, 0);
machine.add(bulbLight);

// ------------------------
// Crane
// ------------------------
const cranePillarGeo = new THREE.BoxGeometry(0.15, 1, 0.15);
const relCraneGeo = new THREE.CylinderGeometry(0.05, 0.05, 3.7, 16)

for (const s of [-1, 1]) {
  add(machine, cranePillarGeo, bodyMat, [1.78, 4.8, 1.78 * s]);
  add(machine, cranePillarGeo, bodyMat, [-1.78, 4.8, 1.78 * s]);
  
  add(machine, relCraneGeo, bodyMat, [1.78 * s, 5, 0], [Math.PI / 2, 0, 0])
  add(machine, relCraneGeo, bodyMat, [1.78 * s, 4.5, 0], [Math.PI / 2, 0, 0])
}

const craneBridge = new THREE.Group();
craneBridge.position.y = 4.5;
machine.add(craneBridge);

// Slider crane
const sliderGeo = new THREE.BoxGeometry(0.25, 0.3, 0.5);
for (const s of [-1, 1]) {
  add(craneBridge, sliderGeo, accentMat, [1.78 * s, 0, 0])
}
add(craneBridge, new THREE.BoxGeometry(3.6, 0.15, 0.3), silverMat,[0,0,0])

// Capit
const clawCarriage = new THREE.Group();
craneBridge.add(clawCarriage);

add(clawCarriage, new THREE.BoxGeometry(0.45, 0.4, 0.45), accentMat, [0, 0, 0]);
const cableBaseLen = 0.75;
const cable = add(
  clawCarriage,
  new THREE.CylinderGeometry(0.03, 0.03, cableBaseLen, 16),
  silverMat, [0, -0.5, 0]
);
// Kepala capit
const clawHead = new THREE.Group();
clawHead.position.y = -0.88;
clawCarriage.add(clawHead);

// Hub capit
add(clawHead, new THREE.CylinderGeometry(0.16, 0.16, 0.28, 16), bodyMat, [0, -0.14, 0]);

// Geometri 3 jari capit
const upperArmGeo = new THREE.BoxGeometry(0.06, 0.42, 0.08);
const tipGeo = new THREE.BoxGeometry(0.06, 0.34, 0.08);

const fingerPivots = [];
for (let i = 0; i < 3; i++) {
  const fingerPivot = new THREE.Group();
  fingerPivot.rotation.y = (i * Math.PI * 2) / 3;
  clawHead.add(fingerPivot);
  fingerPivots.push(fingerPivot);

  // Lengan atas perak miring keluar-bawah
  add(fingerPivot, upperArmGeo, silverMat, [0.22, -0.34, 0], [0, 0, 0.45]);

  // Cakar oranye di bagian bawah melengkung masuk ke dalam
  add(fingerPivot, tipGeo, accentMat, [0.26, -0.66, 0], [0, 0, -0.35]);
}

// ------------------------
// Animasi
// ------------------------
const keys = {};
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'Space' && clawState === 'idle') {
    clawState = 'dropping';
  }
});
window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

let clawState = 'idle'; // 'idle' | 'dropping' | 'closing' | 'lifting'
const baseHeadY = -0.88;
const minHeadY = -2.25;
let gripAmount = 0;

function updateClaw() {
  const moveSpeed = 0.035;
  const bound = 1.35;

  const cableTopY = -0.20;
  const cableLen = Math.max(0.05, cableTopY - clawHead.position.y);
  cable.scale.y = cableLen / cableBaseLen;    
  cable.position.y = (cableTopY + clawHead.position.y) * 0.5;

  if (clawState === 'idle') {
    if (keys['ArrowLeft'] || keys['KeyA']) clawCarriage.position.x -= moveSpeed;
    if (keys['ArrowRight'] || keys['KeyD']) clawCarriage.position.x += moveSpeed;
    if (keys['ArrowUp'] || keys['KeyW']) craneBridge.position.z -= moveSpeed;
    if (keys['ArrowDown'] || keys['KeyS']) craneBridge.position.z += moveSpeed;

    clawCarriage.position.x = THREE.MathUtils.clamp(clawCarriage.position.x, -bound, bound);
    craneBridge.position.z = THREE.MathUtils.clamp(craneBridge.position.z, -bound, bound);
  }

  if (clawState === 'dropping') {
    clawHead.position.y -= 0.025;
    gripAmount = THREE.MathUtils.lerp(gripAmount, 0, 0.15);
    if (clawHead.position.y <= minHeadY) {
      clawHead.position.y = minHeadY;
      clawState = 'closing';
    }
  } else if (clawState === 'closing') {
    gripAmount = THREE.MathUtils.lerp(gripAmount, 1, 0.12);
    if (gripAmount > 0.95) {
      gripAmount = 1;
      clawState = 'lifting';
    }
  } else if (clawState === 'lifting') {
    clawHead.position.y += 0.025;
    if (clawHead.position.y >= baseHeadY) {
      clawHead.position.y = baseHeadY;
      clawState = 'idle';
    }
  } else {
    gripAmount = THREE.MathUtils.lerp(gripAmount, 0, 0.1);
  }

  for (const pivot of fingerPivots) {
    pivot.rotation.z = -gripAmount * 0.28;
  }
}

// ------------------------
// LOOP
// ------------------------
function animate() {
  requestAnimationFrame(animate);
  updateClaw();
  controls.update();
  renderer.render(scene, camera);
}

animate();