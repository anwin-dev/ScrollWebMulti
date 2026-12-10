import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Collects cleanup callbacks for an animation module so it can be fully stopped.
export function createLife() {
  const fns = [];
  const life = {
    disposed: false,
    raf: 0,
    add(fn) { fns.push(fn); },
    dispose() {
      if (life.disposed) return;
      life.disposed = true;
      cancelAnimationFrame(life.raf);
      ScrollTrigger.getAll().forEach(t => t.kill());
      while (fns.length) { try { fns.pop()(); } catch (e) { console.error(e); } }
    },
  };
  return life;
}
