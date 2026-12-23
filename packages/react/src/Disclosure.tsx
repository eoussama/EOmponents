import { classes, cx, type EoColor } from '@eomponents/core';
import { forwardRef, type DetailsHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { withAccent } from './shared';

export interface DisclosureProps
  extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, 'color' | 'onToggle'> {
  /** The always-visible heading that toggles the content. */
  summary: ReactNode;
  color?: EoColor;
  /** Called when the content is shown or hidden. */
  onToggle?: (open: boolean) => void;
}

/**
 * Collapsible content on native `<details>`. Give several the same `name` to
 * make them mutually exclusive.
 */
export const Disclosure = forwardRef<HTMLDetailsElement, DisclosureProps>(function Disclosure(
  { summary, color, onToggle, className, style, children, ...rest },
  ref,
) {
  return (
    <details
      ref={ref}
      className={cx(classes.disclosure({ color }), className)}
      style={withAccent(color, style)}
      onToggle={(event) => onToggle?.(event.currentTarget.open)}
      {...rest}
    >
      <summary>{summary}</summary>
      <div className={classes.disclosureBody()}>{children}</div>
    </details>
  );
});

/** Stacks disclosures with consistent spacing. */
export const Accordion = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function Accordion({ className, ...rest }, ref) {
    return <div ref={ref} className={cx(classes.accordion(), className)} {...rest} />;
  },
);
