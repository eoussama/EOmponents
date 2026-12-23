export interface DialogBehaviourOptions {
  /** Close when the backdrop is clicked. Default `false`. */
  dismissOnBackdrop?: boolean;
  /** Called after the dialog closed, with its `returnValue`. */
  onClose?: (returnValue: string) => void;
}

export interface DialogController {
  /** Opens as a modal (focus trap, Esc, backdrop — all from the browser). */
  open(): void;
  /** Closes the dialog. */
  close(returnValue?: string): void;
  /** Removes listeners. */
  destroy(): void;
}

/** `true` when a click landed on the backdrop rather than inside the dialog box. */
export function isBackdropClick(dialog: HTMLDialogElement, event: MouseEvent): boolean {
  if (event.target !== dialog) return false;

  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

/**
 * A thin helper around the native `<dialog>`: safe open / close and optional
 * dismissal on backdrop click. Everything else is the platform's job.
 */
export function dialog(
  element: HTMLDialogElement,
  options: DialogBehaviourOptions = {},
): DialogController {
  const onClick = (event: MouseEvent): void => {
    if (options.dismissOnBackdrop && isBackdropClick(element, event)) element.close();
  };
  const onClose = (): void => options.onClose?.(element.returnValue);

  element.addEventListener('click', onClick);
  element.addEventListener('close', onClose);

  return {
    open() {
      if (!element.open) element.showModal();
    },
    close(returnValue) {
      if (element.open) element.close(returnValue);
    },
    destroy() {
      element.removeEventListener('click', onClick);
      element.removeEventListener('close', onClose);
    },
  };
}
