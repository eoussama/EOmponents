import { classes, cx, type BtnOptions } from '@eomponents/core';
import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes } from 'react';
import { withAccent } from './shared';

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'>,
    BtnOptions {
  /** Shows a spinner and blocks interaction while keeping the button's size. */
  loading?: boolean;
}

/**
 * A button with the EOmponents "key" look.
 *
 * For links, style an anchor with the class builder instead:
 * `<a className={classes.btn({ color: 'blue' })} href="…">`.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { color, variant, size, block, icon, loading, className, style, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(classes.btn({ color, variant, size, block, icon }), className)}
      style={withAccent(color, style)}
      aria-busy={loading || undefined}
      {...rest}
    />
  );
});

export interface PianoProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  /** Colours every key; a key's own `color` still wins. */
  color?: BtnOptions['color'];
  vertical?: boolean;
  block?: boolean;
}

/** A row of buttons fused into one bar. Give it an `aria-label`. */
export const Piano = forwardRef<HTMLDivElement, PianoProps>(function Piano(
  { color, vertical, block, className, style, role = 'group', ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role={role}
      className={cx(classes.piano({ color, vertical, block }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});
