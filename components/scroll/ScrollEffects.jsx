'use client';
import { useEffect } from 'react';

// Starts the Three.js / GSAP scene in the browser only (never during server rendering).
export default function ScrollEffects() {
  useEffect(() => {
    let dispose = () => {};
    let cancelled = false;
    import('@/lib/scroll-scene').then(({ initScrollScene }) => {
      if (!cancelled) dispose = initScrollScene();
    });
    return () => { cancelled = true; dispose(); };
  }, []);
  return null;
}
