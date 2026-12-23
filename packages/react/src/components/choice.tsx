import type { TEoColor, TEoSize } from "@eoussama/eomponents";
import type { InputHTMLAttributes } from "react";
import { classes, cx } from "@eoussama/eomponents";
import { forwardRef, useEffect, useRef } from "react";
import { useMergedRef, withAccent } from "../helpers";



export interface IChoiceProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "color" | "size" | "type"> {
  color?: TEoColor;
  size?: TEoSize;
}

export interface ICheckboxProps extends IChoiceProps {
  /**
   * @description
   * Shows the "mixed" state. Purely visual: `checked` is unaffected.
   */
  indeterminate?: boolean;
}

type TKind = "checkbox" | "radio" | "switch";

function build<P extends IChoiceProps & { indeterminate?: boolean }>(kind: TKind, displayName: string) {
  const Component = forwardRef<HTMLInputElement, P>((
    { color, size, indeterminate, className, style, children, ...rest },
    ref,
  ) => {
    const localRef = useRef<HTMLInputElement | null>(null);
    const mergedRef = useMergedRef(localRef, ref);

    useEffect(() => {
      if (kind === "checkbox" && localRef.current) {
        localRef.current.indeterminate = Boolean(indeterminate);
      }
    }, [indeterminate]);

    const input = (
      <input
        ref={mergedRef}
        type={kind === "radio" ? "radio" : "checkbox"}
        role={kind === "switch" ? "switch" : undefined}
        className={cx(classes[kind]({ color }), children ? null : className)}
        style={withAccent(color, children ? undefined : style)}
        {...rest}
      />
    );

    // Without a visible label the bare control is returned; name it with `aria-label`.
    if (!children) {
      return input;
    }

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

/**
 * @description
 * A checkbox. Children become its label.
 */
export const Checkbox = /* @__PURE__ */ build<ICheckboxProps>("checkbox", "Checkbox");

/**
 * @description
 * A radio button. Children become its label; group several with the same `name`.
 */
export const Radio = /* @__PURE__ */ build<IChoiceProps>("radio", "Radio");

/**
 * @description
 * An on/off switch (`role="switch"`). Children become its label.
 */
export const Switch = /* @__PURE__ */ build<IChoiceProps>("switch", "Switch");
