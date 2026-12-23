import type { ForwardedRef, RefCallback, RefObject } from "react";
import { useCallback } from "react";



/**
 * @description
 * One ref for an element that both the component and its user need. It only
 * changes with the user's ref, so React does not detach it on every render.
 *
 * @param localRef - The component's own ref.
 * @param ref - The ref passed by the user, if any.
 * @returns The ref to put on the element.
 */
export function useMergedRef<T>(localRef: RefObject<T | null>, ref: ForwardedRef<T>): RefCallback<T> {
  return useCallback((node: T | null) => {
    localRef.current = node;

    if (typeof ref !== "function") {
      if (ref) {
        ref.current = node;
      }

      return;
    }

    const cleanup = (ref as RefCallback<T>)(node);

    // React 19 calls the returned function instead of the ref when it detaches.
    if (typeof cleanup === "function") {
      return () => {
        localRef.current = null;
        cleanup();
      };
    }
  }, [localRef, ref]);
}
