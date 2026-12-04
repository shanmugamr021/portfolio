// What each shot shows. The career grows from seed to tree; every other shot has its own detail.
export type Visitor = 'hive' | 'blossom' | 'rain' | 'dew' | 'ladybird' | 'firefly';

export type Growth = {
  size: number; // 0 means there is no standing trunk
  branches: number;
  seed?: boolean;
  sprout?: boolean;
  cloud?: boolean;
  sparks?: boolean;
  roots?: boolean;
  blossom?: boolean;
  rain?: boolean;
  nest?: boolean;
  fruit?: boolean;
  medals?: boolean;
  fireflies?: boolean;
  butterflies?: boolean;
  rooted?: boolean; // the base holds still and only the branches follow the mouse
  visitor?: Visitor; // set when the shot is a close look at one branch
};

const full = (extra: Partial<Growth>): Growth => ({ size: 1, branches: 6, ...extra });
const limb = (visitor: Visitor): Growth => ({ size: 0, branches: 0, visitor });

// Shown large on the first and last shots, and small beside the certificates.
const celebration = full({ medals: true, fireflies: true });

const stages = {
  // Career, oldest first.
  seed: { size: 0, branches: 0, seed: true },
  sprout: { size: 0, branches: 0, sprout: true },
  sapling: { size: 0.68, branches: 2 },
  cloud: { size: 0.85, branches: 4, cloud: true },
  today: full({ cloud: true, sparks: true }),
  // The other shots.
  hero: { ...celebration, butterflies: true, rooted: true },
  web: full({ roots: true, blossom: true }),
  devops: full({ rain: true }),
  lead: full({ nest: true }),
  roots: full({ roots: true }),
  fruit: full({ fruit: true }),
  awards: celebration,
  next: celebration,
  // One visitor for each skill group.
  hive: limb('hive'),
  blossom: limb('blossom'),
  rain: limb('rain'),
  dew: limb('dew'),
  ladybird: limb('ladybird'),
  firefly: limb('firefly'),
} satisfies Record<string, Growth>;

export type Stage = keyof typeof stages;

export const growth: Record<Stage, Growth> = stages;
