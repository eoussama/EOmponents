<!--
  @component
  An on/off switch (`role="switch"`). Children become its label. Supports
  `bind:checked`.
-->
<script lang="ts">
  import type { TEoColor, TEoSize } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLInputAttributes, "color" | "size" | "type" | "checked" | "role"> & {
    color?: TEoColor;
    size?: TEoSize;
    checked?: boolean;
    children?: Snippet;
  };

  let { color, size, checked = $bindable(false), class: className, style, children, ...rest }: TProps = $props();
</script>

<label class={[classes.check({ size }), className]} {style}>
  <input
    type="checkbox"
    role="switch"
    class={classes.switch({ color })}
    style={css(color)}
    bind:checked
    {...rest}
  />
  {@render children?.()}
</label>
