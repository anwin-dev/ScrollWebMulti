'use client';
import { useEffect } from 'react';

// Starts the scroll animations and the WebGL particles in the browser only.
export default function LandingEffects() {
  useEffect(() => {
    const disposers = [];
    let cancelled = false;
    Promise.all([import('@/lib/landing-scroll'), import('@/lib/landing-particles')]).then(
      ([{ initLandingScroll }, { initLandingParticles }]) => {
        if (cancelled) return;
        disposers.push(initLandingScroll());    // sets window.RD first
        disposers.push(initLandingParticles()); // reads window.RD
      });
    return () => { cancelled = true; disposers.forEach(d => d()); };
  }, []);
  return null;
}
