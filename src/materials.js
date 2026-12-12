import * as THREE from 'three';

export const wallColor = 0xcdbfa6;

export const floorMat = new THREE.MeshStandardMaterial({
  color: 0xe6ddcc,
  roughness: 0.8,
  metalness: 0,
});

export const bodyMat = new THREE.MeshStandardMaterial({
  color: 0x4a4f57,
  roughness: 0.5,
  metalness: 0.05,
});

export const silverMat = new THREE.MeshStandardMaterial({
  color: 0xd6d9de,
  roughness: 0.4,
  metalness: 0.1,
});

export const accentMat = new THREE.MeshStandardMaterial({
  color: 0xf08a24,
  roughness: 0.4,
  metalness: 0,
});

export const holeMat = new THREE.MeshStandardMaterial({
  color: 0x2a2d31,
  roughness: 0.9,
  metalness: 0,
});

export const glassMat = new THREE.MeshPhysicalMaterial({
  color: 0xf4f6f8,
  transparent: true,
  opacity: 0.12,
  roughness: 0.06,
  depthWrite: false,
});

export const bulbMat = new THREE.MeshBasicMaterial({
  color: 0xfff3d0,
});

// 5 warna bola hadiah
const prizeColors = [0xd93a2f, 0xe8861f, 0x58a63a, 0xece8de, 0x8f5cb8];
export const prizeMats = prizeColors.map(
  (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0 })
);
