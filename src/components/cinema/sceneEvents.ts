// The film-style scroll announces the scene on screen so other parts can react.
export type SceneInfo = { index: number; total: number; label: string; cinema: boolean };

const NAME = 'portfolio:scene';
let last: SceneInfo = { index: 0, total: 0, label: '', cinema: false };

export function emitScene(info: SceneInfo) {
  last = info;
  window.dispatchEvent(new CustomEvent<SceneInfo>(NAME, { detail: info }));
}

export function onScene(fn: (info: SceneInfo) => void) {
  const handler = (e: Event) => fn((e as CustomEvent<SceneInfo>).detail);
  window.addEventListener(NAME, handler);
  fn(last);
  return () => window.removeEventListener(NAME, handler);
}
