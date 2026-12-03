import { useEffect } from 'react';
import Lenis from 'lenis';
import { prefersReducedMotion } from './reducedMotion';

// Smooth, eased scrolling. Skipped when reduced motion is preferred.
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -80 } });
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
}
