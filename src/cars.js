import * as THREE from 'three';

const ROAD_Z_START = 30;
const ROAD_Z_END = -200;

export function createCars(scene) {
  const cars = [];
  const carGeo = new THREE.BoxGeometry(1.5, 0.6, 3);

  for (let i = 0; i < 14; i++) {
    const lane = i % 2 === 0 ? -2 : 2;
    const colors = [0xff3300, 0x0088ff, 0xffff00, 0xffffff, 0xff00ff];
    const color = colors[i % colors.length];
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.4
    });
    const car = new THREE.Mesh(carGeo, mat);
    car.position.set(
      lane,
      0.4,
      Math.random() * (ROAD_Z_START - ROAD_Z_END) + ROAD_Z_END
    );
    car.userData.speed = (i % 2 === 0 ? 1 : -1) * (0.3 + Math.random() * 0.4);
    scene.add(car);
    cars.push(car);
  }
  return cars;
}

export function updateCars(cars) {
  cars.forEach(car => {
    car.position.z += car.userData.speed;
    // Recycle car to the other end when it exits view
    if (car.position.z > ROAD_Z_START) car.position.z = ROAD_Z_END;
    if (car.position.z < ROAD_Z_END)   car.position.z = ROAD_Z_START;
  });
}