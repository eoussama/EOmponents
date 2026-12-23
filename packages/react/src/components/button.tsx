import type { IBtnOptions } from "@eoussama/eomponents";
import type { ButtonHTMLAttributes } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";



export interface IButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color">,
  IBtnOptions {
  /**
   * @description
   * Shows a spinner and blocks interaction while keeping the button's size.
   */
  loading?: boolean;
}

/**
 * @description
 * A button with the EOmponents "key" look.
 *
 * For links, style an anchor with the class builder instead:
 * `<a className={classes.btn({ color: 'blue' })} href="…">`.
 */
export const Button = /* @__PURE__ */ forwardRef<HTMLButtonElement, IButtonProps>((
  { color, variant, size, block, icon, loading, className, style, type = "button", ...rest },
  ref,
) => {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(classes.btn({ color, variant, size, block, icon }), className)}
      style={withAccent(color, style)}
      aria-busy={loading || undefined}
      {...rest}
    />
  );
});
