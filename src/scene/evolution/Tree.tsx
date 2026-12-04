import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { ease } from '../scroll';
import { Breeze } from './Breeze';
import { Leaves } from './Leaves';
import type { Materials } from './palette';
import { Part } from './Part';
import { branches, crown, trunk } from './shape';
import type { Growth } from './stages';
import { Wood, type Point } from './Wood';

type Props = { m: Materials; growth: () => Growth };

const flare: Point[][] = [-1, 1].flatMap((side) => [
  [[0, 0.35, 0], [side * 0.22, 0.08, 0.12], [side * 0.55, 0.02, 0.2]] as Point[],
  [[0, 0.3, 0], [side * 0.15, 0.06, -0.2], [side * 0.38, 0.02, -0.45]] as Point[],
]);

// Trunk, root flare, branches, twigs and leaves. It grows taller as the career goes on.
export function Tree({ m, growth }: Props) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const s = ease(g.scale.x, growth().size, dt, 3);
    g.scale.setScalar(s);
    g.visible = s > 0.01;
  });
  return (
    <group ref={ref} scale={0}>
      <Wood points={trunk} from={0.24} to={0.07} material={m.wood} />
      {flare.map((points, i) => <Wood key={i} points={points} from={0.1} to={0.015} material={m.wood} />)}
      <Breeze active={() => !!growth().rooted}>
        <group position={crown}>
          <Leaves m={m} radius={0.58} count={260} seed={9} />
        </group>
        {branches.map(({ start, bend, tip }, i) => {
          // Points are measured from the branch's start, so it grows out of the trunk.
          const rel = (p: Point): Point => [p[0] - start[0], p[1] - start[1], p[2] - start[2]];
          const mid = rel(bend);
          const end = rel(tip);
          const twig: Point = [mid[0] * 1.15, mid[1] + 0.5, mid[2] + 0.2];
          // A second, lower twig fills out the outer half of the branch.
          const sprig: Point = [end[0] * 0.92, end[1] - 0.12, end[2] - 0.32];
          return (
            <Part key={i} show={() => growth().branches > i} position={start}>
              <Wood points={[[0, 0, 0], mid, end]} from={0.09} to={0.025} material={m.wood} />
              <Wood points={[mid, twig]} from={0.035} to={0.012} material={m.wood} />
              <group position={twig}>
                <Leaves m={m} radius={0.26} count={60} seed={i + 20} />
              </group>
              <Wood points={[mid, sprig]} from={0.028} to={0.01} material={m.wood} />
              <group position={sprig}>
                <Leaves m={m} radius={0.2} count={44} seed={i + 40} />
              </group>
              <group position={end}>
                <Leaves m={m} seed={i + 1} />
              </group>
            </Part>
          );
        })}
      </Breeze>
    </group>
  );
}
