import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import type { Materials } from './palette';
import type { Point } from './Wood';

const dots: Point[] = [[-0.07, 0.15, 0.08], [0.07, 0.15, 0.08], [-0.09, 0.1, -0.1], [0.09, 0.1, -0.1]];

// Testing: ladybirds patrolling the branch for bugs.
export function Ladybirds({ m, at }: { m: Materials; at: Point[] }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    group.current?.children.forEach((c, i) => {
      c.position.x = at[i][0] + Math.sin(clock.elapsedTime * 0.7 + i * 2) * 0.14;
    });
  });
  return (
    <group ref={group}>
      {at.map((p, i) => (
        <group key={i} position={p} rotation={[0.9, 0, 0]} scale={1.35}>
          <mesh material={m.red}>
            <sphereGeometry args={[0.17, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
          <mesh position={[0, 0.02, 0.17]} material={m.dark}>
            <sphereGeometry args={[0.075, 14, 14]} />
          </mesh>
          {dots.map((d) => (
            <mesh key={d.join()} position={d} material={m.dark}>
              <sphereGeometry args={[0.033, 8, 8]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
