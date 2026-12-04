import { Blossoms } from './Blossoms';
import { Dew } from './Dew';
import { Fireflies } from './Fireflies';
import { Hive } from './Hive';
import { Ladybirds } from './Ladybirds';
import { Leaves } from './Leaves';
import type { Materials } from './palette';
import { Part } from './Part';
import { Rain } from './Rain';
import type { Growth } from './stages';
import { Wood, type Point } from './Wood';

const limb: Point[] = [[-2.4, -0.35, 0], [-1.1, 0.05, 0.1], [0.3, -0.05, 0], [2.3, 0.55, -0.1]];
const twigs: Point[][] = [
  [[-1.2, 0.03, 0.1], [-1.55, 0.55, 0.2], [-1.65, 0.95, 0.2]],
  [[-0.2, 0, 0], [0, 0.6, -0.2], [-0.15, 1.05, -0.2]],
  [[1.1, 0.15, 0], [1.3, 0.75, 0.15], [1.2, 1.1, 0.2]],
  [[0.7, 0.05, 0], [1.2, -0.3, 0.1], [1.65, -0.35, 0.15]],
];
const ends: Point[] = [...twigs.map((t) => t[2]), limb[3]];

// A close look at one branch. Each skill group has its own visitor.
export function Limb({ m, growth }: { m: Materials; growth: () => Growth }) {
  const is = (item: Growth['visitor']) => () => growth().visitor === item;
  return (
    <group>
      <Wood points={limb} from={0.22} to={0.04} material={m.wood} />
      {twigs.map((points, i) => <Wood key={i} points={points} from={0.07} to={0.018} material={m.wood} />)}
      {ends.map((p, i) => (
        <group key={i} position={p}>
          <Leaves m={m} radius={0.36} count={40} seed={i + 40} />
        </group>
      ))}
      <Part show={is('hive')} position={[0.15, -0.05, 0.2]}><Hive m={m} /></Part>
      <Part show={is('blossom')}><Blossoms m={m} at={[...ends, [-0.6, -0.05, 0]]} each={5} /></Part>
      <Part show={is('rain')} position={[0, 2.05, 0]}><Rain m={m} fall={1.7} /></Part>
      <Part show={is('dew')}>
        <Dew m={m} at={[[-1.9, -0.55, 0.15], [-0.8, -0.3, 0.2], [0.1, -0.45, 0.2], [1.1, -0.2, 0.25], [1.7, -0.85, 0.2], [2.2, 0.15, 0.1]]} />
      </Part>
      <Part show={is('ladybird')}>
        <Ladybirds m={m} at={[[-1.55, -0.02, 0.2], [-0.55, 0.2, 0.2], [0.5, 0.16, 0.2], [1.65, 0.47, 0.1]]} />
      </Part>
      <Part show={is('firefly')} position={[0, 0.3, 0]}><Fireflies m={m} /></Part>
    </group>
  );
}
