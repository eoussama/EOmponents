import { dialog, isBackdropClick } from './behaviours/dialog';
import { syncRange } from './behaviours/range';
import { tabs } from './behaviours/tabs';
import { cls, data } from './prefix';
import { toggleTheme } from './theme';

let delegated = false;

function delegate(): void {
  if (delegated) return;
  delegated = true;

  document.addEventListener('click', (event) => {
    const target = event.target as Element | null;
    if (!target?.closest) return;

    // <button data-eo-open="dialog-id">
    const opener = target.closest(`[${data('open')}]`);
    if (opener) {
      const element = document.getElementById(opener.getAttribute(data('open')) ?? '');
      if (element instanceof HTMLDialogElement) dialog(element).open();
      return;
    }

    // <button data-eo-close> inside a dialog
    const closer = target.closest(`[${data('close')}]`);
    if (closer) {
      const value = closer.getAttribute(data('close')) || (closer as HTMLButtonElement).value;
      closer.closest('dialog')?.close(value || undefined);
      return;
    }

    // <dialog data-eo-dismissible> closes on backdrop click
    if (
      target instanceof HTMLDialogElement &&
      target.hasAttribute(data('dismissible')) &&
      isBackdropClick(target, event)
    ) {
      target.close();
      return;
    }

    // <button data-eo-theme-toggle>
    if (target.closest(`[${data('theme-toggle')}]`)) toggleTheme();
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.classList.contains(cls('range'))) {
      syncRange(target);
    }
  });
}

/**
 * Wires up everything that is driven by markup alone:
 *
 * - `[data-eo-tabs]`            → accessible tabs
 * - `.eo-range`                 → filled track
 * - `[data-eo-open="<id>"]`     → opens that `<dialog>` as a modal
 * - `[data-eo-close]`           → closes the enclosing `<dialog>`
 * - `<dialog data-eo-dismissible>` → closes on backdrop click
 * - `[data-eo-theme-toggle]`    → switches between light and dark
 *
 * Safe to call again after inserting new markup; pass the inserted element to
 * limit the scan.
 */
export function autoInit(root: ParentNode = document): void {
  if (typeof document === 'undefined') return;
  delegate();

  const scope = root as Element;
  const matches = <T extends Element>(selector: string): T[] => {
    const found = Array.from(root.querySelectorAll<T>(selector));
    if (typeof scope.matches === 'function' && scope.matches(selector)) found.unshift(scope as T);
    return found;
  };

  matches<HTMLElement>(`[${data('tabs')}]`).forEach((element) => tabs(element));
  matches<HTMLInputElement>(`input.${cls('range')}`).forEach(syncRange);
}
