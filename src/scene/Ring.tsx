import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Mesh } from 'three';
import { heroProgress } from './scroll';

type Props = { radius: number; tilt: [number, number, number]; speed: number; color: string; still: boolean };

// A thin metallic ring that spins faster as the page scrolls.
export function Ring({ radius, tilt, speed, color, still }: Props) {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!still && ref.current) ref.current.rotation.z += dt * speed * (1 + heroProgress() * 6);
  });
  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, 0.028, 16, 160]} />
      <meshStandardMaterial color={color} metalness={0.65} roughness={0.25} />
    </mesh>
  );
}
