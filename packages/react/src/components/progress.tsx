import type { TEoColor } from "@eoussama/eomponents";
import type { ProgressHTMLAttributes } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";



export interface IProgressProps extends Omit<ProgressHTMLAttributes<HTMLProgressElement>, "color"> {
  color?: TEoColor;
}

/**
 * @description
 * A progress bar. Omit `value` for the indeterminate animation. Give it an `aria-label`.
 */
export const Progress = /* @__PURE__ */ forwardRef<HTMLProgressElement, IProgressProps>((
  { color, className, style, ...rest },
  ref,
) => {
  return (
    <progress
      ref={ref}
      className={cx(classes.progress({ color }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});
