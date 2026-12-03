import { useEffect, useRef } from 'react';
import { hasFinePointer, prefersReducedMotion } from '../../hooks/reducedMotion';

// A soft ring that trails the mouse and grows over links. The system cursor stays visible.
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ring.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    let x = -100, y = -100, cx = x, cy = y, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as Element | null;
      el.classList.toggle('hover', !!t?.closest('a, button, .tilt'));
    };
    const tick = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    el.classList.add('on');
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ring} className="cursor" aria-hidden="true" />;
}
