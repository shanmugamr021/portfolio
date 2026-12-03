import type { CSSProperties } from 'react';

type Props = { icon: string; text: string; className: string; speed: number; style?: CSSProperties };

// Small floating card beside the hero portrait. Decorative: the same facts are in the page text.
export function InfoChip({ icon, text, className, speed, style }: Props) {
  return (
    <div className={`info-chip layer ${className}`} data-speed={speed} style={style} aria-hidden="true">
      <span className="info-icon">{icon}</span>
      <span>{text}</span>
    </div>
  );
}
