import { skillGroups } from '../data';
import { Scene, type Anchor } from '../components/cinema/Scene';
import { SkillGroup } from '../components/skills/SkillGroup';
import { SplitText } from '../components/ui/SplitText';

// The sculpture shrinks into a different corner for each group, leaving room for the tiles.
const corners: Anchor[] = [
  [0.82, 2, 0.5, 5.6],
  [0.62, 2.1, 0.45, 6.6],
  [0.84, -2.1, 0.5, 7.6],
  [0.66, 2, 0.45, 8.6],
  [0.82, 2, 0.5, 9.6],
  [0.66, -2.1, 0.45, 10.6],
];

export function Skills() {
  return (
    <>
      {skillGroups.map((g, i) => (
        <Scene
          key={g.group}
          id={i === 0 ? 'skills' : undefined}
          label="Skills"
          tone="light"
          align="wide"
          anchor={corners[i % corners.length]}
          word="Skills"
        >
          <p className="eyebrow">Skills I work with daily · {i + 1} / {skillGroups.length}</p>
          <h2 className="reveal"><SplitText text={g.group} /></h2>
          <SkillGroup group={g} />
        </Scene>
      ))}
    </>
  );
}
