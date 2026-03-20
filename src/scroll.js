import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function initScrollCamera(camera) {
  const keyframes = [
    { prog: 0,    x: 0,  y: 8,  z: 30,   lookZ: 0    }, // Hero
    { prog: 0.33, x: -6, y: 3,  z: -40,  lookZ: -60  }, // About
    { prog: 0.66, x: 6,  y: 5,  z: -100, lookZ: -120 }, // Projects
    { prog: 1,    x: 0,  y: 14, z: -155, lookZ: -175 }, // Contact
  ];

  ScrollTrigger.create({
    trigger: '#scroll-container',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1.5,
    onUpdate: (self) => {
      const p = self.progress;
      for (let i = 0; i < keyframes.length - 1; i++) {
        const a = keyframes[i], b = keyframes[i + 1];
        if (p >= a.prog && p <= b.prog) {
          const t = (p - a.prog) / (b.prog - a.prog);
          camera.position.x = THREE.MathUtils.lerp(a.x, b.x, t);
          camera.position.y = THREE.MathUtils.lerp(a.y, b.y, t);
          camera.position.z = THREE.MathUtils.lerp(a.z, b.z, t);
          camera.lookAt(0, 2, THREE.MathUtils.lerp(a.lookZ, b.lookZ, t));
        }
      }
    }
  });
}
