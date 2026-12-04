import { useFrame } from '@react-three/fiber';
import { useRef, type ReactNode } from 'react';
import type { Group } from 'three';
import { mouse } from '../mouse';
import { ease } from '../scroll';

// Where on the trunk the branches swing from.
const pivot = 1.6;

// Swings whatever grows on the branches with the mouse, while the trunk and mound stay put.
export function Breeze({ active, children }: { active: () => boolean; children: ReactNode }) {
  const group = useRef<Group>(null);
  useFrame((_, dt) => {
    const r = group.current?.rotation;
    if (!r) return;
    const on = active() ? 1 : 0;
    r.y = ease(r.y, mouse.x * 0.75 * on, dt, 3);
    r.z = ease(r.z, -mouse.x * 0.09 * on, dt, 3);
    r.x = ease(r.x, -mouse.y * 0.1 * on, dt, 3);
  });
  return (
    <group position={[0, pivot, 0]}>
      <group ref={group}>
        <group position={[0, -pivot, 0]}>{children}</group>
      </group>
    </group>
  );
}
