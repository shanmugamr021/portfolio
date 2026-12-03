import type { SkillGroup as Group } from '../../data';
import { SkillTile } from './SkillTile';

export function SkillGroup({ group }: { group: Group }) {
  return (
    <ul className="skill-tiles" aria-label={group.group}>
      {group.items.map((s, i) => <SkillTile key={s} name={s} index={i} />)}
    </ul>
  );
}
