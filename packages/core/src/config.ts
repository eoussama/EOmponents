import { onColor } from './color';
import { prop, setPrefix } from './prefix';
import { getTheme, setTheme, type EoTheme } from './theme';

export interface EoConfig {
  /** Prefix the stylesheet was compiled with. Only needed if you changed `$prefix` in Sass. */
  prefix?: string;
  /** Theme to apply. */
  theme?: EoTheme;
  /** Palette overrides: `{ blue: '#2563eb', brand: 'rebeccapurple' }`. */
  colors?: Record<string, string>;
  /** Token overrides: `{ radius: '8px', 'key-depth': '5px', font: 'Inter, sans-serif' }`. */
  tokens?: Record<string, string | number>;
  /** Spacing scale overrides: `{ 3: '1.25rem' }`. */
  spacing?: Record<string | number, string | number>;
  /** Element to configure. Defaults to the root element; pass any element to scope the change to its subtree. */
  target?: HTMLElement | null;
}

const rootElement = (target?: HTMLElement | null): HTMLElement | null =>
  target ?? (typeof document === 'undefined' ? null : document.documentElement);

/** Sets a token (`--eo-<name>`) on `target`, the root element by default. */
export function setToken(name: string, value: string | number, target?: HTMLElement | null): void {
  rootElement(target)?.style.setProperty(prop(name), String(value));
}

/** Removes a token previously set with `setToken()`, restoring the stylesheet's value. */
export function unsetToken(name: string, target?: HTMLElement | null): void {
  rootElement(target)?.style.removeProperty(prop(name));
}

/** Reads the current value of a token (`--eo-<name>`) as seen by `target`. */
export function getToken(name: string, target?: Element | null): string {
  const el = target ?? rootElement();
  if (!el || typeof getComputedStyle !== 'function') return '';
  return getComputedStyle(el).getPropertyValue(prop(name)).trim();
}

/**
 * Changes a palette colour at runtime. Also updates the matching text colour
 * (`--eo-on-<name>`) so contrast stays right in every browser.
 */
export function setColor(name: string, value: string, target?: HTMLElement | null): void {
  const el = rootElement(target);
  if (!el) return;

  el.style.setProperty(prop(`color-${name}`), value);

  const ink = onColor(value);
  if (ink) el.style.setProperty(prop(`on-${name}`), ink);
  else el.style.removeProperty(prop(`on-${name}`));
}

/** Restores a palette colour changed with `setColor()`. */
export function unsetColor(name: string, target?: HTMLElement | null): void {
  const el = rootElement(target);
  el?.style.removeProperty(prop(`color-${name}`));
  el?.style.removeProperty(prop(`on-${name}`));
}

/**
 * Configures the library at runtime: theme, palette, tokens and spacing.
 *
 *   const restore = configure({
 *     theme: 'dark',
 *     colors: { blue: '#2563eb' },
 *     tokens: { radius: '8px' },
 *   });
 *
 * Returns a function that undoes exactly what this call changed.
 */
export function configure(config: EoConfig): () => void {
  if (config.prefix) setPrefix(config.prefix);

  const el = rootElement(config.target);
  if (!el) return () => {};

  const touched = new Map<string, string>();
  const remember = (property: string): void => {
    if (!touched.has(property)) touched.set(property, el.style.getPropertyValue(property));
  };

  for (const [name, value] of Object.entries(config.colors ?? {})) {
    remember(prop(`color-${name}`));
    remember(prop(`on-${name}`));
    setColor(name, value, el);
  }

  for (const [name, value] of Object.entries(config.tokens ?? {})) {
    remember(prop(name));
    setToken(name, value, el);
  }

  for (const [step, value] of Object.entries(config.spacing ?? {})) {
    remember(prop(`space-${step}`));
    setToken(`space-${step}`, value, el);
  }

  let previousTheme: string | null | undefined;
  if (config.theme !== undefined) {
    previousTheme = getTheme(el);
    setTheme(config.theme, el);
  }

  return () => {
    for (const [property, previous] of touched) {
      if (previous) el.style.setProperty(property, previous);
      else el.style.removeProperty(property);
    }
    if (previousTheme !== undefined) setTheme(previousTheme, el);
  };
}
