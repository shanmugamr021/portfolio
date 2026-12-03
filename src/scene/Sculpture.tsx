import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { currentAnchor } from './anchors';
import { ease } from './scroll';

// One abstract sculpture that travels to a new spot, size and angle in each section.
export function Sculpture() {
  const root = useRef<Group>(null);
  const spin = useRef<Group>(null);
  useFrame(({ pointer, size, clock }, dt) => {
    const g = root.current;
    if (!g) return;
    const a = currentAnchor();
    const halfW = Math.tan((50 * Math.PI) / 360) * 8 * (size.width / size.height);
    g.position.x = ease(g.position.x, a.x * halfW + pointer.x * 0.3, dt, 3);
    g.position.y = ease(g.position.y, a.y + pointer.y * 0.2, dt, 3);
    const s = ease(g.scale.x, a.scale * 0.72 * Math.min(1, size.width / size.height / 1.7), dt, 3);
    g.scale.setScalar(s);
    g.rotation.y = ease(g.rotation.y, a.turn, dt, 2.5);
    if (spin.current) spin.current.rotation.z = clock.elapsedTime * 0.35;
  });
  return (
    <group ref={root} scale={0}>
      <mesh>
        <icosahedronGeometry args={[1, 1]} />
        <meshPhysicalMaterial color="#151515" roughness={0.15} metalness={0.4} clearcoat={1} flatShading />
      </mesh>
      <group ref={spin}>
        <mesh rotation={[1.2, 0.3, 0]}>
          <torusGeometry args={[1.7, 0.06, 24, 160]} />
          <meshStandardMaterial color="#f8b82b" metalness={0.6} roughness={0.2} />
        </mesh>
        <mesh rotation={[0.3, 1.1, 0.4]}>
          <torusGeometry args={[2.1, 0.03, 16, 160]} />
          <meshStandardMaterial color="#b97f00" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[1.9, 0.6, 0.4]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </mesh>
        <mesh position={[-1.5, -1.1, 0.6]}>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshStandardMaterial color="#f8b82b" roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}
