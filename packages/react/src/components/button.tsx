import type { IBtnOptions } from "@eoussama/eomponents";
import type { ButtonHTMLAttributes } from "react";
import { blockClick, classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";



export interface IButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color">,
  IBtnOptions {
  /**
   * @description
   * Shows a spinner and ignores clicks, while keeping the button's size and focus.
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
  { color, variant, size, block, icon, loading, className, style, type = "button", onClickCapture, ...rest },
  ref,
) => {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(classes.btn({ color, variant, size, block, icon }), className)}
      style={withAccent(color, style)}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClickCapture={loading ? event => blockClick(event.nativeEvent) : onClickCapture}
      {...rest}
    />
  );
});
