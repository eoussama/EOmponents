import type { TNullable, TUnsafe } from "@eoussama/core";
import type { IEoConfig, TEoTheme } from "../types";

import { isFunction } from "@eoussama/core";

import { onColor } from "./color.helper";
import { prop, setPrefix } from "./prefix.helper";
import { resolveRoot } from "./root.helper";
import { getTheme, setTheme } from "./theme.helper";



/**
 * @description
 * Sets a token (`--eo-<name>`).
 *
 * @param name - The token, without its prefix.
 * @param value - Any CSS value.
 * @param target - The element to change, the root element by default.
 */
export function setToken(name: string, value: string | number, target?: TNullable<HTMLElement>): void {
  resolveRoot(target)?.style.setProperty(prop(name), String(value));
}

/**
 * @description
 * Removes a token previously set with `setToken()`, restoring the stylesheet's value.
 *
 * @param name - The token, without its prefix.
 * @param target - The element to change, the root element by default.
 */
export function unsetToken(name: string, target?: TNullable<HTMLElement>): void {
  resolveRoot(target)?.style.removeProperty(prop(name));
}

/**
 * @description
 * Reads the current value of a token (`--eo-<name>`).
 *
 * @param name - The token, without its prefix.
 * @param target - The element to read it from, the root element by default.
 * @returns The computed value, or an empty string when there is none.
 */
export function getToken(name: string, target?: TNullable<Element>): string {
  const el = resolveRoot(target);

  if (!el || !isFunction(globalThis.getComputedStyle)) {
    return "";
  }

  return getComputedStyle(el).getPropertyValue(prop(name)).trim();
}

/**
 * @description
 * Changes a palette color at runtime. Also updates the matching text color
 * (`--eo-on-<name>`) so contrast stays right in every browser.
 *
 * @param name - The palette name, such as `blue`.
 * @param value - Any CSS color.
 * @param target - The element to change, the root element by default.
 */
export function setColor(name: string, value: string, target?: TNullable<HTMLElement>): void {
  const el = resolveRoot(target);

  if (!el) {
    return;
  }

  el.style.setProperty(prop(`color-${name}`), value);

  const ink = onColor(value);

  if (ink) {
    el.style.setProperty(prop(`on-${name}`), ink);
  }
  else {
    el.style.removeProperty(prop(`on-${name}`));
  }
}

/**
 * @description
 * Restores a palette color changed with `setColor()`.
 *
 * @param name - The palette name, such as `blue`.
 * @param target - The element to change, the root element by default.
 */
export function unsetColor(name: string, target?: TNullable<HTMLElement>): void {
  const el = resolveRoot(target);

  el?.style.removeProperty(prop(`color-${name}`));
  el?.style.removeProperty(prop(`on-${name}`));
}

/**
 * @description
 * Configures the library at runtime: theme, palette, tokens and spacing.
 *
 * @example
 * const restore = configure({
 *   theme: "dark",
 *   colors: { blue: "#2563eb" },
 *   tokens: { radius: "8px" },
 * });
 *
 * @param config - What to change.
 * @returns A function that undoes exactly what this call changed.
 */
export function configure(config: IEoConfig): () => void {
  if (config.prefix) {
    setPrefix(config.prefix);
  }

  const el = resolveRoot(config.target);

  if (!el) {
    return () => {};
  }

  const touched = new Map<string, string>();
  const remember = (property: string): void => {
    if (!touched.has(property)) {
      touched.set(property, el.style.getPropertyValue(property));
    }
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

  let previousTheme: TUnsafe<TEoTheme>;

  if (config.theme !== undefined) {
    previousTheme = getTheme(el);
    setTheme(config.theme, el);
  }

  return () => {
    for (const [property, previous] of touched) {
      if (previous) {
        el.style.setProperty(property, previous);
      }
      else {
        el.style.removeProperty(property);
      }
    }

    // `null` is a theme to go back to: there was no attribute before.
    if (previousTheme !== undefined) {
      setTheme(previousTheme, el);
    }
  };
}
