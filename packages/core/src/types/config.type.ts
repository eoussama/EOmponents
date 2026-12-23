import type { TNullable } from "@eoussama/core";
import type { TEoTheme } from "./theme.type";


export interface IEoConfig {
  /**
   * @description
   * Prefix the stylesheet was compiled with. Only needed if you changed `$prefix` in Sass.
   */
  prefix?: string;
  /**
   * @description
   * Theme to apply.
   */
  theme?: TEoTheme;
  /**
   * @description
   * Palette overrides: `{ blue: '#2563eb', brand: 'rebeccapurple' }`.
   */
  colors?: Record<string, string>;
  /**
   * @description
   * Token overrides: `{ radius: '8px', 'key-depth': '5px', font: 'Inter, sans-serif' }`.
   */
  tokens?: Record<string, string | number>;
  /**
   * @description
   * Spacing scale overrides: `{ 3: '1.25rem' }`.
   */
  spacing?: Record<string | number, string | number>;
  /**
   * @description
   * Element to configure. Defaults to the root element; pass any element to scope the change to its subtree.
   */
  target?: TNullable<HTMLElement>;
}
