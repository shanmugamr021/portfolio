import { lazy } from 'react';
import { InfoChip } from '../components/ui/InfoChip';
import { SceneBoundary } from '../components/ui/SceneBoundary';
import { Portrait } from './Portrait';

const HeroScene = lazy(() => import('../scene/HeroScene'));

// Portrait on the yellow shape, with parallax layers and the 3D scene on top.
export function HeroArt() {
  return (
    <div className="hero-art">
      <div className="layer blob" data-speed="0.08" aria-hidden="true" />
      <div className="layer blob-dark" data-speed="0.2" aria-hidden="true" />
      <div className="layer dots" data-speed="-0.15" aria-hidden="true" />
      <Portrait />
      <div className="badge layer" data-speed="0.25" aria-hidden="true">
        <strong>12+</strong><span>years<br />experience</span>
      </div>
      <InfoChip className="chip-a" icon="AI" text="AI-driven development" speed={0.3} />
      <InfoChip className="chip-b" icon="☁" text="Azure certified" speed={-0.2} />
      <div className="hero-canvas">
        <SceneBoundary>
          <HeroScene />
        </SceneBoundary>
      </div>
    </div>
  );
}
