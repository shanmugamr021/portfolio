import { useEffect } from 'react';
import { prefersReducedMotion } from './reducedMotion';
import { useScrollFrame } from './useScrollFrame';

const show = (el: Element) => el.classList.add('in');

// Adds .in to each .reveal element when it scrolls into view.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal');
    if (prefersReducedMotion()) {
      els.forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          show(e.target);
          io.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // A fast jump can skip past elements without the observer firing: show anything already above the fold.
  useScrollFrame(() => {
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) show(el);
    });
  });
}
