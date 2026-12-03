import { services } from '../data';
import { Scene, type Anchor } from '../components/cinema/Scene';
import { SplitText } from '../components/ui/SplitText';

const shots: { align: 'left' | 'right'; anchor: Anchor }[] = [
  { align: 'left', anchor: [0.5, 0.1, 1.25, 0.6] },
  { align: 'right', anchor: [-0.5, -0.1, 1.05, 2] },
  { align: 'left', anchor: [0.52, 0.2, 1.35, 3.4] },
];

// One shot per service, on black.
export function Services() {
  return (
    <>
      {services.map((s, i) => (
        <Scene
          key={s.title}
          id={i === 0 ? 'services' : undefined}
          label="Services"
          tone="dark"
          align={shots[i].align}
          anchor={shots[i].anchor}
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
