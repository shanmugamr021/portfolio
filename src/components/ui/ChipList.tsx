export function ChipList({ items, small }: { items: string[]; small?: boolean }) {
  return (
    <ul className={`chips${small ? ' small' : ''}`}>
      {items.map((s) => <li key={s}>{s}</li>)}
    </ul>
  );
}
