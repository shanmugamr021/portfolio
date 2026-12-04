import type { Materials } from './palette';

const puffs: [x: number, y: number, r: number][] = [
  [-1.15, -0.15, 0.7], [-0.35, 0.3, 0.98], [0.65, 0.18, 0.86], [1.35, -0.2, 0.6], [0.1, -0.3, 0.8],
];

// An Azure-blue cloud.
export function Cloud({ m }: { m: Materials }) {
  return (
    <group>
      {puffs.map(([x, y, r]) => (
        <mesh key={x} position={[x, y, 0]} scale={[1, 1, 0.75]} material={m.main}>
          <sphereGeometry args={[r, 40, 40]} />
        </mesh>
      ))}
    </group>
  );
}
