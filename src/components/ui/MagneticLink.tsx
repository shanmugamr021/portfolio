import type { ReactNode } from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';

type Props = { href: string; children: ReactNode; variant?: 'solid' | 'ghost' | 'small'; external?: boolean };

export function MagneticLink({ href, children, variant = 'solid', external }: Props) {
  const magnetic = useMagnetic();
  return (
    <a
      className={`btn btn-${variant}`}
      href={href}
      {...magnetic}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
    </a>
  );
}
