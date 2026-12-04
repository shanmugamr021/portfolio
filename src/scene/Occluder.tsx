// An unseen cut-out roughly where the body is, so the back of each ring passes behind it.
export function Occluder() {
  return (
    <mesh position={[0, -1.35, 0]} renderOrder={-1}>
      <planeGeometry args={[1.7, 2.3]} />
      <meshBasicMaterial colorWrite={false} />
    </mesh>
  );
}
