import { useFrame } from '@react-three/fiber';
import { useRef, type ReactNode } from 'react';
import type { Group } from 'three';
import { ease } from '../scroll';

type Props = { show: () => boolean; children: ReactNode; position?: [number, number, number] };

// A piece of the object that grows in when its chapter arrives and shrinks away after.
export function Part({ show, children, position }: Props) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const s = ease(g.scale.x, show() ? 1 : 0, dt, 5);
    g.scale.setScalar(s);
    g.visible = s > 0.01;
  });
  return (
    <group position={position}>
      <group ref={ref} scale={0}>{children}</group>
    </group>
  );
}
