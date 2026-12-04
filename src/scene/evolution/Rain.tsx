import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { Cloud } from './Cloud';
import type { Materials } from './palette';
import { seeded } from './random';

const rand = seeded(11);
const drops = Array.from({ length: 28 }, () => ({ x: (rand() - 0.5) * 1.9, z: rand() * 0.7, phase: rand() }));

// A cloud that waters what grows beneath it.
export function Rain({ m, fall = 2.2 }: { m: Materials; fall?: number }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    group.current?.children.forEach((c, i) => {
      c.position.y = -0.4 - ((clock.elapsedTime * 0.7 + drops[i].phase) % 1) * fall;
    });
  });
  return (
    <group>
      <group scale={0.6}><Cloud m={m} /></group>
      <group ref={group}>
        {drops.map((d, i) => (
          <mesh key={i} position={[d.x, 0, d.z]} scale={[1, 2.4, 1]} material={m.water}>
            <sphereGeometry args={[0.035, 8, 8]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
