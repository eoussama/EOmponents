import type { IColorOnly, ISizeOnly, TEoColor } from "@eoussama/eomponents";
import type { ArgTypes } from "@storybook/html-vite";

import { isNil } from "@eoussama/core";
import { accentCss } from "@eoussama/eomponents";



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

export const sizes = ["sm", "md", "lg"] as const;

export const colorArg: ArgTypes<IColorOnly> = {
  color: {
    control: "select",
    options: [undefined, ...palette, ...semantic, "#0d9488"],
    description: "Accent: a palette name, a semantic alias or any CSS color.",
    table: { type: { summary: "TEoColor" } },
  },
};

export const sizeArg: ArgTypes<ISizeOnly> = {
  size: {
    control: "inline-radio",
    options: sizes,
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

/**
 * @description
 * The `style` attribute of an element with an accent, which only a custom color needs.
 *
 * @param color - The accent.
 * @param style - Other styles of the element.
 * @returns The attribute with a leading space, or an empty string.
 */
export function accent(color?: TEoColor, style?: string): string {
  return attr("style", [accentCss(color), style].filter(Boolean).join("; "));
}

/**
 * @description
 * Whether the text helper of a color follows the theme. Those of `light` and `dark` do
 * not: they are for a background of your own.
 *
 * @param color - The color.
 * @returns False for those two, and without a color.
 */
export function adapts(color?: string): boolean {
  return !!color && color !== "light" && color !== "dark";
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
