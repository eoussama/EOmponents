import { data } from './prefix';

/** `light`, `dark`, `auto` (follow the operating system) or a custom theme declared in Sass. */
export type EoTheme = 'light' | 'dark' | 'auto' | (string & {});

export const THEME_EVENT = 'eo:themechange';

export interface ThemeChangeDetail {
  /** The value of the theme attribute (`auto` stays `auto`). */
  theme: EoTheme | null;
  /** What is actually painted (`auto` is resolved to `light` or `dark`). */
  resolved: string;
}

const root = (target?: Element | null): Element | null =>
  target ?? (typeof document === 'undefined' ? null : document.documentElement);

const prefersDark = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;

/** The theme set on `target` (the root element by default), or `null` if none. */
export function getTheme(target?: Element | null): EoTheme | null {
  return root(target)?.getAttribute(data('theme')) ?? null;
}

/** The theme actually painted: `auto` becomes `light` or `dark`. */
export function resolveTheme(target?: Element | null): string {
  const theme = getTheme(target);
  if (theme === 'auto') return prefersDark() ? 'dark' : 'light';
  return theme ?? 'light';
}

/**
 * Applies a theme to `target` (the root element by default). Pass `null` to
 * remove the attribute and fall back to the stylesheet's default theme.
 */
export function setTheme(theme: EoTheme | null, target?: Element | null): void {
  const el = root(target);
  if (!el) return;

  if (theme === null) el.removeAttribute(data('theme'));
  else el.setAttribute(data('theme'), theme);

  el.dispatchEvent(
    new CustomEvent<ThemeChangeDetail>(THEME_EVENT, {
      bubbles: true,
      detail: { theme, resolved: resolveTheme(el) },
    }),
  );
}

/** Switches between light and dark. Returns the theme that was applied. */
export function toggleTheme(target?: Element | null): 'light' | 'dark' {
  const next = resolveTheme(target) === 'dark' ? 'light' : 'dark';
  setTheme(next, target);
  return next;
}

/**
 * Calls `listener` whenever the painted theme of `target` changes — through
 * `setTheme()`, a direct attribute change, or the operating system switching
 * while the theme is `auto`. Returns a function that stops listening.
 */
export function onThemeChange(
  listener: (detail: ThemeChangeDetail) => void,
  target?: Element | null,
): () => void {
  const el = root(target);
  if (!el) return () => {};

  let last = `${getTheme(el)}|${resolveTheme(el)}`;
  const notify = (): void => {
    const detail = { theme: getTheme(el), resolved: resolveTheme(el) };
    const key = `${detail.theme}|${detail.resolved}`;
    if (key === last) return;
    last = key;
    listener(detail);
  };

  const observer =
    typeof MutationObserver === 'function' ? new MutationObserver(notify) : null;
  observer?.observe(el, { attributes: true, attributeFilter: [data('theme')] });

  const media = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
  media?.addEventListener?.('change', notify);

  return () => {
    observer?.disconnect();
    media?.removeEventListener?.('change', notify);
  };
}

/**
 * Restores the theme saved in `localStorage` (if any) and keeps saving it
 * whenever it changes. Call it as early as possible to avoid a flash.
 * Returns a function that stops saving.
 */
export function rememberTheme(key = 'eo-theme', target?: Element | null): () => void {
  const el = root(target);
  if (!el) return () => {};

  const storage = ((): Storage | null => {
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();

  try {
    const saved = storage?.getItem(key);
    if (saved) el.setAttribute(data('theme'), saved);
  } catch {
    // Storage can throw in private modes; the theme simply is not restored.
  }

  return onThemeChange(({ theme }) => {
    try {
      if (theme === null) storage?.removeItem(key);
      else storage?.setItem(key, theme);
    } catch {
      // Ignore: not being able to save must never break the page.
    }
  }, el);
}
