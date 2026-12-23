import {
  getTheme,
  onThemeChange,
  resolveTheme,
  setTheme,
  toggleTheme,
  type EoTheme,
} from '@eomponents/core';
import { useCallback, useSyncExternalStore } from 'react';

export interface UseTheme {
  /** The theme attribute: `light`, `dark`, `auto`, a custom theme, or `null` when unset. */
  theme: EoTheme | null;
  /** What is actually painted (`auto` resolved to `light` or `dark`). */
  resolved: string;
  /** Applies a theme. `null` falls back to the stylesheet's default. */
  setTheme: (theme: EoTheme | null) => void;
  /** Switches between light and dark. */
  toggle: () => void;
}

const subscribe = (notify: () => void): (() => void) => onThemeChange(notify);
const snapshot = (): string => `${getTheme() ?? ''}|${resolveTheme()}`;
const serverSnapshot = (): string => '|light';

/** Reads and controls the page theme, re-rendering when it changes. */
export function useTheme(): UseTheme {
  const [theme, resolved] = useSyncExternalStore(subscribe, snapshot, serverSnapshot).split('|') as [
    string,
    string,
  ];

  return {
    theme: theme || null,
    resolved,
    setTheme: useCallback((next: EoTheme | null) => setTheme(next), []),
    toggle: useCallback(() => void toggleTheme(), []),
  };
}
