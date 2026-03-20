import * as THREE from 'three';

export function buildCity(scene) {
  // Ground / road
  const roadGeo = new THREE.PlaneGeometry(10, 300);
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
  const road = new THREE.Mesh(roadGeo, roadMat);
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0, -100);
  scene.add(road);

  // Road markings
  for (let i = 0; i < 30; i++) {
    const markGeo = new THREE.PlaneGeometry(0.2, 3);
    const markMat = new THREE.MeshStandardMaterial({ color: 0xffff00 });
    const mark = new THREE.Mesh(markGeo, markMat);
    mark.rotation.x = -Math.PI / 2;
    mark.position.set(0, 0.01, -i * 8);
    scene.add(mark);
  }

  // Pavement
  const pavGeo = new THREE.PlaneGeometry(200, 300);
  const pavMat = new THREE.MeshStandardMaterial({ color: 0x1a1a2e });
  const pav = new THREE.Mesh(pavGeo, pavMat);
  pav.rotation.x = -Math.PI / 2;
  pav.position.set(0, -0.01, -100);
  scene.add(pav);

  // Buildings
  const buildingMat = new THREE.MeshStandardMaterial({ color: 0x112233 });

  // Canvas texture for windows
  const texCanvas = document.createElement('canvas');
  texCanvas.width = 64;
  texCanvas.height = 128;
  const ctx = texCanvas.getContext('2d');
  ctx.fillStyle = '#0a0a1a';
  ctx.fillRect(0, 0, 64, 128);
  for (let r = 0; r < 16; r++) {
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = Math.random() > 0.4 ? '#ffffaa' : '#112233';
      ctx.fillRect(c * 16 + 2, r * 8 + 2, 12, 5);
    }
  }
  buildingMat.map = new THREE.CanvasTexture(texCanvas);

  const COUNT = 200;
  const buildingGeo = new THREE.BoxGeometry(1, 1, 1);
  const mesh = new THREE.InstancedMesh(buildingGeo, buildingMat, COUNT);
  mesh.castShadow = true;
  const dummy = new THREE.Object3D();

  for (let i = 0; i < COUNT; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const x = side * (8 + Math.random() * 20);
    const z = -Math.random() * 200;
    const height = 5 + Math.random() * 25;
    const width = 2 + Math.random() * 4;

    dummy.position.set(x, height / 2, z);
    dummy.scale.set(width, height, width);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  scene.add(mesh);

  // Neon lights along the street
  const neonColors = [0xff00ff, 0x00ffff, 0xff4400, 0x00ff88];
  for (let i = 0; i < 12; i++) {
    const light = new THREE.PointLight(neonColors[i % neonColors.length], 3, 25);
    light.position.set((i % 2 === 0 ? 6 : -6), 2, -i * 15);
    scene.add(light);
  }
}
