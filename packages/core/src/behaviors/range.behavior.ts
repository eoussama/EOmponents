import { prop } from "../helpers";



/**
 * @description
 * How far along its track a range input is, from 0 to 100.
 *
 * @param input - The range input.
 * @returns The percentage.
 */
export function rangePercent(input: HTMLInputElement): number {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const value = Number(input.value);

  if (!(max > min)) {
    return 0;
  }

  return Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
}

/**
 * @description
 * Updates the filled part of a `.eo-range` track to match the input's value.
 *
 * @param input - The range input.
 */
export function syncRange(input: HTMLInputElement): void {
  input.style.setProperty(prop("range-fill"), `${rangePercent(input)}%`);
}
