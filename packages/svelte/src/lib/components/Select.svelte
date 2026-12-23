<!--
  @component
  A native `<select>` dressed as a key. Supports `bind:value`.
  For a labeled one, use `<Field as="select">`.
-->
<script lang="ts">
  import type { ISelectOptions } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLSelectAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLSelectAttributes, "color" | "size" | "value">
    & ISelectOptions & {
      value?: string;
      children?: Snippet;
    };

  let { color, size, block, value = $bindable(), class: className, style, children, ...rest }: TProps = $props();
</script>

<select class={[classes.select({ color, size, block }), className]} style={css(color, style)} bind:value {...rest}>
  {@render children?.()}
</select>
