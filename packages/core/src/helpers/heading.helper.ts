import type { TEoHeadingLevel } from "../types";



/**
 * @description
 * The tag of a heading: `headingTag(2)` → `h2`.
 *
 * Levels from untyped data are brought back into range. Server renderers may write
 * a tag as it is, so nothing else gets through.
 *
 * @param level - The level of the heading.
 * @returns The name of the tag.
 */
export function headingTag(level: TEoHeadingLevel): `h${TEoHeadingLevel}` {
  const inRange = Math.min(Math.max(Math.trunc(Number(level)) || 1, 1), 6) as TEoHeadingLevel;

  return `h${inRange}`;
}
