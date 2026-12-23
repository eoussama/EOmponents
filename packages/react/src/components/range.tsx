import type { TEoColor } from "@eoussama/eomponents";
import type { InputHTMLAttributes } from "react";
import { classes, cx, syncRange } from "@eoussama/eomponents";
import { forwardRef, useEffect, useRef } from "react";
import { useMergedRef, withAccent } from "../helpers";



export interface IRangeProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "color" | "type"> {
  color?: TEoColor;
}

/**
 * @description
 * A slider whose track fills up to the thumb.
 */
export const Range = /* @__PURE__ */ forwardRef<HTMLInputElement, IRangeProps>((
  { color, className, style, onInput, ...rest },
  ref,
) => {
  const localRef = useRef<HTMLInputElement | null>(null);
  const mergedRef = useMergedRef(localRef, ref);

  // Runs after every render so controlled value / min / max changes are reflected.
  useEffect(() => {
    if (localRef.current) {
      syncRange(localRef.current);
    }
  });

  return (
    <input
      ref={mergedRef}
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
