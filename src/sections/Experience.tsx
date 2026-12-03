import { experience } from '../data';
import { Scene } from '../components/cinema/Scene';
import { SplitText } from '../components/ui/SplitText';

// One shot per role. The start year fills the background; the sculpture swaps sides.
export function Experience() {
  return (
    <>
      {experience.map((r, i) => {
        const right = i % 2 === 1;
        const year = r.period.match(/\d{4}/)?.[0] ?? '';
        return (
          <Scene
            key={r.org}
            id={i === 0 ? 'experience' : undefined}
            label="Experience"
            tone="cream"
            align={right ? 'right' : 'left'}
            anchor={[right ? -0.55 : 0.55, i % 2 ? 0.3 : -0.3, 0.95, 12 + i * 1.3]}
            word={year}
          >
            <p className="eyebrow">Career · {r.period}</p>
            <h2 className="reveal role-title"><SplitText text={r.title} /></h2>
            <p className="role-org">at {r.org}</p>
            <ul className="role-points">
              {r.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </Scene>
        );
      })}
    </>
  );
}
