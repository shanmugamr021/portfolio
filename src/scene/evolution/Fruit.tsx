import type { Materials } from './palette';
import { clusters } from './shape';

// Ripe fruit hanging under the leaves.
export function Fruit({ m }: { m: Materials }) {
  return (
    <>
      {clusters.flatMap(([x, y, z], i) =>
        [-0.22, 0.2].map((dx, j) => (
          <group key={`${i}-${j}`} position={[x + dx, y - 0.34 - j * 0.1, z + 0.32]}>
            <mesh position={[0, 0.16, 0]} material={m.wood}>
              <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            </mesh>
            <mesh material={(i + j) % 3 ? m.gold : m.red}>
              <sphereGeometry args={[0.13, 20, 20]} />
            </mesh>
          </group>
        )),
      )}
    </>
  );
}
