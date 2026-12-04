import type { Materials } from './palette';
import { Wood } from './Wood';

// Chapter 1: a seed on the soil, split open with its first shoot and root.
export function Seed({ m }: { m: Materials }) {
  return (
    <group position={[0, 0.5, 0]}>
      <mesh rotation={[0, 0, 0.5]} scale={[0.7, 1, 0.65]} material={m.wood}>
        <sphereGeometry args={[0.65, 40, 40]} />
      </mesh>
      <mesh rotation={[0, 0, 0.5]} scale={[0.72, 1.02, 0.66]} material={m.gold}>
        <torusGeometry args={[0.645, 0.018, 8, 64]} />
      </mesh>
      <Wood points={[[-0.3, 0.52, 0], [-0.55, 0.85, 0], [-0.42, 1.12, 0]]} from={0.07} to={0.04} material={m.leafLight} />
      <mesh position={[-0.28, 1.18, 0]} rotation={[0, 0, -0.9]} scale={[0.5, 1, 0.3]} material={m.leaf}>
        <sphereGeometry args={[0.24, 24, 24]} />
      </mesh>
      <Wood points={[[0.25, -0.45, 0.2], [0.5, -0.6, 0.3], [0.85, -0.52, 0.35]]} from={0.055} to={0.012} material={m.stone} />
    </group>
  );
}
