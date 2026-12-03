import type { ReactNode } from 'react';
import { BigWord } from '../ui/BigWord';

export type Tone = 'light' | 'cream' | 'dark' | 'yellow';
export type Align = 'left' | 'right' | 'wide' | 'center';
// Where the 3D sculpture goes during this scene: [x as a fraction of half-width, y, scale, turn].
export type Anchor = [number, number, number, number];

type Props = {
  id?: string;
  label: string;
  tone: Tone;
  align?: Align;
  anchor: Anchor;
  word?: string;
  className?: string;
  footer?: ReactNode; // sits in the free strip under the shot, outside the scaled content
  children: ReactNode;
};

// One "shot" of the film. On wide screens its content is pinned in place and
// fades through as you scroll; elsewhere it is an ordinary section.
export function Scene({ id, label, tone, align = 'left', anchor, word, className = '', footer, children }: Props) {
  return (
    <section
      id={id}
      className={`scene align-${align} ${className}`}
      data-tone={tone}
      data-label={label}
      data-anchor={anchor.join(',')}
      aria-label={label}
    >
      <div className="scene-content">
        {word && <BigWord text={word} />}
        <div className="scene-inner">{children}</div>
        {footer}
      </div>
    </section>
  );
}
