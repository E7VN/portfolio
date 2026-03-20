import * as THREE from 'three';
import { buildCity } from './city.js';
import { createCars, updateCars } from './cars.js';
import { initScrollCamera } from './scroll.js';
import { initSections } from './sections.js';

// ── Renderer ──
const canvas = document.querySelector('#bg-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;

// ── Scene ──
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x05050f, 0.012);
scene.background = new THREE.Color(0x05050f);

// ── Camera ──
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  300
);
camera.position.set(0, 8, 30);

// ── Lighting ──
scene.add(new THREE.AmbientLight(0x111133, 2));
const dirLight = new THREE.DirectionalLight(0x6688cc, 1.5);
dirLight.position.set(10, 30, 10);
scene.add(dirLight);

// ── Build scene ──
buildCity(scene);
const cars = createCars(scene);

// ── Scroll camera + section animations ──
initScrollCamera(camera);
initSections();

// ── Dismiss loader ──
renderer.compile(scene, camera);
document.getElementById('loader').classList.add('hidden');

// ── Resize handler ──
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ── Render loop ──
function animate() {
  requestAnimationFrame(animate);
  updateCars(cars);
  renderer.render(scene, camera);
}
animate();
