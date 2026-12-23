import { classes, cx, type EoColor, type EoSize } from '@eomponents/core';
import { forwardRef, useEffect, useRef, type InputHTMLAttributes } from 'react';
import { withAccent } from './shared';

export interface ChoiceProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'type'> {
  color?: EoColor;
  size?: EoSize;
}

export interface CheckboxProps extends ChoiceProps {
  /** Shows the "mixed" state. Purely visual: `checked` is unaffected. */
  indeterminate?: boolean;
}

type Kind = 'checkbox' | 'radio' | 'switch';

function build<P extends ChoiceProps & { indeterminate?: boolean }>(kind: Kind, displayName: string) {
  const Component = forwardRef<HTMLInputElement, P>(function Choice(
    { color, size, indeterminate, className, style, children, ...rest },
    ref,
  ) {
    const local = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
      if (kind === 'checkbox' && local.current) local.current.indeterminate = Boolean(indeterminate);
    }, [indeterminate]);

    const input = (
      <input
        ref={(node) => {
          local.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        type={kind === 'radio' ? 'radio' : 'checkbox'}
        role={kind === 'switch' ? 'switch' : undefined}
        className={cx(classes[kind]({ color }), children ? null : className)}
        style={withAccent(color, children ? undefined : style)}
        {...rest}
      />
    );

    // Without a visible label the bare control is returned; name it with `aria-label`.
    if (!children) return input;

    return (
      <label className={cx(classes.check({ size }), className)} style={style}>
        {input}
        {children}
      </label>
    );
  });

  Component.displayName = displayName;
  return Component;
}

/** A checkbox. Children become its label. */
export const Checkbox = build<CheckboxProps>('checkbox', 'Checkbox');

/** A radio button. Children become its label; group several with the same `name`. */
export const Radio = build<ChoiceProps>('radio', 'Radio');

/** An on/off switch (`role="switch"`). Children become its label. */
export const Switch = build<ChoiceProps>('switch', 'Switch');
