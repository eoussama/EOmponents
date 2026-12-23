import {
  getTheme,
  onThemeChange,
  resolveTheme,
  setTheme,
  toggleTheme,
  type EoTheme,
} from '@eomponents/core';
import { createSubscriber } from 'svelte/reactivity';

export interface UseTheme {
  /** The theme attribute: `light`, `dark`, `auto`, a custom theme, or `null` when unset. */
  readonly theme: EoTheme | null;
  /** What is actually painted (`auto` resolved to `light` or `dark`). */
  readonly resolved: string;
  /** Applies a theme. `null` falls back to the stylesheet's default. */
  setTheme: (theme: EoTheme | null) => void;
  /** Switches between light and dark. */
  toggle: () => void;
}

/**
 * Reads and controls the page theme. `theme` and `resolved` are reactive:
 * reading them in a template or an effect re-runs it when the theme changes.
 */
export function useTheme(): UseTheme {
  const subscribe = createSubscriber((update) => onThemeChange(update));

  return {
    get theme() {
      subscribe();
      return getTheme();
    },
    get resolved() {
      subscribe();
      return resolveTheme();
    },
    setTheme: (next) => setTheme(next),
    toggle: () => void toggleTheme(),
  };
}
