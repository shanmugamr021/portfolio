import type { PointerEvent } from 'react';
import { prefersReducedMotion } from './reducedMotion';

// Pointer handlers that tilt an element towards the mouse and move a glare.
export function useTilt(strength = 10) {
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const s = e.currentTarget.style;
    s.setProperty('--rx', `${(0.5 - y) * strength}deg`);
    s.setProperty('--ry', `${(x - 0.5) * strength}deg`);
    s.setProperty('--gx', `${x * 100}%`);
    s.setProperty('--gy', `${y * 100}%`);
  };
  const onPointerLeave = (e: PointerEvent<HTMLElement>) => {
    const s = e.currentTarget.style;
    s.setProperty('--rx', '0deg');
    s.setProperty('--ry', '0deg');
  };
  return { onPointerMove, onPointerLeave };
}
