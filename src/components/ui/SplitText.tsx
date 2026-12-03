import { Fragment, type CSSProperties } from 'react';

// Splits text into words that rise in one by one when the parent gets .in.
// Screen readers get the plain text through the visually hidden copy.
export function SplitText({ text, highlight }: { text: string; highlight?: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="split" aria-hidden="true">
        {text.split(' ').map((w, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span className="w">
              <span className={highlight && w.replace(/[^\w]/g, '') === highlight ? 'hl' : undefined} style={{ '--i': i } as CSSProperties}>
                {w}
              </span>
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
