import type { ITabsBehaviorOptions, ITabsController, ITabsOptions } from "@eoussama/eomponents";
import type { ButtonHTMLAttributes, HTMLAttributes } from "react";
import { classes, tabs as createTabs, cx } from "@eoussama/eomponents";
import { forwardRef, useEffect, useRef } from "react";
import { useMergedRef, withAccent } from "../helpers";


export interface ITabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "color" | "onChange">, ITabsOptions {
  /**
   * @description
   * Index of the selected tab (controlled).
   */
  value?: number;
  /**
   * @description
   * Index of the tab selected first (uncontrolled). Default `0`.
   */
  defaultValue?: number;
  /**
   * @description
   * Called with the index of the newly selected tab.
   */
  onChange?: (index: number) => void;
  /**
   * @description
   * `auto` selects on arrow keys; `manual` waits for Enter / Space. Default `auto`.
   */
  activation?: ITabsBehaviorOptions["activation"];
}

/**
 * @description
 * Accessible tabs. Compose with `TabList`, `Tab` and `TabPanel`; tabs and
 * panels are matched by order.
 *
 * @example
 * <Tabs>
 *   <TabList aria-label="Sections"><Tab>One</Tab><Tab>Two</Tab></TabList>
 *   <TabPanel>First</TabPanel>
 *   <TabPanel>Second</TabPanel>
 * </Tabs>
 */
export const Tabs = /* @__PURE__ */ forwardRef<HTMLDivElement, ITabsProps>((
  { value, defaultValue, onChange, activation, color, vertical, fill, className, style, ...rest },
  ref,
) => {
  const localRef = useRef<HTMLDivElement | null>(null);
  const mergedRef = useMergedRef(localRef, ref);
  const controllerRef = useRef<ITabsController | null>(null);
  const latestRef = useRef({ value, defaultValue, activation, onChange });

  latestRef.current = { value, defaultValue, activation, onChange };

  useEffect(() => {
    const element = localRef.current;

    if (!element) {
      return;
    }

    const instance = createTabs(element, {
      selected: latestRef.current.value ?? latestRef.current.defaultValue,
      get activation() {
        return latestRef.current.activation;
      },
      onChange: ({ index }) => {
        latestRef.current.onChange?.(index);

        // Controlled: if the parent did not accept the change, snap back.
        queueMicrotask(() => {
          const controlled = latestRef.current.value;

          if (controlled !== undefined && controlled !== instance.selected) {
            instance.select(controlled, { silent: true });
          }
        });
      },
    });

    controllerRef.current = instance;

    return () => {
      instance.destroy();
      controllerRef.current = null;
    };
  }, []);

  // After every render: pick up added / removed tabs and follow `value`.
  useEffect(() => {
    controllerRef.current?.refresh();
    if (value !== undefined) {
      controllerRef.current?.select(value, { silent: true });
    }
  });

  return (
    <div
      ref={mergedRef}
      className={cx(classes.tabs({ color, vertical, fill }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});

/**
 * @description
 * The row of tabs. Give it an `aria-label`.
 */
export const TabList = /* @__PURE__ */ forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => {
    return <div ref={ref} role="tablist" className={cx(classes.tabsList(), className)} {...rest} />;
  },
);

/**
 * @description
 * A single tab.
 */
export const Tab = /* @__PURE__ */ forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, type = "button", ...rest }, ref) => {
    return <button ref={ref} type={type} role="tab" className={cx(classes.tabsTab(), className)} {...rest} />;
  },
);

/**
 * @description
 * The content shown for the tab at the same position.
 */
export const TabPanel = /* @__PURE__ */ forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => {
    return <div ref={ref} role="tabpanel" className={cx(classes.tabsPanel(), className)} {...rest} />;
  },
);
