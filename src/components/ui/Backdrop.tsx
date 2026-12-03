import { lazy, useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../hooks/reducedMotion';
import { SceneBoundary } from './SceneBoundary';

const BackdropScene = lazy(() => import('../../scene/BackdropScene'));

// Loads the scroll-flight 3D layer on wide screens only, after the page is idle.
export function Backdrop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(min-width: 768px)').matches) return;
    const id = window.setTimeout(() => setShow(true), 600);
    return () => window.clearTimeout(id);
  }, []);
  if (!show) return null;
  return (
    <div className="backdrop" aria-hidden="true">
      <SceneBoundary>
        <BackdropScene />
      </SceneBoundary>
    </div>
  );
}
