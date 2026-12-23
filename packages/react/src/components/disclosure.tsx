import type { TEoColor } from "@eoussama/eomponents";
import type { DetailsHTMLAttributes, ReactNode } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef } from "react";
import { withAccent } from "../helpers";

export interface IDisclosureProps
  extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, "color" | "onToggle"> {
  /**
   * @description
   * The always-visible heading that toggles the content.
   */
  summary: ReactNode;
  color?: TEoColor;
  /**
   * @description
   * Called when the content is shown or hidden.
   */
  onToggle?: (open: boolean) => void;
}

/**
 * @description
 * Collapsible content on native `<details>`. Give several the same `name` to
 * make them mutually exclusive.
 */
export const Disclosure = /* @__PURE__ */ forwardRef<HTMLDetailsElement, IDisclosureProps>((
  { summary, color, onToggle, className, style, children, ...rest },
  ref,
) => {
  return (
    <details
      ref={ref}
      className={cx(classes.disclosure({ color }), className)}
      style={withAccent(color, style)}
      onToggle={event => onToggle?.(event.currentTarget.open)}
      {...rest}
    >
      <summary>{summary}</summary>
      <div className={classes.disclosureBody()}>{children}</div>
    </details>
  );
});
