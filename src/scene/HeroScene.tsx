import { Canvas } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { onScene } from '../components/cinema/sceneEvents';
import { prefersReducedMotion } from '../hooks/reducedMotion';
import { useInView } from '../hooks/useInView';
import { HeroRig } from './HeroRig';
import { Lights } from './Lights';

// Spheres and rings around the hero portrait. Pauses when the hero is not on screen.
export default function HeroScene() {
  const still = prefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>();
  const [heroShot, setHeroShot] = useState(true);
  useEffect(() => onScene((s) => setHeroShot(!s.cinema || s.index === 0)), []);
  const live = inView && heroShot;
  return (
    <div ref={ref} className="fill">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        frameloop={still ? 'demand' : live ? 'always' : 'never'}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        aria-hidden="true"
      >
        <Lights />
        <HeroRig still={still} />
      </Canvas>
    </div>
  );
}
