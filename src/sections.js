import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function initSections() {
  const cards = document.querySelectorAll('.card');

  cards.forEach((card) => {
    // Start invisible and slightly shifted down
    gsap.set(card, { opacity: 0, y: 40 });

    ScrollTrigger.create({
      trigger: card,
      start: 'top 80%',   // animate in when card is 80% down the viewport
      end: 'bottom 20%',
      onEnter: () => {
        gsap.to(card, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out'
        });
      },
      onLeaveBack: () => {
        // Fade back out when scrolling back up
        gsap.to(card, {
          opacity: 0,
          y: 40,
          duration: 0.4,
          ease: 'power2.in'
        });
      }
    });
  });

  // Animate tags inside each card with a stagger
  document.querySelectorAll('.tag').forEach((tag, i) => {
    gsap.set(tag, { opacity: 0, scale: 0.8 });
    ScrollTrigger.create({
      trigger: tag,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(tag, {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          delay: (i % 5) * 0.08, // stagger within each card
          ease: 'back.out(1.7)'
        });
      }
    });
  });

  // Animate project items with stagger
  document.querySelectorAll('.project-item').forEach((item, i) => {
    gsap.set(item, { opacity: 0, x: i % 2 === 0 ? -20 : 20 });
    ScrollTrigger.create({
      trigger: item,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(item, {
          opacity: 1,
          x: 0,
          duration: 0.5,
          delay: i * 0.1,
          ease: 'power2.out'
        });
      }
    });
  });
}
