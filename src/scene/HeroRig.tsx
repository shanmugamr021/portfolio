import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { mouse } from './mouse';
import { Occluder } from './Occluder';
import { Ring } from './Ring';
import { Spheres } from './Spheres';
import { ease, heroProgress } from './scroll';

// Follows the pointer, and turns, lifts and spreads out as the hero scrolls away.
export function HeroRig({ still }: { still: boolean }) {
  const group = useRef<Group>(null);
  const spread = useRef<Group>(null);
  useFrame(({ camera }, dt) => {
    const g = group.current;
    const s = spread.current;
    if (!g || !s || still) return;
    const p = heroProgress();
    g.rotation.y = ease(g.rotation.y, mouse.x * 0.3 + p * 0.9, dt);
    g.rotation.x = ease(g.rotation.x, -mouse.y * 0.18 + p * 0.35, dt);
    g.position.y = ease(g.position.y, p * 1.2, dt);
    const k = ease(s.scale.x, 1 + p * 0.7, dt);
    s.scale.set(k, k, 1);
    camera.position.z = ease(camera.position.z, 6 + p * 2.5, dt);
  });
  return (
    <>
    <Occluder />
    <group ref={group}>
      {/* Low and flat, so the rings circle the foot of the photo and never cross the body. */}
      <group position={[0, -1.7, 0]}>
        <Ring radius={1.35} tilt={[-1.8, 0.08, 0]} speed={0.12} color="#b97f00" still={still} />
        <Ring radius={1.6} tilt={[-1.76, -0.1, 0.04]} speed={-0.08} color="#151515" still={still} />
      </group>
      <group ref={spread}>
        <Spheres still={still} />
      </group>
    </group>
    </>
  );
}
