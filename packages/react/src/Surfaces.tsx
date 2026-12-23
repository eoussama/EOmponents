import {
  classes,
  cx,
  type AlertOptions,
  type EoColor,
  type LandlegOptions,
  type SpinnerOptions,
} from '@eomponents/core';
import {
  forwardRef,
  type HTMLAttributes,
  type ProgressHTMLAttributes,
  type ReactNode,
} from 'react';
import { withAccent } from './shared';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'title'>, AlertOptions {
  title?: ReactNode;
}

/**
 * A callout. Set `role="alert"` for urgent messages or `role="status"` for
 * polite ones; leave it out for static content.
 */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { color, variant, title, className, style, children, ...rest },
  ref,
) {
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

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'color'> {
  /** Draws a coloured bar along the top edge. */
  color?: EoColor;
}

/** A surface grouping related content. Compose with `CardHeader`, `CardBody`, `CardFooter`. */
export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { color, className, style, ...rest },
  ref,
) {
  return (
    <article
      ref={ref}
      className={cx(classes.card({ color }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});

export const CardHeader = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  function CardHeader({ className, ...rest }, ref) {
    return <h3 ref={ref} className={cx(classes.cardHeader(), className)} {...rest} />;
  },
);

export const CardBody = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function CardBody({ className, ...rest }, ref) {
    return <div ref={ref} className={cx(classes.cardBody(), className)} {...rest} />;
  },
);

export const CardFooter = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
  function CardFooter({ className, ...rest }, ref) {
    return <footer ref={ref} className={cx(classes.cardFooter(), className)} {...rest} />;
  },
);

export interface LandlegProps extends Omit<HTMLAttributes<HTMLElement>, 'color' | 'title'>, LandlegOptions {
  title?: ReactNode;
  subtitle?: ReactNode;
  /** Buttons or links shown under the text. */
  actions?: ReactNode;
}

/** The big landing banner. */
export const Landleg = forwardRef<HTMLElement, LandlegProps>(function Landleg(
  { color, size, gradient, align, title, subtitle, actions, className, style, children, ...rest },
  ref,
) {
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

export interface ProgressProps extends Omit<ProgressHTMLAttributes<HTMLProgressElement>, 'color'> {
  color?: EoColor;
}

/** A progress bar. Omit `value` for the indeterminate animation. Give it an `aria-label`. */
export const Progress = forwardRef<HTMLProgressElement, ProgressProps>(function Progress(
  { color, className, style, ...rest },
  ref,
) {
  return (
    <progress
      ref={ref}
      className={cx(classes.progress({ color }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color'>, SpinnerOptions {
  /** Announced by screen readers. Default "Loading". */
  label?: string;
}

/** A loading indicator. */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { color, size, label = 'Loading', className, style, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      role="status"
      aria-label={label}
      className={cx(classes.spinner({ color, size }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});
