import type { TEoColor } from "@eoussama/eomponents";
import type { HTMLAttributes } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";


export interface ICardProps extends Omit<HTMLAttributes<HTMLElement>, "color"> {
  /**
   * @description
   * Draws a colored bar along the top edge.
   */
  color?: TEoColor;
}

/**
 * @description
 * A surface grouping related content. Compose with `CardHeader`, `CardBody`, `CardFooter`.
 */
export const Card = /* @__PURE__ */ forwardRef<HTMLElement, ICardProps>((
  { color, className, style, ...rest },
  ref,
) => {
  return (
    <article
      ref={ref}
      className={cx(classes.card({ color }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});

export const CardHeader = /* @__PURE__ */ forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...rest }, ref) => {
    return <h3 ref={ref} className={cx(classes.cardHeader(), className)} {...rest} />;
  },
);

export const CardBody = /* @__PURE__ */ forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => {
    return <div ref={ref} className={cx(classes.cardBody(), className)} {...rest} />;
  },
);

export const CardFooter = /* @__PURE__ */ forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
  ({ className, ...rest }, ref) => {
    return <footer ref={ref} className={cx(classes.cardFooter(), className)} {...rest} />;
  },
);
