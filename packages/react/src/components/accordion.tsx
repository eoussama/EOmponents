import type { HTMLAttributes } from "react";
import { classes, cx } from "@eoussama/eomponents";

import { forwardRef } from "react";



/**
 * @description
 * Stacks disclosures with consistent spacing.
 */
export const Accordion = /* @__PURE__ */ forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => {
    return <div ref={ref} className={cx(classes.accordion(), className)} {...rest} />;
  },
);
