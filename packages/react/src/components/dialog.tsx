import type { IDialogOptions } from "@eoussama/eomponents";
import type { DialogHTMLAttributes, ReactNode } from "react";
import { classes, cx, isBackdropClick, syncDialog } from "@eoussama/eomponents";
import { forwardRef, useEffect, useId, useRef } from "react";
import { useMergedRef, withAccent } from "../helpers";



export interface IDialogProps
  extends Omit<DialogHTMLAttributes<HTMLDialogElement>, "color" | "title" | "open" | "onClose">,
  IDialogOptions {
  /**
   * @description
   * Whether the dialog is shown.
   */
  open: boolean;
  /**
   * @description
   * Called when the dialog closes — Esc, the close button, the backdrop or a form inside it.
   */
  onClose: (returnValue: string) => void;
  /**
   * @description
   * Heading, and the dialog's accessible name.
   */
  title?: ReactNode;
  /**
   * @description
   * Content of the footer, usually buttons.
   */
  footer?: ReactNode;
  /**
   * @description
   * Close when the backdrop is clicked. Default `false`.
   */
  dismissOnBackdrop?: boolean;
  /**
   * @description
   * Label of the close button. Pass `null` to hide the button. Default "Close".
   */
  closeLabel?: string | null;
}

/**
 * @description
 * A modal dialog on the native `<dialog>` element: focus trapping, Esc and the
 * backdrop come from the browser.
 */
export const Dialog = /* @__PURE__ */ forwardRef<HTMLDialogElement, IDialogProps>((
  {
    open,
    onClose,
    title,
    footer,
    color,
    size,
    dismissOnBackdrop = false,
    closeLabel = "Close",
    className,
    style,
    children,
    onClick,
    ...rest
  },
  ref,
) => {
  const localRef = useRef<HTMLDialogElement | null>(null);
  const mergedRef = useMergedRef(localRef, ref);
  const titleId = useId();

  useEffect(() => {
    if (localRef.current) {
      syncDialog(localRef.current, open);
    }
  }, [open]);

  return (
    <dialog
      ref={mergedRef}
      className={cx(classes.dialog({ color, size }), className)}
      style={withAccent(color, style)}
      aria-labelledby={title ? titleId : undefined}
      onClose={event => onClose(event.currentTarget.returnValue)}
      onClick={(event) => {
        onClick?.(event);
        if (dismissOnBackdrop && isBackdropClick(event.currentTarget, event.nativeEvent)) {
          event.currentTarget.close();
        }
      }}
      {...rest}
    >
      {title || closeLabel
        ? (
            <header className={classes.dialogHeader()}>
              {title
                ? (
                    <h2 id={titleId} className={classes.dialogTitle()}>
                      {title}
                    </h2>
                  )
                : (
                    <span />
                  )}
              {closeLabel
                ? (
                    <button
                      type="button"
                      className={classes.dialogClose()}
                      aria-label={closeLabel}
                      onClick={() => localRef.current?.close()}
                    >
                      ×
                    </button>
                  )
                : null}
            </header>
          )
        : null}
      <div className={classes.dialogBody()}>{children}</div>
      {footer ? <footer className={classes.dialogFooter()}>{footer}</footer> : null}
    </dialog>
  );
});
