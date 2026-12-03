const clamp = (v: number) => Math.min(1, Math.max(0, v));

// 0 at the top, 1 once the hero has scrolled off screen.
export const heroProgress = () => clamp(window.scrollY / window.innerHeight);

// 0 at the top of the page, 1 at the bottom.
export const pageProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? clamp(window.scrollY / max) : 0;
};

// Eases a value towards a target; k is frame-rate independent.
export const ease = (from: number, to: number, dt: number, speed = 4) =>
  from + (to - from) * Math.min(1, dt * speed);
