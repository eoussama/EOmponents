import type { TEoTheme } from "@eoussama/eomponents";
import type { Ref } from "vue";
import { getTheme, onThemeChange, resolveTheme, setTheme, toggleTheme } from "@eoussama/eomponents";
import { getCurrentScope, onScopeDispose, readonly, shallowRef } from "vue";


export interface IUseTheme {
  /**
   * @description
   * The theme attribute: `light`, `dark`, `auto`, a custom theme, or `null` when unset.
   */
  theme: Readonly<Ref<TEoTheme | null>>;
  /**
   * @description
   * What is actually painted (`auto` resolved to `light` or `dark`).
   */
  resolved: Readonly<Ref<string>>;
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
 * Reads and controls the page theme reactively.
 *
 * @returns The current theme and the functions that change it.
 */
export function useTheme(): IUseTheme {
  const theme = shallowRef<TEoTheme | null>(getTheme());
  const resolved = shallowRef(resolveTheme());

  const stop = onThemeChange((detail) => {
    theme.value = detail.theme;
    resolved.value = detail.resolved;
  });

  if (getCurrentScope()) {
    onScopeDispose(stop);
  }

  return {
    theme: readonly(theme),
    resolved: readonly(resolved),
    setTheme: next => setTheme(next),
    toggle: () => void toggleTheme(),
  };
}
