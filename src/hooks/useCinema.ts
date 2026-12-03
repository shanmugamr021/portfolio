import { useEffect } from 'react';
import { emitScene } from '../components/cinema/sceneEvents';
import { prefersReducedMotion } from './reducedMotion';
import { useScrollFrame } from './useScrollFrame';

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const wideEnough = () => window.innerWidth >= 900 && window.innerHeight >= 560 && !prefersReducedMotion();

// A shot is sharp and still while |sp| <= HOLD; it changes over the rest of its scroll.
const HOLD = 0.4;
const EDGE = 0.5;

const position = (el: Element) => {
  const r = el.getBoundingClientRect();
  return (r.top + r.height / 2 - window.innerHeight / 2) / r.height;
};

// Film-style scroll: every .scene keeps its content in one fixed place on screen.
// --sp is the raw position (-0.5 to 0.5 while on screen), --sm is 0 during the hold
// and reaches -1 or 1 at the change, --so is opacity and --fit shrinks tall shots.
export function useCinema() {
  useScrollFrame(() => {
    const root = document.documentElement;
    const on = wideEnough();
    root.classList.toggle('cinema', on);
    const scenes = document.querySelectorAll<HTMLElement>('.scene');
    let best = 0;
    let bestDist = Infinity;
    scenes.forEach((el, i) => {
      const sp = position(el);
      const move = Math.sign(sp) * clamp((Math.abs(sp) - HOLD) / (EDGE - HOLD));
      const so = 1 - Math.abs(move);
      el.style.setProperty('--sp', sp.toFixed(4));
      el.style.setProperty('--sm', move.toFixed(4));
      el.style.setProperty('--so', so.toFixed(3));
      el.classList.toggle('active', so > 0.5);
      const inner = el.querySelector<HTMLElement>('.scene-inner');
      if (inner) {
        const room = window.innerHeight - 140; // nav bar above, chapter counter below
        el.style.setProperty('--fit', Math.min(1, room / inner.offsetHeight).toFixed(3));
      }
      if (Math.abs(sp) < bestDist) {
        bestDist = Math.abs(sp);
        best = i;
      }
    });
    const current = scenes[best];
    root.dataset.tone = on && current ? current.dataset.tone : '';
    emitScene({ index: best, total: scenes.length, label: current?.dataset.label ?? '', cinema: on });
  });

  // Never rest between two shots: if scrolling stops mid-change, glide to the nearer one.
  useEffect(() => {
    let timer = 0;
    const settle = () => {
      if (!document.documentElement.classList.contains('cinema')) return;
      for (const el of document.querySelectorAll('.scene')) {
        const sp = position(el);
        if (Math.abs(sp) > HOLD && Math.abs(sp) <= EDGE) {
          const target = (sp > 0 ? sp - HOLD * 0.8 : sp + HOLD * 0.8) * el.getBoundingClientRect().height;
          window.scrollBy({ top: target, behavior: 'smooth' });
          return;
        }
      }
    };
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 220);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Keyboard users: tabbing to a link in another scene scrolls that scene into view.
  useEffect(() => {
    const onFocus = (e: FocusEvent) => {
      if (!document.documentElement.classList.contains('cinema')) return;
      const scene = (e.target as Element).closest<HTMLElement>('.scene');
      if (scene && !scene.classList.contains('active')) {
        window.scrollTo({ top: scene.offsetTop, behavior: 'instant' as ScrollBehavior });
      }
    };
    document.addEventListener('focusin', onFocus);
    return () => document.removeEventListener('focusin', onFocus);
  }, []);
}
