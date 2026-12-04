import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useRef } from 'react';
import { Color, Object3D, SphereGeometry, type Group, type InstancedMesh } from 'three';
import type { Materials } from './palette';
import { seeded } from './random';

// One leaf shape shared by all: pointed at the tip, folded along the middle.
const blade = new SphereGeometry(1, 14, 12);
const at = blade.attributes.position;
for (let i = 0; i < at.count; i++) {
  const x = at.getX(i);
  const y = at.getY(i);
  const taper = y > 0 ? 1 - y * y * 0.65 : 1 - y * y * 0.25;
  at.setXYZ(i, x * taper, y, at.getZ(i) * taper * 0.8 + Math.abs(x) * 0.9);
}
blade.computeVertexNormals();

type Props = { m: Materials; radius?: number; count?: number; seed?: number };

// A bunch of separate leaves in two greens that stirs in the breeze.
export function Leaves({ m, radius = 0.45, count = 150, seed = 1 }: Props) {
  const group = useRef<Group>(null);
  const dark = useRef<InstancedMesh>(null);
  const light = useRef<InstancedMesh>(null);
  const half = Math.ceil(count / 2);

  useLayoutEffect(() => {
    const rand = seeded(seed * 7919);
    const leaf = new Object3D();
    const shade = new Color();
    [dark.current, light.current].forEach((mesh) => {
      if (!mesh) return;
      for (let i = 0; i < half; i++) {
        const a = rand() * Math.PI * 2;
        const b = Math.acos(rand() * 2 - 1);
        const r = radius * (0.35 + 0.65 * Math.cbrt(rand()));
        leaf.position.set(r * Math.sin(b) * Math.cos(a), r * Math.cos(b) * 0.8, r * Math.sin(b) * Math.sin(a));
        leaf.rotation.set(rand() * 2 - 1, rand() * 3, rand() * 2 - 1);
        const size = 0.8 + rand() * 0.5;
        leaf.scale.set(0.07 * size, 0.13 * size, 0.022 * size);
        leaf.updateMatrix();
        mesh.setMatrixAt(i, leaf.matrix);
        // Each leaf is a little lighter or darker than its neighbours.
        mesh.setColorAt(i, shade.setScalar(0.72 + rand() * 0.55));
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    });
  }, [radius, half, seed]);

  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.z = Math.sin(clock.elapsedTime * 1.4 + seed) * 0.04;
  });

  return (
    <group ref={group}>
      {[dark, light].map((ref, i) => (
        <instancedMesh key={i} ref={ref} args={[blade, undefined, half]}
          material={i ? m.leafLight : m.leaf} frustumCulled={false}>
        </instancedMesh>
      ))}
    </group>
  );
}
