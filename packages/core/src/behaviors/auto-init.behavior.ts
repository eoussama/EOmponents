import type { TNullable } from "@eoussama/core";
import { isFunction } from "@eoussama/core";
import { cls, data, toggleTheme } from "../helpers";
import { blockClick } from "./busy.behavior";
import { isBackdropClick, syncDialog } from "./dialog.behavior";
import { syncRange } from "./range.behavior";
import { tabs } from "./tabs.behavior";



let delegated = false;

function delegate(): void {
  if (delegated) {
    return;
  }
  delegated = true;

  document.addEventListener("click", (event) => {
    const target = event.target as TNullable<Element>;

    if (target?.closest?.(`.${cls("btn")}[aria-busy="true"]`)) {
      blockClick(event);
    }
  }, true);

  document.addEventListener("click", (event) => {
    const target = event.target as TNullable<Element>;

    if (!target?.closest) {
      return;
    }

    // <button data-eo-open="dialog-id">
    const opener = target.closest(`[${data("open")}]`);

    if (opener) {
      const element = document.getElementById(opener.getAttribute(data("open")) ?? "");

      if (element instanceof HTMLDialogElement) {
        syncDialog(element, true);
      }

      return;
    }

    // <button data-eo-close> inside a dialog
    const closer = target.closest(`[${data("close")}]`);

    if (closer) {
      const value = closer.getAttribute(data("close")) || (closer as HTMLButtonElement).value;

      closer.closest("dialog")?.close(value || undefined);

      return;
    }

    // <dialog data-eo-dismissible> closes on backdrop click
    if (
      target instanceof HTMLDialogElement
      && target.hasAttribute(data("dismissible"))
      && isBackdropClick(target, event)
    ) {
      target.close();

      return;
    }

    // <button data-eo-theme-toggle>
    if (target.closest(`[${data("theme-toggle")}]`)) {
      toggleTheme();
    }
  });

  document.addEventListener("input", (event) => {
    const target = event.target;

    if (target instanceof HTMLInputElement && target.classList.contains(cls("range"))) {
      syncRange(target);
    }
  });
}

/**
 * @description
 * Wires up everything that is driven by markup alone:
 *
 * - `[data-eo-tabs]`            → accessible tabs
 * - `.eo-range`                 → filled track
 * - `[data-eo-open="<id>"]`     → opens that `<dialog>` as a modal
 * - `[data-eo-close]`           → closes the enclosing `<dialog>`
 * - `<dialog data-eo-dismissible>` → closes on backdrop click
 * - `[data-eo-theme-toggle]`    → switches between light and dark
 * - `.eo-btn[aria-busy="true"]` → ignores clicks, from the keyboard too
 *
 * Safe to call again after inserting new markup; pass the inserted element to
 * limit the scan.
 *
 * @param root - The part of the page to scan, all of it by default.
 */
export function autoInit(root?: ParentNode): void {
  if (typeof document === "undefined") {
    return;
  }
  delegate();

  const scope = (root ?? document) as Element;
  const matches = <T extends Element>(selector: string): T[] => {
    const found = Array.from(scope.querySelectorAll<T>(selector));

    if (isFunction(scope.matches) && scope.matches(selector)) {
      found.unshift(scope as T);
    }

    return found;
  };

  matches<HTMLElement>(`[${data("tabs")}]`).forEach(element => tabs(element));
  matches<HTMLInputElement>(`input.${cls("range")}`).forEach(syncRange);
}
