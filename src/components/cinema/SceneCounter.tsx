import { useEffect, useState } from 'react';
import { onScene, type SceneInfo } from './sceneEvents';

const pad = (n: number) => String(n).padStart(2, '0');

// "03 / 18  Services" in the corner, like a film's chapter marker.
export function SceneCounter() {
  const [info, setInfo] = useState<SceneInfo | null>(null);
  useEffect(() => onScene(setInfo), []);
  if (!info?.cinema || !info.total) return null;
  return (
    <div className="scene-counter" aria-hidden="true">
      <span className="sc-num">{pad(info.index + 1)}</span>
      <span className="sc-total">/ {pad(info.total)}</span>
      <span className="sc-label">{info.label}</span>
    </div>
  );
}
