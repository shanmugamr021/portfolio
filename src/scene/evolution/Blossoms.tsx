import type { Materials } from './palette';
import { seeded } from './random';
import type { Point } from './Wood';

type Props = { m: Materials; at: Point[]; each?: number; reach?: number };

// Five-petal flowers scattered across the front of each bunch of leaves.
export function Blossoms({ m, at, each = 4, reach = 0.4 }: Props) {
  const rand = seeded(7);
  return (
    <>
      {at.flatMap(([x, y, z], i) =>
        Array.from({ length: each }, (_, j) => (
          <group key={`${i}-${j}`}
            position={[x + (rand() - 0.5) * reach * 1.6, y + (rand() - 0.5) * reach, z + reach * 0.9]}>
            {[0, 1, 2, 3, 4].map((k) => (
              <mesh key={k} material={m.bloom} scale={[1, 1, 0.4]}
                position={[Math.cos(k * 1.2566) * 0.075, Math.sin(k * 1.2566) * 0.075, 0]}>
                <sphereGeometry args={[0.065, 10, 8]} />
              </mesh>
            ))}
            <mesh material={m.gold} position={[0, 0, 0.035]}>
              <sphereGeometry args={[0.045, 10, 8]} />
            </mesh>
          </group>
        )),
      )}
    </>
  );
}
