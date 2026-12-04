import { useMemo } from 'react';
import type { Materials } from './palette';
import { seeded } from './random';

// A mound of soil with grass tufts and pebbles. Its top surface is at y = 0.
export function Ground({ m }: { m: Materials }) {
  const tufts = useMemo(() => {
    const rand = seeded(42);
    return Array.from({ length: 90 }, () => {
      const angle = rand() * Math.PI * 2;
      const r = 0.35 + rand() * 0.75;
      return {
        position: [Math.cos(angle) * r, 0.1 * (1.2 - r), Math.sin(angle) * r] as const,
        tilt: (rand() - 0.5) * 0.7,
        height: 0.14 + rand() * 0.14,
      };
    });
  }, []);
  return (
    <group>
      <mesh scale={[1, 0.16, 1]} material={m.soil}>
        <sphereGeometry args={[1.2, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      {tufts.map((t, i) => (
        <mesh key={i} position={t.position} rotation={[0, 0, t.tilt]} material={i % 2 ? m.leaf : m.leafLight}>
          <coneGeometry args={[0.022, t.height, 5]} />
        </mesh>
      ))}
      {[[-0.8, 0.06, 0.55, 0.11], [0.9, 0.05, 0.35, 0.08], [0.55, 0.07, 0.75, 0.06]].map(([x, y, z, r]) => (
        <mesh key={x} position={[x, y, z]} material={m.stone}>
          <dodecahedronGeometry args={[r, 0]} />
        </mesh>
      ))}
    </group>
  );
}
