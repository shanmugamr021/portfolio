import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import type { Materials } from './palette';
import type { Point } from './Wood';

// Data: every drop collected.
export function Dew({ m, at }: { m: Materials; at: Point[] }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    group.current?.children.forEach((c, i) => {
      c.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2 + i * 1.4) * 0.12);
    });
  });
  return (
    <group ref={group}>
      {at.map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh material={m.water}>
            <sphereGeometry args={[0.15, 24, 24]} />
          </mesh>
          <mesh position={[0, 0.17, 0]} material={m.water}>
            <coneGeometry args={[0.12, 0.22, 24]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
