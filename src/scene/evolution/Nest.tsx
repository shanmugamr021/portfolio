import type { Materials } from './palette';

function Bird({ m, x, facing }: { m: Materials; x: number; facing: number }) {
  return (
    <group position={[x, 0.2, 0]} scale={[facing, 1, 1]}>
      <mesh scale={[1.2, 1, 0.9]} material={m.main}>
        <sphereGeometry args={[0.17, 24, 24]} />
      </mesh>
      <mesh position={[0.17, 0.17, 0]} material={m.main}>
        <sphereGeometry args={[0.11, 20, 20]} />
      </mesh>
      <mesh position={[0.31, 0.16, 0]} rotation={[0, 0, -Math.PI / 2]} material={m.gold}>
        <coneGeometry args={[0.045, 0.12, 12]} />
      </mesh>
      <mesh position={[0.21, 0.2, 0.095]} material={m.dark}>
        <sphereGeometry args={[0.022, 8, 8]} />
      </mesh>
      <mesh position={[-0.28, 0.07, 0]} rotation={[0, 0, 0.5]} scale={[1.8, 0.35, 0.8]} material={m.main}>
        <sphereGeometry args={[0.11, 12, 12]} />
      </mesh>
    </group>
  );
}

// Looking after a team: a nest with birds in it.
export function Nest({ m }: { m: Materials }) {
  return (
    <group>
      {[0.36, 0.33, 0.28].map((r, i) => (
        <mesh key={r} position={[0, 0.08 - i * 0.075, 0]} rotation={[Math.PI / 2 + (i - 1) * 0.1, 0, i]} material={m.soil}>
          <torusGeometry args={[r, 0.065, 8, 28]} />
        </mesh>
      ))}
      <Bird m={m} x={-0.2} facing={1} />
      <Bird m={m} x={0.22} facing={-1} />
    </group>
  );
}
