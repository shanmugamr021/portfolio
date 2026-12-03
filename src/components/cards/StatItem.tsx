import { useCountUp } from '../../hooks/useCountUp';
import { delay } from '../ui/delay';

type Props = { value: number; suffix: string; label: string; index: number };

export function StatItem({ value, suffix, label, index }: Props) {
  const [ref, shown] = useCountUp<HTMLElement>(value);
  return (
    <li className="stat reveal zoom" style={delay(index)}>
      <strong ref={ref} aria-label={`${value}${suffix}`}>
        <span aria-hidden="true">{shown}{suffix}</span>
      </strong>
      <span>{label}</span>
    </li>
  );
}
