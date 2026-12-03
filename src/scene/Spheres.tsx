import { Float } from '@react-three/drei';

type Ball = { pos: [number, number, number]; r: number; color: string; metal?: number };

// Placed around the portrait's edges so they frame it without covering the face.
const balls: Ball[] = [
  { pos: [-1.7, 1.45, 0.4], r: 0.3, color: '#f8b82b' },
  { pos: [1.65, 1.8, -0.2], r: 0.16, color: '#151515' },
  { pos: [1.8, 0.25, 0.5], r: 0.22, color: '#ffffff' },
  { pos: [-1.75, -1.75, 0.3], r: 0.2, color: '#151515' },
  { pos: [1.4, -2.0, 0.6], r: 0.13, color: '#b97f00', metal: 0.7 },
  { pos: [-1.95, 0.05, -0.4], r: 0.1, color: '#b97f00', metal: 0.7 },
];

export function Spheres({ still }: { still: boolean }) {
  return (
    <>
      {balls.map((b, i) => (
        <Float key={i} speed={still ? 0 : 1 + (i % 3) * 0.4} floatIntensity={still ? 0 : 0.8} rotationIntensity={0}>
          <mesh position={b.pos}>
            <sphereGeometry args={[b.r, 48, 48]} />
            <meshStandardMaterial color={b.color} roughness={0.3} metalness={b.metal ?? 0.05} />
          </mesh>
        </Float>
      ))}
    </>
  );
}
