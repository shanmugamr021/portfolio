type Props = { id: string; label: string; active: boolean };

export function NavLink({ id, label, active }: Props) {
  return (
    <li>
      <a href={`#${id}`} className={active ? 'active' : undefined} aria-current={active ? 'true' : undefined}>
        {label}
      </a>
    </li>
  );
}
