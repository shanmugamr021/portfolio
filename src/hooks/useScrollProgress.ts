import { useScrollFrame } from './useScrollFrame';

// Exposes page progress (0 to 1) as --progress and marks the page as scrolled.
export function useScrollProgress() {
  useScrollFrame(() => {
    const root = document.documentElement;
    const max = root.scrollHeight - window.innerHeight;
    root.style.setProperty('--progress', String(max > 0 ? window.scrollY / max : 0));
    root.classList.toggle('scrolled', window.scrollY > 24);
  });
}
