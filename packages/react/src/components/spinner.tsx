import type { ISpinnerOptions } from "@eoussama/eomponents";
import type { HTMLAttributes } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";


export interface ISpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, "color">, ISpinnerOptions {
  /**
   * @description
   * Announced by screen readers. Default "Loading".
   */
  label?: string;
}

/**
 * @description
 * A loading indicator.
 */
export const Spinner = /* @__PURE__ */ forwardRef<HTMLSpanElement, ISpinnerProps>((
  { color, size, label = "Loading", className, style, ...rest },
  ref,
) => {
  return (
    <span
      ref={ref}
      role="status"
      aria-label={label}
      className={cx(classes.spinner({ color, size }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});
