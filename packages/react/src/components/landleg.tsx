import type { ILandlegOptions } from "@eoussama/eomponents";
import type { HTMLAttributes, ReactNode } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";



export interface ILandlegProps extends Omit<HTMLAttributes<HTMLElement>, "color" | "title">, ILandlegOptions {
  title?: ReactNode;
  subtitle?: ReactNode;
  /**
   * @description
   * Buttons or links shown under the text.
   */
  actions?: ReactNode;
}

/**
 * @description
 * The big landing banner.
 */
export const Landleg = /* @__PURE__ */ forwardRef<HTMLElement, ILandlegProps>((
  { color, size, gradient, align, title, subtitle, actions, className, style, children, ...rest },
  ref,
) => {
  return (
    <header
      ref={ref}
      className={cx(classes.landleg({ color, size, gradient, align }), className)}
      style={withAccent(color, style)}
      {...rest}
    >
      {title ? <h1 className={classes.landlegTitle()}>{title}</h1> : null}
      {subtitle ? <p className={classes.landlegSubtitle()}>{subtitle}</p> : null}
      {children}
      {actions ? <div className={classes.landlegActions()}>{actions}</div> : null}
    </header>
  );
});
