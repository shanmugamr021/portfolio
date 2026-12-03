import type { CSSProperties } from 'react';

// Stagger helper: item i starts i * step ms after the first.
export const delay = (i: number, step = 90) => ({ '--d': `${i * step}ms` }) as CSSProperties;
