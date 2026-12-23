import type { TEoTheme } from "@eoussama/eomponents";
import { getTheme, onThemeChange, resolveTheme, setTheme, toggleTheme } from "@eoussama/eomponents";
import { useSyncExternalStore } from "react";



export interface IUseTheme {
  /**
   * @description
   * The theme attribute: `light`, `dark`, `auto`, a custom theme, or `null` when unset.
   */
  theme: TEoTheme | null;
  /**
   * @description
   * What is actually painted (`auto` resolved to `light` or `dark`).
   */
  resolved: string;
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

const subscribe = (notify: () => void): (() => void) => onThemeChange(notify);

const apply = (theme: TEoTheme | null): void => setTheme(theme);

const toggle = (): void => void toggleTheme();

/**
 * @description
 * Reads and controls the page theme, re-rendering when it changes.
 *
 * @returns The current theme and the functions that change it.
 */
export function useTheme(): IUseTheme {
  const theme = useSyncExternalStore(subscribe, () => getTheme(), () => null);
  const resolved = useSyncExternalStore(subscribe, () => resolveTheme(), () => "light");

  return { theme, resolved, setTheme: apply, toggle };
}
