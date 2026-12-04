// A flat drawing of each chapter for phones and reduced motion, where the 3D tree is not loaded.
const leaf = (x: number, y: number, r: number) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#1c8a4a" />;
const trunk = (d: string, width: number) => <path d={d} stroke="#7a4a24" strokeWidth={width} fill="none" strokeLinecap="round" />;
const cloud = (
  <path d="M86 26h22a8 8 0 0 0 0-16 11 11 0 0 0-20-3 9.5 9.5 0 0 0-2 19z" fill="#0a6fd1" />
);

const art = [
  <>
    <ellipse cx="60" cy="76" rx="13" ry="17" transform="rotate(30 60 76)" fill="#7a4a24" />
    <path d="M55 62q-10-14 2-20 8 10-2 20z" fill="#6cc04a" />
  </>,
  <>
    {trunk('M60 90q6-20 0-42', 5)}
    <path d="M60 50q-30 4-30-18 24-4 30 18zM60 50q30 4 30-18-24-4-30 18z" fill="#6cc04a" />
  </>,
  <>
    {trunk('M60 90V46M60 70L38 56M60 62l22-12', 6)}
    {[leaf(60, 40, 14), leaf(36, 52, 11), leaf(84, 46, 11)]}
  </>,
  <>
    {trunk('M60 90V40M60 72L32 56M60 64l28-12M60 52L42 36', 7)}
    {[leaf(60, 32, 15), leaf(30, 52, 13), leaf(90, 50, 13), leaf(40, 32, 11)]}
    {cloud}
  </>,
  <>
    {trunk('M60 90V36M60 72L28 58M60 66l32-12M60 52L34 34M60 48l26-16', 8)}
    {[leaf(60, 28, 18), leaf(27, 54, 16), leaf(92, 52, 16), leaf(34, 31, 14), leaf(84, 33, 14)]}
    {cloud}
    {[[18, 24], [104, 70], [48, 8]].map(([x, y]) => (
      <path key={x} d={`M${x} ${y - 7}l3 7-3 7-3-7z`} fill="#f8b82b" />
    ))}
  </>,
];

export function StageArt({ chapter }: { chapter: number }) {
  return (
    <svg className="stage-art" viewBox="0 0 120 100" aria-hidden="true">
      <path d="M18 94q42-14 84 0z" fill="#8a5a2e" />
      {art[chapter]}
    </svg>
  );
}
