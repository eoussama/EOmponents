import type { IColorOnly, ISizeOnly } from "@eoussama/eomponents";
import type { ArgTypes } from "@storybook/html-vite";

import { isNil } from "@eoussama/core";



export const palette = [
  "light",
  "dark",
  "gray",
  "blue",
  "aqua",
  "green",
  "yellow",
  "orange",
  "red",
  "pink",
  "violet",
  "brown",
] as const;

export const semantic = ["primary", "info", "success", "warning", "danger"] as const;

export const colorArg: ArgTypes<IColorOnly> = {
  color: {
    control: "select",
    options: [undefined, ...palette, ...semantic],
    description: "Accent: a palette name or semantic alias. Any CSS color works through `--eo-accent`.",
    table: { type: { summary: "TEoColor" } },
  },
};

export const sizeArg: ArgTypes<ISizeOnly> = {
  size: {
    control: "inline-radio",
    options: ["sm", "md", "lg"],
    table: { type: { summary: "'sm' | 'md' | 'lg'" }, defaultValue: { summary: "md" } },
  },
};

/**
 * @description
 * Identity tag: lets editors highlight the markup and keeps stories readable.
 *
 * @param strings - The markup around the values.
 * @param values - The values, where `false` and nullish ones render nothing.
 * @returns The markup.
 */
export function html(strings: TemplateStringsArray, ...values: unknown[]): string {
  return String.raw({ raw: strings }, ...values.map(value => (value === false || isNil(value) ? "" : value)))
    .replace(/^\n+|\s+$/g, "");
}

/**
 * @description
 * An attribute, when it has a value: `attr("disabled", true)` → ` disabled`; `attr("value", 3)` → ` value="3"`.
 *
 * @param name - The attribute.
 * @param value - Its value. `false`, nullish values and empty strings leave it out.
 * @returns The attribute with a leading space, or an empty string.
 */
export function attr(name: string, value: unknown): string {
  if (value === true) {
    return ` ${name}`;
  }

  return value === false || isNil(value) || value === "" ? "" : ` ${name}="${String(value)}"`;
}

let counter = 0;

/**
 * @description
 * An id no other story uses.
 *
 * @param stem - What the id is for.
 * @returns The id.
 */
export function uid(stem: string): string {
  return `${stem}-${++counter}`;
}
