import type { ISelectOptions } from "@eoussama/eomponents";
import type { SelectHTMLAttributes } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";



export interface ISelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "color" | "size">,
  ISelectOptions {}

/**
 * @description
 * A native `<select>` dressed as a key. For a labeled one, use `<Field as="select">`.
 */
export const Select = /* @__PURE__ */ forwardRef<HTMLSelectElement, ISelectProps>((
  { color, size, block, className, style, ...rest },
  ref,
) => {
  return (
    <select
      ref={ref}
      className={cx(classes.select({ color, size, block }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});
