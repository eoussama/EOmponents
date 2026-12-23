import type { IEoConfig } from "@eoussama/eomponents";


export interface IEOmponentsOptions extends Omit<IEoConfig, "target"> {
  /**
   * @description
   * Restore the theme from `localStorage` and save it when it changes.
   * `true` uses the key `eo-theme`; pass a string to choose the key.
   */
  rememberTheme?: boolean | string;
}
