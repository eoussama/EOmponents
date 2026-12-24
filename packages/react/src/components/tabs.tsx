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
  const latest = { value, defaultValue, activation, onChange };
  const latestRef = useRef(latest);

  latestRef.current = latest;

  useEffect(() => {
    const instance = createTabs(localRef.current!, {
      selected: latestRef.current.defaultValue,
      get activation() {
        return latestRef.current.activation;
      },
      onChange: ({ index }) => {
        latestRef.current.onChange?.(index);

        // Controlled: if the parent did not accept the change, snap back.
        queueMicrotask(() => instance.select(latestRef.current.value, { silent: true }));
      },
    });

    controllerRef.current = instance;

    return () => instance.destroy();
  }, []);

  // After every render: the tab to select may be a new one.
  useEffect(() => controllerRef.current!.select(value, { silent: true }));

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
