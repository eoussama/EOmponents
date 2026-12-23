import {
  classes,
  cx,
  tabs as createTabs,
  type TabsController,
  type TabsOptions,
} from '@eomponents/core';
import {
  forwardRef,
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
} from 'react';
import { withAccent } from './shared';

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'onChange'>, TabsOptions {
  /** Index of the selected tab (controlled). */
  value?: number;
  /** Index of the tab selected first (uncontrolled). Default `0`. */
  defaultValue?: number;
  /** Called with the index of the newly selected tab. */
  onChange?: (index: number) => void;
  /** `auto` selects on arrow keys; `manual` waits for Enter / Space. Default `auto`. */
  activation?: 'auto' | 'manual';
}

/**
 * Accessible tabs. Compose with `TabList`, `Tab` and `TabPanel`; tabs and
 * panels are matched by order.
 *
 *   <Tabs>
 *     <TabList aria-label="Sections"><Tab>One</Tab><Tab>Two</Tab></TabList>
 *     <TabPanel>First</TabPanel>
 *     <TabPanel>Second</TabPanel>
 *   </Tabs>
 */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { value, defaultValue, onChange, activation, color, vertical, fill, className, style, ...rest },
  ref,
) {
  const local = useRef<HTMLDivElement | null>(null);
  const controller = useRef<TabsController | null>(null);
  const latest = useRef({ value, onChange });
  latest.current = { value, onChange };

  useEffect(() => {
    const element = local.current;
    if (!element) return;

    const instance = createTabs(element, {
      selected: latest.current.value ?? defaultValue,
      activation,
      onChange: ({ index }) => {
        latest.current.onChange?.(index);

        // Controlled: if the parent did not accept the change, snap back.
        queueMicrotask(() => {
          const controlled = latest.current.value;
          if (controlled !== undefined && controlled !== instance.selected) {
            instance.select(controlled, { silent: true });
          }
        });
      },
    });
    controller.current = instance;

    return () => {
      instance.destroy();
      controller.current = null;
    };
    // The behaviour is created once; later prop changes are applied below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activation]);

  // After every render: pick up added / removed tabs and follow `value`.
  useEffect(() => {
    controller.current?.refresh();
    if (value !== undefined) controller.current?.select(value, { silent: true });
  });

  return (
    <div
      ref={(node) => {
        local.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={cx(classes.tabs({ color, vertical, fill }), className)}
      style={withAccent(color, style)}
      {...rest}
    />
  );
});

/** The row of tabs. Give it an `aria-label`. */
export const TabList = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function TabList({ className, ...rest }, ref) {
    return <div ref={ref} role="tablist" className={cx(classes.tabsList(), className)} {...rest} />;
  },
);

/** A single tab. */
export const Tab = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  function Tab({ className, type = 'button', ...rest }, ref) {
    return <button ref={ref} type={type} role="tab" className={cx(classes.tabsTab(), className)} {...rest} />;
  },
);

/** The content shown for the tab at the same position. */
export const TabPanel = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function TabPanel({ className, ...rest }, ref) {
    return <div ref={ref} role="tabpanel" className={cx(classes.tabsPanel(), className)} {...rest} />;
  },
);
