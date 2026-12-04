import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import type { Materials } from './palette';

// The busy work behind the scenes: a beehive and its bees.
export function Hive({ m }: { m: Materials }) {
  const bees = useRef<Group>(null);
  useFrame(({ clock }) => {
    bees.current?.children.forEach((c, i) => {
      const a = clock.elapsedTime * (0.9 + i * 0.12) + i * 1.5;
      c.position.set(Math.cos(a) * (0.75 + i * 0.1), -0.75 + Math.sin(a * 1.7) * 0.3, Math.sin(a) * 0.6);
      c.rotation.y = -a - Math.PI / 2;
    });
  });
  return (
    <group>
      <mesh position={[0, -0.1, 0]} material={m.wood}>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
      </mesh>
      {[0.22, 0.34, 0.42, 0.42, 0.33, 0.2].map((r, i) => (
        <mesh key={i} position={[0, -0.3 - i * 0.17, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.gold}>
          <torusGeometry args={[r * 0.75, 0.12, 14, 32]} />
        </mesh>
      ))}
      <mesh position={[0, -0.85, 0.44]} material={m.dark}>
        <circleGeometry args={[0.1, 20]} />
      </mesh>
      <group ref={bees}>
        {[0, 1, 2, 3, 4].map((i) => (
          <group key={i}>
            <mesh scale={[1.4, 1, 1]} material={m.gold}>
              <sphereGeometry args={[0.08, 12, 12]} />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]} material={m.dark}>
              <torusGeometry args={[0.075, 0.018, 8, 20]} />
            </mesh>
            <mesh position={[0, 0.1, 0]} scale={[0.8, 0.25, 1.3]} material={m.water}>
              <sphereGeometry args={[0.08, 10, 10]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
