export type TRgb = readonly [red: number, green: number, blue: number];

/**
 * @description
 * Colors of the default palette, plus the default semantic aliases.
 */
export type TEoPaletteColor
  = | "light"
    | "dark"
    | "gray"
    | "blue"
    | "aqua"
    | "green"
    | "yellow"
    | "orange"
    | "red"
    | "pink"
    | "violet"
    | "brown"
    | "primary"
    | "info"
    | "success"
    | "warning"
    | "danger";

/**
 * @description
 * A palette name (applied as a class) or any CSS color (applied inline as
 * `--eo-accent`). Colors you added in CSS or Sass are accepted too.
 */
export type TEoColor = TEoPaletteColor | (string & {});
