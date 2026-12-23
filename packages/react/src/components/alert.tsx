import type { IAlertOptions } from "@eoussama/eomponents";
import type { HTMLAttributes, ReactNode } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";



export interface IAlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "color" | "title">, IAlertOptions {
  title?: ReactNode;
}

/**
 * @description
 * A callout. Set `role="alert"` for urgent messages or `role="status"` for
 * polite ones; leave it out for static content.
 */
export const Alert = /* @__PURE__ */ forwardRef<HTMLDivElement, IAlertProps>((
  { color, variant, title, className, style, children, ...rest },
  ref,
) => {
  return (
    <div
      ref={ref}
      className={cx(classes.alert({ color, variant }), className)}
      style={withAccent(color, style)}
      {...rest}
    >
      {title ? <p className={classes.alertTitle()}>{title}</p> : null}
      {children}
    </div>
  );
});
