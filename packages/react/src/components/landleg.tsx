import type { ILandlegOptions, TEoHeadingLevel } from "@eoussama/eomponents";
import type { HTMLAttributes, ReactNode } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";



export interface ILandlegProps extends Omit<HTMLAttributes<HTMLElement>, "color" | "title">, ILandlegOptions {
  title?: ReactNode;
  /**
   * @description
   * Level of the title, 1 by default. Raise it when the page already has an `<h1>`.
   */
  level?: TEoHeadingLevel;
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
  { color, size, gradient, align, title, level = 1, subtitle, actions, className, style, children, ...rest },
  ref,
) => {
  const Heading = `h${level}` as const;

  return (
    <header
      ref={ref}
      className={cx(classes.landleg({ color, size, gradient, align }), className)}
      style={withAccent(color, style)}
      {...rest}
    >
      {title ? <Heading className={classes.landlegTitle()}>{title}</Heading> : null}
      {subtitle ? <p className={classes.landlegSubtitle()}>{subtitle}</p> : null}
      {children}
      {actions ? <div className={classes.landlegActions()}>{actions}</div> : null}
    </header>
  );
});
