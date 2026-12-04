import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import type { Materials } from './palette';

const spots: [number, number, number][] = [
  [-1.9, 1.3, 0.4], [-0.9, 2.1, 0.5], [0.9, 1.9, 0.6], [2.1, 1.0, 0.2], [1.8, -0.2, 0.6], [-2.1, 0, 0.5],
];

// AI sparks twinkling around the full tree.
export function Sparks({ m }: { m: Materials }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    group.current?.children.forEach((c, i) => {
      c.scale.setScalar(0.65 + 0.55 * Math.abs(Math.sin(clock.elapsedTime * 2 + i * 1.3)));
      c.rotation.y = clock.elapsedTime + i;
    });
  });
  return (
    <group ref={group}>
      {spots.map((p, i) => (
        <mesh key={i} position={p} material={m.glow}>
          <octahedronGeometry args={[0.2, 0]} />
        </mesh>
      ))}
    </group>
  );
}
