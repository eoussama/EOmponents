import { classes, cx, syncRange, type EoColor, type SelectOptions } from '@eomponents/core';
import {
  forwardRef,
  useEffect,
  useRef,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
} from 'react';
import { withAccent } from './shared';

export interface RangeProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'type'> {
  color?: EoColor;
}

/** A slider whose track fills up to the thumb. */
export const Range = forwardRef<HTMLInputElement, RangeProps>(function Range(
  { color, className, style, onInput, ...rest },
  ref,
) {
  const local = useRef<HTMLInputElement | null>(null);

  // Runs after every render so controlled value / min / max changes are reflected.
  useEffect(() => {
    if (local.current) syncRange(local.current);
  });

  return (
    <input
      ref={(node) => {
        local.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      type="range"
      className={cx(classes.range({ color }), className)}
      style={withAccent(color, style)}
      onInput={(event) => {
        syncRange(event.currentTarget);
        onInput?.(event);
      }}
      {...rest}
    />
  );
});

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'color' | 'size'>,
    SelectOptions {}

/** A native `<select>` dressed as a key. For a labelled one, use `<Field as="select">`. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { color, size, block, className, style, ...rest },
  ref,
) {
  return (
    <select
      ref={ref}
      className={cx(classes.select({ color, size, block }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});

export interface FileInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'type'> {
  color?: EoColor;
}

/** A file picker with a styled button. */
export const FileInput = forwardRef<HTMLInputElement, FileInputProps>(function FileInput(
  { color, className, style, ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      type="file"
      className={cx(classes.file({ color }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});
