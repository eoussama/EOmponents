<!--
  @component
  A radio button. Children become its label. `bind:group` holds the selected
  `value`.
-->
<script lang="ts" generics="T">
  import type { TEoColor, TEoSize } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLInputAttributes, "color" | "size" | "type" | "value" | "group"> & {
    /**
     * @description
     * The value this radio stands for.
     */
    value: T;
    /**
     * @description
     * The selected value of the group.
     */
    group?: T;
    color?: TEoColor;
    size?: TEoSize;
    children?: Snippet;
  };

  let { value, group = $bindable(), color, size, class: className, style, children, ...rest }: TProps = $props();
</script>

<label class={[classes.check({ size }), className]} {style}>
  <input type="radio" class={classes.radio({ color })} style={css(color)} {value} bind:group {...rest} />
  {@render children?.()}
</label>
