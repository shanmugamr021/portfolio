import type { CSSProperties } from 'react';
import { useTilt } from '../../hooks/useTilt';
import { iconFor } from './skillIcons';

// One skill: brand icon and name on a small white card that tilts in 3D on hover.
export function SkillTile({ name, index }: { name: string; index: number }) {
  const { Icon, color } = iconFor(name);
  const tilt = useTilt(18);
  return (
    <li
      className="skill-tile tilt reveal"
      style={{ '--d': `${index * 40}ms`, '--brand': color } as CSSProperties}
      {...tilt}
    >
      <span className="skill-icon" aria-hidden="true"><Icon /></span>
      <span className="skill-name">{name}</span>
    </li>
  );
}
