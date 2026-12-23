import { accentCss, type EoColor } from '@eomponents/core';

/** Inline accent for arbitrary CSS colours; `null` for palette names (those use a class). */
export function accent(color: EoColor | undefined): string | null {
  return accentCss(color) ?? null;
}

let nextId = 0;

/** A document-unique id with the given stem. */
export function uniqueId(stem: string): string {
  return `eo-${stem}-${++nextId}`;
}
