import type { IDialogBehaviorOptions, IDialogController } from "../types";
import { setToken } from "../helpers";



/**
 * @description
 * `true` when a click landed on the backdrop rather than inside the dialog box.
 *
 * @param dialog - The dialog that received the click.
 * @param event - The click.
 * @returns True when the click landed outside the dialog's box.
 */
export function isBackdropClick(dialog: HTMLDialogElement, event: MouseEvent): boolean {
  if (event.target !== dialog) {
    return false;
  }

  const rect = dialog.getBoundingClientRect();

  return (
    event.clientX < rect.left
    || event.clientX > rect.right
    || event.clientY < rect.top
    || event.clientY > rect.bottom
  );
}

/**
 * @description
 * Tells the stylesheet how wide the page's scrollbar is. It goes away while a
 * modal dialog is open, and the page keeps that much room for it. The stylesheet
 * only reads it then, so it stays: removing it would restyle the whole page.
 *
 * Runs before the dialog opens: measuring what opening frees would lay the page
 * out twice.
 *
 * @param element - The dialog about to open.
 */
function reserveScrollbar(element: HTMLDialogElement): void {
  const page = element.ownerDocument;
  const { body, documentElement: root } = page;
  // The dialog may be in a frame or a popup.
  const view = page.defaultView ?? globalThis;
  const { innerWidth } = view;
  const { overflowY, scrollbarGutter } = view.getComputedStyle(root);

  // Already gone when another dialog is open: the last measure still holds.
  if (overflowY === "hidden" && page.querySelector("dialog[open]")) {
    return;
  }

  // A gutter for the scrollbar keeps the room by itself, and so does a body that
  // always scrolls: it takes the scrollbar over from the page.
  const hasGutter = scrollbarGutter?.startsWith("stable")
    || (overflowY === "visible" && view.getComputedStyle(body).overflowY === "scroll");
  // Phones zoom out of a page wider than the screen, and `innerWidth` grows with
  // it. The width of a media query does not.
  const isZoomedOut = view.matchMedia?.(`(max-width: ${innerWidth - 1}px)`).matches;
  const width = hasGutter || isZoomedOut ? 0 : innerWidth - root.clientWidth;

  setToken("scrollbar", `${width}px`, root);
}

/**
 * @description
 * Opens a `<dialog>` as a modal, or closes it. Does nothing when it already is
 * in that state.
 *
 * @param element - The dialog.
 * @param open - Whether it should be open.
 * @param returnValue - What the dialog returns when this closes it.
 */
export function syncDialog(element: HTMLDialogElement, open: boolean, returnValue?: string): void {
  if (open && !element.open) {
    reserveScrollbar(element);
    element.showModal();
  }
  else if (!open && element.open) {
    element.close(returnValue);
  }
}

/**
 * @description
 * A thin helper around the native `<dialog>`: safe open / close and optional
 * dismissal on backdrop click. Everything else is the platform's job.
 *
 * @param element - The `<dialog>` to control.
 * @param options - How it closes, and what to call when it does.
 * @returns The controller of the dialog.
 */
export function dialog(
  element: HTMLDialogElement,
  options: IDialogBehaviorOptions = {},
): IDialogController {
  const onClick = (event: MouseEvent): void => {
    if (options.dismissOnBackdrop && isBackdropClick(element, event)) {
      element.close();
    }
  };
  const onClose = (): void => options.onClose?.(element.returnValue);

  element.addEventListener("click", onClick);
  element.addEventListener("close", onClose);

  return {
    open: () => syncDialog(element, true),
    close: returnValue => syncDialog(element, false, returnValue),
    destroy() {
      element.removeEventListener("click", onClick);
      element.removeEventListener("close", onClose);
    },
  };
}
