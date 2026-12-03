import { prefersReducedMotion } from './reducedMotion';
import { useScrollFrame } from './useScrollFrame';

// Moves every [data-speed] element relative to its distance from the viewport centre.
export function useParallax() {
  useScrollFrame(() => {
    if (prefersReducedMotion()) return;
    const mid = window.innerHeight / 2;
    document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
      const r = el.parentElement!.getBoundingClientRect();
      const offset = r.top + r.height / 2 - mid;
      el.style.setProperty('--py', `${offset * Number(el.dataset.speed) * -1}px`);
    });
  });
}
