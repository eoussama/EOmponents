import type { TNullable } from "@eoussama/core";
import type { IThemeChangeDetail, TEoTheme } from "../types";

import { isDefined, isFunction, isNil, tryCatchSync } from "@eoussama/core";

import { THEME_EVENT } from "../constants";
import { data } from "./prefix.helper";
import { resolveRoot } from "./root.helper";



const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * @description
 * Watches the color scheme of the operating system.
 *
 * @returns The media query, or `null` where there is none.
 */
function darkMedia(): TNullable<MediaQueryList> {
  return isFunction(globalThis.matchMedia) ? globalThis.matchMedia(DARK_QUERY) : null;
}

/**
 * @description
 * The theme set on `target`.
 *
 * @param target - The element to read, the root element by default.
 * @returns The value of the theme attribute, or `null` if there is none.
 */
export function getTheme(target?: TNullable<Element>): TNullable<TEoTheme> {
  return resolveRoot(target)?.getAttribute(data("theme")) ?? null;
}

/**
 * @description
 * The theme actually painted: `auto` becomes `light` or `dark`, and so does no
 * theme at all, whatever the default of the stylesheet is.
 *
 * @param target - The element to read, the root element by default.
 * @returns The name of the painted theme.
 */
export function resolveTheme(target?: TNullable<Element>): string {
  const el = resolveRoot(target);
  const theme = getTheme(el);

  if (theme === "auto") {
    return darkMedia()?.matches ? "dark" : "light";
  }

  if (theme) {
    return theme;
  }

  // The default of the stylesheet, or the theme around the element. Both set `color-scheme`.
  return el && globalThis.getComputedStyle?.(el).colorScheme === "dark" ? "dark" : "light";
}

/**
 * @description
 * Runs `change` with the transitions of `target` and everything in it held
 * back, so the new colors are painted at once.
 *
 * @param target - The element about to change.
 * @param change - Changes it.
 */
function withoutTransitions(target: Element, change: () => void): void {
  const attribute = data("switching");

  target.setAttribute(attribute, "");
  change();
  // Reading a style settles it. Without this the browser would only see the
  // attribute gone, and transition after all.
  void globalThis.getComputedStyle?.(target).color;
  target.removeAttribute(attribute);
}

/**
 * @description
 * Applies a theme to `target`. The switch is immediate: components do not
 * transition from one theme to the other.
 *
 * @param theme - The theme, or `null` to remove the attribute and fall back to the stylesheet's default.
 * @param target - The element to change, the root element by default.
 */
export function setTheme(theme: TNullable<TEoTheme>, target?: TNullable<Element>): void {
  const el = resolveRoot(target);

  if (!el) {
    return;
  }

  // Holding transitions back restyles the page, which is only worth it for a change.
  if (getTheme(el) !== (theme ?? null)) {
    withoutTransitions(el, () => {
      if (isNil(theme)) {
        el.removeAttribute(data("theme"));
      }
      else {
        el.setAttribute(data("theme"), theme);
      }
    });
  }

  el.dispatchEvent(
    new CustomEvent<IThemeChangeDetail>(THEME_EVENT, {
      bubbles: true,
      detail: { theme, resolved: resolveTheme(el) },
    }),
  );
}

/**
 * @description
 * Switches between light and dark.
 *
 * @param target - The element to change, the root element by default.
 * @returns The theme that was applied.
 */
export function toggleTheme(target?: TNullable<Element>): "light" | "dark" {
  const next = resolveTheme(target) === "dark" ? "light" : "dark";

  setTheme(next, target);

  return next;
}

/**
 * @description
 * Calls `listener` whenever the painted theme of `target` changes: through
 * `setTheme()`, a direct attribute change, the operating system switching while
 * the theme is `auto`, or the theme around `target` while it has none itself.
 *
 * @param listener - Receives the theme and what it resolves to.
 * @param target - The element to watch, the root element by default.
 * @returns A function that stops listening.
 */
export function onThemeChange(
  listener: (detail: IThemeChangeDetail) => void,
  target?: TNullable<Element>,
): () => void {
  const el = resolveRoot(target);
  const read = (): IThemeChangeDetail => ({ theme: getTheme(el), resolved: resolveTheme(el) });
  let last = read();
  const notify = (): void => {
    const detail = read();

    if (detail.theme === last.theme && detail.resolved === last.resolved) {
      return;
    }

    last = detail;
    listener(detail);
  };

  const observer = isFunction(globalThis.MutationObserver) ? new MutationObserver(notify) : null;
  const media = darkMedia();
  const filter = { attributeFilter: [data("theme")] };

  if (el) {
    observer?.observe(el, filter);
    // The theme around it too, wherever the element is by then.
    observer?.observe(el.ownerDocument, { ...filter, subtree: true });
  }

  media?.addEventListener?.("change", notify);

  return () => {
    observer?.disconnect();
    media?.removeEventListener?.("change", notify);
  };
}

/**
 * @description
 * Restores the theme saved in `localStorage` (if any) and keeps saving it
 * whenever it changes. Call it as early as possible to avoid a flash.
 *
 * @param key - The storage key.
 * @param target - The element to restore, the root element by default.
 * @returns A function that stops saving.
 */
export function rememberTheme(key = "eo-theme", target?: TNullable<Element>): () => void {
  const el = resolveRoot(target);

  if (!el) {
    return () => {};
  }

  // Storage can throw when it is blocked or full. The theme is then simply not remembered.
  const [, saved] = tryCatchSync(() => globalThis.localStorage.getItem(key));

  if (saved) {
    el.setAttribute(data("theme"), saved);
  }

  let last = getTheme(el);

  return onThemeChange(({ theme }) => {
    // Only the theme around the element changed, or the one of the system.
    if (theme === last) {
      return;
    }

    last = theme;
    tryCatchSync(() => {
      if (isDefined(theme)) {
        globalThis.localStorage.setItem(key, theme);
      }
      else {
        globalThis.localStorage.removeItem(key);
      }
    });
  }, el);
}
