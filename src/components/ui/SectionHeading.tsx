import { SplitText } from './SplitText';

type Props = { id: string; eyebrow: string; title: string; highlight?: string };

export function SectionHeading({ id, eyebrow, title, highlight }: Props) {
  return (
    <header className="section-head">
      <p className="eyebrow reveal">{eyebrow}</p>
      <h2 id={id} className="reveal">
        <SplitText text={title} highlight={highlight} />
      </h2>
    </header>
  );
}
