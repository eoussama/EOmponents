import { accentStyle, type EoColor } from '@eomponents/core';
import type { CSSProperties } from 'react';

/** Merges the inline accent (for arbitrary CSS colours) with a `style` prop. */
export function withAccent(
  color: EoColor | undefined,
  style: CSSProperties | undefined,
): CSSProperties | undefined {
  const accent = accentStyle(color);
  return accent ? ({ ...accent, ...style } as CSSProperties) : style;
}
