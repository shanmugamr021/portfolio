import type { PointerEvent } from 'react';
import { prefersReducedMotion } from './reducedMotion';

// Pulls an element a little towards the mouse while hovered.
export function useMagnetic(pull = 0.3) {
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * pull;
    const y = (e.clientY - r.top - r.height / 2) * pull;
    e.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onPointerLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };
  return { onPointerMove, onPointerLeave };
}
