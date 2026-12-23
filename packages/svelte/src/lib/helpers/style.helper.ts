import type { TEoColor } from "@eoussama/eomponents";

import { accentCss } from "@eoussama/eomponents";



/**
 * @description
 * Merges the inline accent (for arbitrary CSS colors) with a `style` attribute.
 *
 * @param color - A palette name or any CSS color.
 * @param style - The `style` attribute, which wins over the accent.
 * @returns The merged declarations, if there are any.
 */
export function css(color: TEoColor | undefined, style?: string | null): string | undefined {
  return [accentCss(color), style].filter(Boolean).join("; ") || undefined;
}
