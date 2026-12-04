import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { CanvasTexture, type Group } from 'three';
import type { Materials } from './palette';
import { seeded } from './random';

const rand = seeded(23);
const flies = Array.from({ length: 22 }, () => ({
  x: (rand() - 0.5) * 3.6, y: (rand() - 0.5) * 2, z: 0.2 + rand() * 0.6, phase: rand() * 6,
}));

// A soft round halo, so each light looks like a glow and not a solid ball.
let halo: CanvasTexture | null = null;
const haloTexture = () => {
  if (halo) return halo;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, 'rgba(255,250,200,1)');
  fade.addColorStop(0.25, 'rgba(255,214,40,0.85)');
  fade.addColorStop(1, 'rgba(255,170,0,0)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 64, 64);
  halo = new CanvasTexture(canvas);
  return halo;
};

// Small glowing lights drifting around, each one blinking on its own beat.
export function Fireflies({ m }: { m: Materials }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    group.current?.children.forEach((c, i) => {
      const f = flies[i];
      c.position.set(f.x + Math.sin(t * 0.8 + f.phase) * 0.2, f.y + Math.cos(t + f.phase) * 0.18, f.z);
      c.scale.setScalar(0.55 + 0.65 * Math.abs(Math.sin(t * 1.8 + f.phase)));
    });
  });
  return (
    <group ref={group}>
      {flies.map((_, i) => (
        <group key={i}>
          <mesh material={m.glow}>
            <sphereGeometry args={[0.028, 10, 10]} />
          </mesh>
          <sprite scale={0.26}>
            <spriteMaterial map={haloTexture()} transparent depthWrite={false} toneMapped={false} />
          </sprite>
        </group>
      ))}
    </group>
  );
}
