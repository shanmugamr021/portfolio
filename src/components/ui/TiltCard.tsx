import type { CSSProperties, ReactNode } from 'react';
import { useTilt } from '../../hooks/useTilt';

type Props = { children: ReactNode; className?: string; style?: CSSProperties };

export function TiltCard({ children, className = '', style }: Props) {
  const tilt = useTilt();
  return (
    <article className={`card tilt reveal ${className}`} style={style} {...tilt}>
      <span className="glare" aria-hidden="true" />
      {children}
    </article>
  );
}
