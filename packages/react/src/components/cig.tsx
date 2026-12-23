import type { ICigOptions } from "@eoussama/eomponents";
import type { HTMLAttributes } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";

export interface ICigProps extends Omit<HTMLAttributes<HTMLSpanElement>, "color">, ICigOptions {}

/**
 * @description
 * A small label, badge or tag.
 */
export const Cig = /* @__PURE__ */ forwardRef<HTMLSpanElement, ICigProps>((
  { color, variant, size, round, className, style, ...rest },
  ref,
) => {
  return (
    <span
      ref={ref}
      className={cx(classes.cig({ color, variant, size, round }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});
