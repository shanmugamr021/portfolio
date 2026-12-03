// Reads each scene's data-anchor and blends the two scenes either side of the screen centre.
export type Anchor = { x: number; y: number; scale: number; turn: number };

const parse = (el: HTMLElement): Anchor => {
  const [x, y, scale, turn] = (el.dataset.anchor ?? '0,0,0,0').split(',').map(Number);
  return { x, y, scale, turn };
};

export function currentAnchor(): Anchor {
  const scenes = Array.from(document.querySelectorAll<HTMLElement>('.scene'));
  if (scenes.length < 2) return { x: 0, y: 0, scale: 0, turn: 0 };
  const mid = window.scrollY + window.innerHeight / 2;
  const centres = scenes.map((el) => el.offsetTop + el.offsetHeight / 2);
  let i = 0;
  while (i < centres.length - 2 && mid > centres[i + 1]) i++;
  const span = centres[i + 1] - centres[i] || 1;
  const t = Math.min(1, Math.max(0, (mid - centres[i]) / span));
  // Hold still while the text is readable; travel only around the change of shot.
  const u = Math.min(1, Math.max(0, (t - 0.3) / 0.4));
  const s = u * u * (3 - 2 * u); // smoothstep
  const a = parse(scenes[i]);
  const b = parse(scenes[i + 1]);
  const mix = (u: number, v: number) => u + (v - u) * s;
  // Shrink while crossing the screen so it never sits large behind text mid-move.
  const dip = Math.abs(b.x - a.x) > 0.6 ? 1 - 0.6 * Math.sin(Math.PI * s) : 1;
  return { x: mix(a.x, b.x), y: mix(a.y, b.y), scale: mix(a.scale, b.scale) * dip, turn: mix(a.turn, b.turn) };
}
