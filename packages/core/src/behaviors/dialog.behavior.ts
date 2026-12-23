import type { IDialogBehaviorOptions, IDialogController } from "../types";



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
 * Opens a `<dialog>` as a modal, or closes it. Does nothing when it already is
 * in that state.
 *
 * @param element - The dialog.
 * @param open - Whether it should be open.
 * @param returnValue - What the dialog returns when this closes it.
 */
export function syncDialog(element: HTMLDialogElement, open: boolean, returnValue?: string): void {
  if (open && !element.open) {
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
