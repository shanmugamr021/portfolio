import type { Tone } from '../components/cinema/Scene';
import type { Stage } from './evolution/stages';

// Reads each scene's data-anchor and blends the two scenes either side of the screen centre.
// Tone and stage come from whichever of the two is nearer.
export type Anchor = { x: number; y: number; scale: number; turn: number; tone: Tone; stage: Stage };

// On the first shot the tree is placed from the text, so that its branches stop just short
// of the words on any screen shape, with part of it off the left edge. Null elsewhere.
const besideText = (el: HTMLElement) => {
  const text = el.querySelector('.hero-text');
  if (!text || !document.documentElement.classList.contains('cinema')) return null;
  const { innerWidth: w, innerHeight: h } = window;
  const halfTree = 0.4 * h * Math.min(1, w / h / 1.7);
  const centre = Math.min(130, text.getBoundingClientRect().left - 30 - halfTree);
  return (centre - w / 2) / (w / 2);
};

const parse = (el: HTMLElement): Anchor => {
  const [x, y, scale, turn] = (el.dataset.anchor ?? '0,0,0,0').split(',').map(Number);
  // Stacked layouts have no free column beside the first text, so no tree there.
  const hidden = !!el.querySelector('.hero-text') && !document.documentElement.classList.contains('cinema');
  return { x: besideText(el) ?? x, y, scale: hidden ? 0 : scale, turn, tone: el.dataset.tone as Tone, stage: el.dataset.stage as Stage };
};

export function currentAnchor(): Anchor {
  const scenes = Array.from(document.querySelectorAll<HTMLElement>('.scene'));
  if (scenes.length < 2) return { x: 0, y: 0, scale: 0, turn: 0, tone: 'light', stage: 'hero' };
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
  return { x: mix(a.x, b.x), y: mix(a.y, b.y), scale: mix(a.scale, b.scale) * dip, turn: mix(a.turn, b.turn), tone: s < 0.5 ? a.tone : b.tone, stage: s < 0.5 ? a.stage : b.stage };
}
