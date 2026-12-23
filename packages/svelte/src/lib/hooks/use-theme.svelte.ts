import type { TEoTheme } from "@eoussama/eomponents";
import { getTheme, onThemeChange, resolveTheme, setTheme, toggleTheme } from "@eoussama/eomponents";
import { createSubscriber } from "svelte/reactivity";


export interface IUseTheme {
  /**
   * @description
   * The theme attribute: `light`, `dark`, `auto`, a custom theme, or `null` when unset.
   */
  readonly theme: TEoTheme | null;
  /**
   * @description
   * What is actually painted (`auto` resolved to `light` or `dark`).
   */
  readonly resolved: string;
  /**
   * @description
   * Applies a theme. `null` falls back to the stylesheet's default.
   */
  setTheme: (theme: TEoTheme | null) => void;
  /**
   * @description
   * Switches between light and dark.
   */
  toggle: () => void;
}

/**
 * @description
 * Reads and controls the page theme. `theme` and `resolved` are reactive:
 * reading them in a template or an effect re-runs it when the theme changes.
 *
 * @returns The current theme and the functions that change it.
 */
export function useTheme(): IUseTheme {
  const subscribe = createSubscriber(update => onThemeChange(update));

  return {
    get theme() {
      subscribe();

      return getTheme();
    },
    get resolved() {
      subscribe();

      return resolveTheme();
    },
    setTheme: next => setTheme(next),
    toggle: () => void toggleTheme(),
  };
}
