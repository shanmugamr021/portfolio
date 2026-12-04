import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import { Color, MeshStandardMaterial } from 'three';
import type { Tone } from '../../components/cinema/Scene';

// These blend with the background of each shot.
const blended = ['main', 'leaf', 'leafLight', 'wood'] as const;
// These keep their own colour everywhere.
const fixed = {
  soil: '#8a5a2e', stone: '#a8a29a', bloom: '#ef5d8a', gold: '#f8b82b',
  red: '#e23d28', water: '#37b6ff', dark: '#1b1b1b', glow: '#ff9d00',
};

export type Materials = Record<(typeof blended)[number] | keyof typeof fixed, MeshStandardMaterial>;

type Palette = [cloud: string, leaf: string, leafLight: string, wood: string];

// Chosen per background so the tree always stands out from it.
const palettes: Record<Tone, Palette> = {
  light: ['#0a6fd1', '#1c8a4a', '#6cc04a', '#7a4a24'],
  cream: ['#0a6fd1', '#1c8a4a', '#6cc04a', '#7a4a24'],
  dark: ['#4fc3ff', '#2fb86a', '#93e063', '#c98a4b'],
  yellow: ['#0a5fc0', '#11663a', '#2f9e48', '#5a3418'],
};

export function usePalette(tone: () => Tone): Materials {
  const materials = useMemo(() => {
    const make = (color: string) => new MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05 });
    const all = Object.fromEntries([
      ...blended.map((n, i) => [n, make(palettes.light[i])]),
      ...Object.entries(fixed).map(([n, color]) => [n, make(color)]),
    ]) as Materials;
    all.water.roughness = all.red.roughness = all.gold.roughness = 0.2;
    // A matte mound stays brown from any viewing angle.
    all.soil.roughness = 1;
    all.glow.emissive.set(fixed.glow);
    all.glow.emissiveIntensity = 0.8;
    return all;
  }, []);
  const target = useMemo(() => new Color(), []);
  useEffect(() => () => Object.values(materials).forEach((m) => m.dispose()), [materials]);
  useFrame((_, dt) => {
    const colors = palettes[tone()] ?? palettes.light;
    const k = Math.min(1, dt * 4);
    blended.forEach((n, i) => materials[n].color.lerp(target.set(colors[i]), k));
  });
  return materials;
}
