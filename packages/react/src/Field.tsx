import { classes, cx, type EoColor } from '@eomponents/core';
import {
  createElement,
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';
import { withAccent } from './shared';

type ControlElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export interface FieldProps extends Omit<InputHTMLAttributes<ControlElement>, 'color'> {
  /** The floating label. Required: it is the control's accessible name. */
  label: ReactNode;
  /** Helper text shown under the control. */
  hint?: ReactNode;
  /** Error message. Marks the control invalid and replaces the hint. */
  error?: ReactNode;
  color?: EoColor;
  /** Stretch to the container's width. */
  block?: boolean;
  /** Which control to render. `select` takes `<option>` children. */
  as?: 'input' | 'textarea' | 'select';
  /** Rows, for `as="textarea"`. */
  rows?: number;
}

/** A text control with a floating label, hint and error message. */
export const Field = forwardRef<ControlElement, FieldProps>(function Field(
  { label, hint, error, color, block, as = 'input', id, className, style, children, placeholder = ' ', ...rest },
  ref,
) {
  const generated = useId();
  const controlId = id ?? generated;
  const messageId = `${controlId}-message`;
  const message = error || hint;
  const describedBy = cx(rest['aria-describedby'], message ? messageId : null) || undefined;

  const control = createElement(
    as,
    {
      ...rest,
      ref: ref as Ref<never>,
      id: controlId,
      className: classes.fieldInput(),
      placeholder: as === 'select' ? undefined : placeholder,
      'aria-invalid': error ? true : rest['aria-invalid'],
      'aria-describedby': describedBy,
    },
    as === 'select' ? children : undefined,
  );

  return (
    <div
      className={cx(classes.field({ color, block, invalid: Boolean(error) }), className)}
      style={withAccent(color, style)}
    >
      <div className={classes.fieldBox()}>
        {control}
        <label className={classes.fieldLabel()} htmlFor={controlId}>
          {label}
        </label>
      </div>
      {message ? (
        <p id={messageId} className={error ? classes.fieldError() : classes.fieldHint()}>
          {message}
        </p>
      ) : null}
    </div>
  );
});
