import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { DoubleSide, type Group } from 'three';
import { mouse } from '../mouse';
import { ease } from '../scroll';
import type { Materials } from './palette';

const swarm = [
  { color: 'gold', x: -1.5, y: 0.7, phase: 0 },
  { color: 'bloom', x: 1.4, y: 0.2, phase: 2.1 },
  { color: 'water', x: 0.2, y: 1.4, phase: 4.2 },
] as const;

// Butterflies circling the crown. They drift after the mouse.
export function Butterflies({ m }: { m: Materials }) {
  const group = useRef<Group>(null);
  // Wings are flat, so they need a copy of each colour that shows on both faces.
  const wings = useMemo(() => swarm.map((b) => {
    const wing = m[b.color].clone();
    wing.side = DoubleSide;
    return wing;
  }), [m]);
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    group.current?.children.forEach((fly, i) => {
      const b = swarm[i];
      const x = b.x + Math.sin(t * 0.7 + b.phase) * 0.35 + mouse.x * 0.6;
      const y = b.y + Math.cos(t * 0.9 + b.phase) * 0.25 + mouse.y * 0.5;
      fly.position.x = ease(fly.position.x, x, dt, 1.5 + i * 0.5);
      fly.position.y = ease(fly.position.y, y, dt, 1.5 + i * 0.5);
      const flap = Math.abs(Math.sin(t * 9 + b.phase)) * 1.1;
      fly.children[0].rotation.y = flap;
      fly.children[1].rotation.y = -flap;
    });
  });
  return (
    <group ref={group}>
      {swarm.map((b, i) => (
          <group key={b.color} scale={1.2} position={[b.x, b.y, 0]} rotation={[0.5, 0, 0.2]}>
            {[-1, 1].map((side) => (
              <group key={side}>
                <mesh position={[side * 0.12, 0.03, 0]} scale={[1, 0.8, 1]} material={wings[i]}>
                  <circleGeometry args={[0.13, 20]} />
                </mesh>
                <mesh position={[side * 0.08, -0.09, 0]} material={wings[i]}>
                  <circleGeometry args={[0.08, 16]} />
                </mesh>
              </group>
            ))}
            <mesh material={m.dark}>
              <capsuleGeometry args={[0.018, 0.2, 4, 8]} />
            </mesh>
          </group>
      ))}
    </group>
  );
}
