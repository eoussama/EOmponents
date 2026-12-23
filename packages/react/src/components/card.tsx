import type { TEoColor, TEoHeadingLevel } from "@eoussama/eomponents";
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

export interface ICardHeaderProps extends HTMLAttributes<HTMLHeadingElement> {
  /**
   * @description
   * Level of the heading, 3 by default. Pick the one that follows the heading above the card.
   */
  level?: TEoHeadingLevel;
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

export const CardHeader = /* @__PURE__ */ forwardRef<HTMLHeadingElement, ICardHeaderProps>(
  ({ level = 3, className, ...rest }, ref) => {
    const Heading = `h${level}` as const;

    return <Heading ref={ref} className={cx(classes.cardHeader(), className)} {...rest} />;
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
