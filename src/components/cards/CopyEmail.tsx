import { useState } from 'react';

// For visitors without a mail app: copy the address instead.
export function CopyEmail({ mailto }: { mailto: string }) {
  const address = mailto.replace('mailto:', '');
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(address).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      },
      () => setCopied(false),
    );
  };
  return (
    <p className="copy-email">
      <span>{address}</span>
      <button type="button" onClick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy'}</button>
    </p>
  );
}
