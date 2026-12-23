import { cls } from "@eoussama/eomponents";



let nextId = 0;

/**
 * @description
 * A document-unique id with the given stem.
 *
 * @param stem - What the id is for.
 * @returns The id.
 */
export function uniqueId(stem: string): string {
  return `${cls(stem)}-${++nextId}`;
}
