import type { Education } from '../../data';
import { delay } from '../ui/delay';

export function EducationItem({ item, index }: { item: Education; index: number }) {
  return (
    <li className="edu-item reveal" style={delay(index)}>
      <span className="edu-icon" aria-hidden="true">🎓</span>
      <div>
        <strong>{item.degree}</strong>
        <span>{item.school}</span>
        <span className="edu-meta">
          <b>{item.grade}</b>
          {item.credits && <b>{item.credits} credits</b>}
        </span>
      </div>
      <span className="period">{item.period}</span>
    </li>
  );
}
