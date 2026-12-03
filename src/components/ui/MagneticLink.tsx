import type { ReactNode } from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';

type Props = { href: string; children: ReactNode; variant?: 'solid' | 'ghost' | 'small'; external?: boolean; download?: boolean };

export function MagneticLink({ href, children, variant = 'solid', external, download }: Props) {
  const magnetic = useMagnetic();
  return (
    <a
      className={`btn btn-${variant}`}
      href={href}
      download={download}
      {...magnetic}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
    </a>
  );
}
