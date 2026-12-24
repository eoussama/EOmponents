<!--
  @component
  A checkbox. Children become its label. Supports `bind:checked` and
  `bind:indeterminate`.
-->
<script lang="ts">
  import type { TEoColor, TEoSize } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLInputAttributes, "color" | "size" | "type" | "checked" | "indeterminate"> & {
    color?: TEoColor;
    size?: TEoSize;
    checked?: boolean;
    /**
     * @description
     * Shows the "mixed" state. Purely visual.
     */
    indeterminate?: boolean;
    children?: Snippet;
  };

  let {
    color,
    size,
    checked = $bindable(false),
    indeterminate = $bindable(false),
    class: className,
    style,
    children,
    ...rest
  }: TProps = $props();
</script>

<label class={[classes.check({ size }), className]} {style}>
  <input
    type="checkbox"
    class={classes.checkbox({ color })}
    style={css(color)}
    bind:checked
    bind:indeterminate
    {...rest}
  />
  {@render children?.()}
</label>
