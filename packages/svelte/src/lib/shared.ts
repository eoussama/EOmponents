import { accentCss, type EoColor } from '@eomponents/core';

/** Merges the inline accent (for arbitrary CSS colours) with a `style` attribute. */
export function css(color: EoColor | undefined, style?: string | null): string | undefined {
  return [accentCss(color), style].filter(Boolean).join('; ') || undefined;
}
