import { profile } from '../data';
import { StatItem } from '../components/cards/StatItem';
import { Scene } from '../components/cinema/Scene';
import { SplitText } from '../components/ui/SplitText';

export function About() {
  return (
    <Scene id="about" label="About" tone="yellow" align="left" anchor={[0.55, -0.2, 1, 4.6]} stage="roots" word="About"
      note="Deep roots: twelve years in the making.">
      <p className="eyebrow">About me</p>
      <h2 className="reveal"><SplitText text="Twelve years of shipping real software" highlight="real" /></h2>
      <div className="about-copy">
        {profile.about.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <ul className="stats stats-row">
        {profile.stats.map((s, i) => <StatItem key={s.label} {...s} index={i} />)}
      </ul>
    </Scene>
  );
}
