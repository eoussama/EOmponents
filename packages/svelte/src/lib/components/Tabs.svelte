<!--
  @component
  Accessible tabs. Compose with `TabList`, `Tab` and `TabPanel`; tabs and panels
  are matched by order. `bind:value` holds the selected index.
-->
<script lang="ts">
  import type { ITabsBehaviorOptions, ITabsController, ITabsOptions } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes, tabs as createTabs } from "@eoussama/eomponents";
  import { tick } from "svelte";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLAttributes<HTMLDivElement>, "color" | "onchange">
    & ITabsOptions & {
      /**
       * @description
       * Index of the selected tab.
       */
      value?: number;
      /**
       * @description
       * `auto` selects on arrow keys; `manual` waits for Enter / Space.
       */
      activation?: ITabsBehaviorOptions["activation"];
      /**
       * @description
       * Called with the index of the newly selected tab.
       */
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
  }: TProps = $props();

  let root: HTMLDivElement;
  let controller: ITabsController;

  $effect(() => {
    controller = createTabs(root, {
      get activation() {
        return activation;
      },
      onChange: ({ index }) => {
        value = index;
        onchange?.(index);

        // Controlled: if the parent did not accept the change, snap back.
        void tick().then(() => controller.select(value, { silent: true }));
      },
    });

    return () => controller.destroy();
  });

  // Selects the first tab too, once the behavior is there.
  $effect(() => controller.select(value, { silent: true }));
</script>

<div bind:this={root} class={[classes.tabs({ color, vertical, fill }), className]} style={css(color, style)} {...rest}>
  {@render children?.()}
</div>
