import { classes, cx, type CigOptions } from '@eomponents/core';
import { forwardRef, type HTMLAttributes } from 'react';
import { withAccent } from './shared';

export interface CigProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color'>, CigOptions {}

/** A small label, badge or tag. */
export const Cig = forwardRef<HTMLSpanElement, CigProps>(function Cig(
  { color, variant, size, round, className, style, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx(classes.cig({ color, variant, size, round }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});
