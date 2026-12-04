import type { Materials } from './palette';
import { Wood, type Point } from './Wood';

const roots: Point[][] = [
  [[0, 0.1, 0], [-0.45, -0.2, 0.2], [-0.95, -0.35, 0.15], [-1.35, -0.75, 0.2]],
  [[0, 0.1, 0], [0.4, -0.25, 0.25], [1.0, -0.4, 0.1], [1.4, -0.7, 0.15]],
  [[0, 0.1, 0], [-0.12, -0.45, 0.2], [-0.45, -0.8, 0.25], [-0.5, -1.15, 0.2]],
  [[0, 0.1, 0], [0.15, -0.5, 0.2], [0.35, -0.75, 0.1], [0.6, -1.1, 0.15]],
  [[0, 0.1, 0], [0.02, -0.6, 0.3], [-0.05, -1.3, 0.2]],
];

// Foundations: roots spreading under the soil.
export function Roots({ m }: { m: Materials }) {
  return (
    <>
      {roots.map((points, i) => <Wood key={i} points={points} from={0.1} to={0.012} material={m.wood} />)}
    </>
  );
}
