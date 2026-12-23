import {
  getTheme,
  onThemeChange,
  resolveTheme,
  setTheme,
  toggleTheme,
  type EoTheme,
} from '@eomponents/core';
import { getCurrentScope, onScopeDispose, readonly, shallowRef, type Ref } from 'vue';

export interface UseTheme {
  /** The theme attribute: `light`, `dark`, `auto`, a custom theme, or `null` when unset. */
  theme: Readonly<Ref<EoTheme | null>>;
  /** What is actually painted (`auto` resolved to `light` or `dark`). */
  resolved: Readonly<Ref<string>>;
  /** Applies a theme. `null` falls back to the stylesheet's default. */
  setTheme: (theme: EoTheme | null) => void;
  /** Switches between light and dark. */
  toggle: () => void;
}

/** Reads and controls the page theme reactively. */
export function useTheme(): UseTheme {
  const theme = shallowRef<EoTheme | null>(getTheme());
  const resolved = shallowRef(resolveTheme());

  const stop = onThemeChange((detail) => {
    theme.value = detail.theme;
    resolved.value = detail.resolved;
  });
  if (getCurrentScope()) onScopeDispose(stop);

  return {
    theme: readonly(theme),
    resolved: readonly(resolved),
    setTheme: (next) => setTheme(next),
    toggle: () => void toggleTheme(),
  };
}
