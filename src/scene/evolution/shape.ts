import type { Point } from './Wood';

export const trunk: Point[] = [[0, 0, 0], [0.1, 0.9, 0], [-0.07, 1.8, 0], [0.04, 2.75, 0]];

// Where each branch leaves the trunk, bends and ends.
export const branches: { start: Point; bend: Point; tip: Point }[] = [
  { start: [0.08, 0.95, 0], bend: [-0.65, 1.2, 0.15], tip: [-1.4, 1.6, 0.2] },
  { start: [0.05, 1.2, 0], bend: [0.7, 1.4, -0.1], tip: [1.42, 1.85, -0.15] },
  { start: [-0.04, 1.6, 0], bend: [-0.55, 1.95, -0.2], tip: [-1.08, 2.42, -0.25] },
  { start: [-0.07, 1.85, 0], bend: [0.5, 2.15, 0.25], tip: [1.02, 2.58, 0.35] },
  { start: [-0.04, 2.15, 0], bend: [-0.28, 2.55, 0.2], tip: [-0.52, 3.02, 0.25] },
  { start: [-0.01, 2.35, 0], bend: [0.28, 2.65, -0.15], tip: [0.55, 3.1, -0.2] },
];

export const crown: Point = [0.04, 2.95, 0];

// The middle of every bunch of leaves: where flowers, fruit and medals sit.
export const clusters: Point[] = [...branches.map((b) => b.tip), crown];
