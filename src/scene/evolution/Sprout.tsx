import type { Materials } from './palette';
import { Wood } from './Wood';

const leaves: [x: number, y: number, tilt: number, size: number][] = [
  [-0.58, 1.65, -0.45, 1], [0.6, 1.8, 0.45, 1], [-0.32, 0.9, -0.2, 0.6], [0.02, 2.35, 1.4, 0.55],
];

// Chapter 2: a bending stem, veined leaves and a drop of dew.
export function Sprout({ m }: { m: Materials }) {
  return (
    <group>
      <Wood points={[[0, 0, 0], [0.12, 0.7, 0], [-0.05, 1.4, 0], [0.02, 2.1, 0]]} from={0.12} to={0.045} material={m.leaf} />
      {leaves.map(([x, y, tilt, size]) => (
        <group key={y} position={[x, y, 0]} rotation={[0.3, 0, tilt]} scale={size}>
          <mesh scale={[1, 0.45, 0.22]} material={m.leafLight}>
            <sphereGeometry args={[0.62, 32, 32]} />
          </mesh>
          <mesh position={[0, 0, 0.15]} rotation={[0, 0, Math.PI / 2]} material={m.leaf}>
            <cylinderGeometry args={[0.016, 0.016, 1.1, 8]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.85, 1.96, 0.2]} material={m.water}>
        <sphereGeometry args={[0.1, 20, 20]} />
      </mesh>
    </group>
  );
}
