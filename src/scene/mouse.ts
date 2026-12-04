// Mouse position from -1 to 1, with y upwards. The 3D canvas sits behind the page
// and receives no pointer events of its own, so it listens on the window.
export const mouse = { x: 0, y: 0 };

window.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = 1 - (e.clientY / window.innerHeight) * 2;
}, { passive: true });
