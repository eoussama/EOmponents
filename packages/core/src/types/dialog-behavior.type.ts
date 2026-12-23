export interface IDialogBehaviorOptions {
  /**
   * @description
   * Close when the backdrop is clicked. Default `false`.
   */
  dismissOnBackdrop?: boolean;
  /**
   * @description
   * Called after the dialog closed, with its `returnValue`.
   */
  onClose?: (returnValue: string) => void;
}

export interface IDialogController {
  /**
   * @description
   * Opens as a modal (focus trap, Esc, backdrop — all from the browser).
   */
  open: () => void;
  /**
   * @description
   * Closes the dialog.
   */
  close: (returnValue?: string) => void;
  /**
   * @description
   * Removes listeners.
   */
  destroy: () => void;
}
