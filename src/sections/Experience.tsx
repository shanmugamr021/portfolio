import { experience } from '../data';
import { Scene } from '../components/cinema/Scene';
import { chapterId, chapters } from '../components/journey/chapters';
import { JourneyBar } from '../components/journey/JourneyBar';
import { StageArt } from '../components/journey/StageArt';
import { SplitText } from '../components/ui/SplitText';

// One shot per role, oldest first so the story grows as you scroll.
export function Experience() {
  return (
    <>
      {chapters.map((chapter, i) => {
        const r = experience.find((role) => role.org === chapter.org);
        if (!r) return null;
        const right = i % 2 === 1;
        return (
          <Scene
            key={r.org}
            id={chapterId(i)}
            label="Experience"
            tone="cream"
            align={right ? 'right' : 'left'}
            anchor={[right ? -0.55 : 0.55, i % 2 ? 0.2 : -0.2, 0.95, 12 + i * 1.3]}
            stage={chapter.stage}
            note={chapter.note}
            word={chapter.year}
          >
            <p className="eyebrow">Career · {r.period}</p>
            <h2 className="reveal role-title"><SplitText text={r.title} /></h2>
            <p className="role-org">at {r.org}</p>
            <StageArt chapter={i} />
            <ul className="role-points">
              {r.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
            <JourneyBar current={i} />
          </Scene>
        );
      })}
    </>
  );
}
