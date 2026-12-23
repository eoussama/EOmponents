import type { TEoColor } from "@eoussama/eomponents";
import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { createElement, forwardRef, useId } from "react";
import { withAccent } from "../helpers";



type TControlElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export interface IFieldProps extends Omit<InputHTMLAttributes<TControlElement>, "color"> {
  /**
   * @description
   * The floating label. Required: it is the control's accessible name.
   */
  label: ReactNode;
  /**
   * @description
   * Helper text shown under the control.
   */
  hint?: ReactNode;
  /**
   * @description
   * Error message. Marks the control invalid and replaces the hint.
   */
  error?: ReactNode;
  color?: TEoColor;
  /**
   * @description
   * Stretch to the container's width.
   */
  block?: boolean;
  /**
   * @description
   * Which control to render. `select` takes `<option>` children.
   */
  as?: "input" | "textarea" | "select";
  /**
   * @description
   * Rows, for `as="textarea"`.
   */
  rows?: number;
}

/**
 * @description
 * A text control with a floating label, hint and error message.
 */
export const Field = /* @__PURE__ */ forwardRef<TControlElement, IFieldProps>((
  { label, hint, error, color, block, as = "input", id, className, style, children, placeholder = " ", ...rest },
  ref,
) => {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = `${controlId}-message`;
  const message = error || hint;
  const describedBy = cx(rest["aria-describedby"], message ? messageId : null) || undefined;

  const control = createElement(
    as,
    {
      ...rest,
      "ref": ref as Ref<never>,
      "id": controlId,
      "className": classes.fieldInput(),
      "placeholder": as === "select" ? undefined : placeholder,
      "aria-invalid": error ? true : rest["aria-invalid"],
      "aria-describedby": describedBy,
    },
    as === "select" ? children : undefined,
  );

  return (
    <div
      className={cx(classes.field({ color, block, invalid: Boolean(error) }), className)}
      style={withAccent(color, style)}
    >
      <div className={classes.fieldBox()}>
        {control}
        <label className={classes.fieldLabel()} htmlFor={controlId}>
          {label}
        </label>
      </div>
      {message
        ? (
            <p id={messageId} className={error ? classes.fieldError() : classes.fieldHint()}>
              {message}
            </p>
          )
        : null}
    </div>
  );
});
