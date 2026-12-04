import { skillGroups } from '../data';
import { Scene, type Anchor } from '../components/cinema/Scene';
import { SkillGroup } from '../components/skills/SkillGroup';
import type { Stage } from '../scene/evolution/stages';
import { SplitText } from '../components/ui/SplitText';

// One branch stays beside the tiles; each skill group brings its own visitor to it.
const visitors: Stage[] = ['hive', 'blossom', 'rain', 'dew', 'ladybird', 'firefly'];
const anchor: Anchor = [0.64, -0.1, 0.95, 5.6];

const notes: Record<string, string> = {
  Backend: 'A hive of work behind the scenes.',
  Frontend: 'The blossoms people see.',
  'Azure and DevOps': 'The cloud that keeps it all running.',
  Data: 'Every drop collected and kept.',
  'Testing and tools': 'Ladybirds that catch the bugs.',
  'AI tools and practices': 'Fireflies: new light to work by.',
};

export function Skills() {
  return (
    <>
      {skillGroups.map((g, i) => (
        <Scene
          key={g.group}
          id={i === 0 ? 'skills' : undefined}
          label="Skills"
          tone="light"
          align="left"
          className="skills-scene"
          anchor={anchor}
          word="Skills"
          stage={visitors[i % visitors.length]}
          note={notes[g.group]}
        >
          <p className="eyebrow">Skills I work with daily · {i + 1} / {skillGroups.length}</p>
          <h2 className="reveal"><SplitText text={g.group} /></h2>
          <SkillGroup group={g} />
        </Scene>
      ))}
    </>
  );
}
