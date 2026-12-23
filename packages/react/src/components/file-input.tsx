import type { TEoColor } from "@eoussama/eomponents";
import type { InputHTMLAttributes } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";



export interface IFileInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "color" | "type"> {
  color?: TEoColor;
}

/**
 * @description
 * A file picker with a styled button.
 */
export const FileInput = /* @__PURE__ */ forwardRef<HTMLInputElement, IFileInputProps>((
  { color, className, style, ...rest },
  ref,
) => {
  return (
    <input
      ref={ref}
      type="file"
      className={cx(classes.file({ color }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});
