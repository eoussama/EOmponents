import type { TNullable } from "@eoussama/core";



/**
 * @description
 * `light`, `dark`, `auto` (follow the operating system) or a custom theme declared in Sass.
 */
export type TEoTheme = "light" | "dark" | "auto" | (string & {});

export interface IThemeChangeDetail {
  /**
   * @description
   * The value of the theme attribute (`auto` stays `auto`).
   */
  theme: TNullable<TEoTheme>;
  /**
   * @description
   * What is actually painted (`auto` is resolved to `light` or `dark`).
   */
  resolved: string;
}
