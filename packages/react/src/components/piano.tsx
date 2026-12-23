import type { IPianoOptions } from "@eoussama/eomponents";
import type { HTMLAttributes } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";



export interface IPianoProps extends Omit<HTMLAttributes<HTMLDivElement>, "color">, IPianoOptions {}

/**
 * @description
 * A row of buttons fused into one bar. Give it an `aria-label`. Its `color`
 * applies to every key; a key's own `color` still wins.
 */
export const Piano = /* @__PURE__ */ forwardRef<HTMLDivElement, IPianoProps>((
  { color, vertical, block, className, style, role = "group", ...rest },
  ref,
) => {
  return (
    <div
      ref={ref}
      role={role}
      className={cx(classes.piano({ color, vertical, block }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});
