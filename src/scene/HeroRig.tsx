import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { Ring } from './Ring';
import { Spheres } from './Spheres';
import { ease, heroProgress } from './scroll';

// Follows the pointer, and turns, lifts and spreads out as the hero scrolls away.
export function HeroRig({ still }: { still: boolean }) {
  const group = useRef<Group>(null);
  const spread = useRef<Group>(null);
  useFrame(({ pointer, camera }, dt) => {
    const g = group.current;
    const s = spread.current;
    if (!g || !s || still) return;
    const p = heroProgress();
    g.rotation.y = ease(g.rotation.y, pointer.x * 0.25 + p * 0.9, dt);
    g.rotation.x = ease(g.rotation.x, -pointer.y * 0.15 + p * 0.35, dt);
    g.position.y = ease(g.position.y, p * 1.2, dt);
    const k = ease(s.scale.x, 1 + p * 0.7, dt);
    s.scale.set(k, k, 1);
    camera.position.z = ease(camera.position.z, 6 + p * 2.5, dt);
  });
  return (
    <group ref={group}>
      <group position={[0, -1.45, 0]}>
        <Ring radius={1.7} tilt={[1.18, 0.18, 0]} speed={0.12} color="#b97f00" still={still} />
        <Ring radius={1.98} tilt={[1.25, -0.22, 0.1]} speed={-0.08} color="#151515" still={still} />
      </group>
      <group ref={spread}>
        <Spheres still={still} />
      </group>
    </group>
  );
}
