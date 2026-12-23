import type { TNullable, TUnsafe } from "@eoussama/core";



/**
 * @description
 * Resolves the element a call applies to.
 *
 * @param target - The element asked for, if any.
 * @returns The target, else the root element, else `null` where there is no document.
 */
export function resolveRoot<T extends Element>(target: TUnsafe<T>): TNullable<HTMLElement | T> {
  return target ?? (typeof document === "undefined" ? null : document.documentElement);
}
