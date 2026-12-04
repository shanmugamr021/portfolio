import { services } from '../data';
import { Scene, type Anchor, type Tone } from '../components/cinema/Scene';
import type { Stage } from '../scene/evolution/stages';
import { SplitText } from '../components/ui/SplitText';

const shots: { tone: Tone; align: 'left' | 'right'; anchor: Anchor; stage: Stage; note: string }[] = [
  { tone: 'cream', align: 'left', anchor: [0.5, 0.1, 1.15, 0.6], stage: 'web', note: 'Roots in the database, blossoms in the browser.' },
  { tone: 'light', align: 'right', anchor: [-0.5, -0.1, 1, 2], stage: 'devops', note: 'Fed by the cloud, release after release.' },
  { tone: 'dark', align: 'left', anchor: [0.52, 0.1, 1.15, 3.4], stage: 'lead', note: 'A strong tree makes room for a team.' },
];

// One shot per service: the first two on light backgrounds, the third on black.
export function Services() {
  return (
    <>
      {services.map((s, i) => (
        <Scene
          key={s.title}
          id={i === 0 ? 'services' : undefined}
          label="Services"
          tone={shots[i].tone}
          align={shots[i].align}
          anchor={shots[i].anchor}
          stage={shots[i].stage}
          note={shots[i].note}
          word={`0${i + 1}`}
        >
          <p className="eyebrow">What I do · 0{i + 1} / 0{services.length}</p>
          <h2 className="reveal"><SplitText text={s.title} /></h2>
          <p className="lead">{s.text}</p>
        </Scene>
      ))}
    </>
  );
}
