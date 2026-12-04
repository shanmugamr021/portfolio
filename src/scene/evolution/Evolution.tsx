import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { currentAnchor, type Anchor } from '../anchors';
import { mouse } from '../mouse';
import { ease } from '../scroll';
import { Limb } from './Limb';
import { usePalette } from './palette';
import { Part } from './Part';
import { Plant } from './Plant';
import { growth } from './stages';

// One object that travels between shots: the plant, or a close look at one of its branches.
export function Evolution() {
  const root = useRef<Group>(null);
  const sway = useRef<Group>(null);
  const turn = useRef(0);
  const lean = useRef(0);
  const anchor = useRef<Anchor>({ x: 0, y: 0, scale: 0, turn: 0, tone: 'light', stage: 'hero' });
  const m = usePalette(() => anchor.current.tone);
  const now = () => growth[anchor.current.stage] ?? growth.hero;

  useFrame(({ size, clock }, dt) => {
    const g = root.current;
    if (!g) return;
    const a = (anchor.current = currentAnchor());
    // On a rooted shot the whole object holds still; its branches move by themselves.
    const free = now().rooted ? 0 : 1;
    const halfW = Math.tan((50 * Math.PI) / 360) * 8 * (size.width / size.height);
    g.position.x = ease(g.position.x, a.x * halfW + mouse.x * 0.2 * free, dt, 3);
    g.position.y = ease(g.position.y, a.y + mouse.y * 0.12 * free, dt, 3);
    g.scale.setScalar(ease(g.scale.x, a.scale * 0.72 * Math.min(1, size.width / size.height / 1.7), dt, 3));
    // A gentle sway that turns with the mouse, so the shape stays recognisable from the front.
    if (sway.current) {
      turn.current = ease(turn.current, mouse.x * 0.8 * free, dt, 4);
      sway.current.rotation.y = Math.sin(clock.elapsedTime * 0.5) * 0.2 * free + turn.current;
      lean.current = ease(lean.current, -mouse.y * 0.18 * free, dt, 4);
      sway.current.rotation.x = Math.sin(clock.elapsedTime * 0.35) * 0.04 * free + lean.current;
    }
  });

  return (
    <group ref={root} scale={0}>
      <group ref={sway}>
        <Part show={() => !now().visitor}><Plant m={m} growth={now} /></Part>
        <Part show={() => !!now().visitor}><Limb m={m} growth={now} /></Part>
      </group>
    </group>
  );
}
