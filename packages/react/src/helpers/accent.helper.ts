import type { TEoColor } from "@eoussama/eomponents";
import type { CSSProperties } from "react";

import { accentStyle } from "@eoussama/eomponents";



/**
 * @description
 * Merges the inline accent (for arbitrary CSS colors) with a `style` prop.
 *
 * @param color - A palette name or any CSS color.
 * @param style - The `style` prop, which wins over the accent.
 * @returns The merged style, if there is any.
 */
export function withAccent(
  color: TEoColor | undefined,
  style: CSSProperties | undefined,
): CSSProperties | undefined {
  const accent = accentStyle(color);

  return accent ? ({ ...accent, ...style } as CSSProperties) : style;
}
