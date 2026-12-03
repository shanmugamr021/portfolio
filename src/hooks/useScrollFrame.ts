import { useEffect, useRef } from 'react';

// Runs fn at most once per frame while the page scrolls or resizes.
export function useScrollFrame(fn: () => void) {
  const saved = useRef(fn);
  saved.current = fn;
  useEffect(() => {
    let queued = false;
    const run = () => {
      queued = false;
      saved.current();
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(run);
      }
    };
    run();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
}
