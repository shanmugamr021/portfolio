export function Brand({ name }: { name: string }) {
  return (
    <a className="brand" href="#top" aria-label={`${name}, back to top`}>
      <span className="brand-mark" aria-hidden="true">{name[0]}</span>
      <span aria-hidden="true">{name.split(' ')[0]}<span className="dot">.</span></span>
    </a>
  );
}
