import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import type { Materials } from './palette';
import { branches } from './shape';

// Three degrees and two certifications, hung from five branches.
export function Medals({ m }: { m: Materials }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    group.current?.children.forEach((c, i) => {
      c.rotation.z = Math.sin(clock.elapsedTime * 1.6 + i) * 0.14;
    });
  });
  return (
    <group ref={group}>
      {branches.slice(0, 5).map(({ tip: [x, y, z] }, i) => (
        <group key={i} position={[x, y - 0.2, z + 0.45]}>
          <mesh position={[0, -0.18, 0]} material={i < 3 ? m.red : m.main}>
            <boxGeometry args={[0.11, 0.38, 0.03]} />
          </mesh>
          <mesh position={[0, -0.48, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.gold}>
            <cylinderGeometry args={[0.17, 0.17, 0.06, 28]} />
          </mesh>
          <mesh position={[0, -0.48, 0.05]} material={m.gold}>
            <octahedronGeometry args={[0.08, 0]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
