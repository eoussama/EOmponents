<!--
  @component
  Accessible tabs. Compose with `TabList`, `Tab` and `TabPanel`; tabs and panels
  are matched by order. `bind:value` holds the selected index.
-->
<script lang="ts">
  import { classes, tabs as createTabs, type TabsController, type TabsOptions } from '@eomponents/core';
  import { tick, untrack, type Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'onchange'> &
    TabsOptions & {
      /** Index of the selected tab. */
      value?: number;
      /** `auto` selects on arrow keys; `manual` waits for Enter / Space. */
      activation?: 'auto' | 'manual';
      /** Called with the index of the newly selected tab. */
      onchange?: (index: number) => void;
      children?: Snippet;
    };

  let {
    value = $bindable(0),
    activation,
    onchange,
    color,
    vertical,
    fill,
    class: className,
    style,
    children,
    ...rest
  }: Props = $props();

  let root: HTMLDivElement;
  let controller: TabsController | undefined;

  $effect(() => {
    const instance = createTabs(root, {
      selected: untrack(() => value),
      activation,
      onChange: ({ index }) => {
        value = index;
        onchange?.(index);

        // Controlled: if the parent did not accept the change, snap back.
        void tick().then(() => {
          if (value !== instance.selected) instance.select(value, { silent: true });
        });
      },
    });
    controller = instance;

    return () => {
      instance.destroy();
      controller = undefined;
    };
  });

  $effect(() => {
    controller?.select(value, { silent: true });
  });
</script>

<div bind:this={root} class={[classes.tabs({ color, vertical, fill }), className]} style={css(color, style)} {...rest}>
  {@render children?.()}
</div>
