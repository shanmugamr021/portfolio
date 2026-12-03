// Oversized outline word behind a section that drifts sideways with scroll. Decorative.
export function BigWord({ text }: { text: string }) {
  return (
    <span className="big-word layer" data-speed="0.35" aria-hidden="true">
      {text}
    </span>
  );
}
