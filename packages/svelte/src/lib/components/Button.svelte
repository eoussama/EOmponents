<!--
  @component
  A button with the EOmponents "key" look.
  For links, style an anchor instead: `<a class={classes.btn({ color: 'blue' })}>`.
-->
<script lang="ts">
  import type { IBtnOptions } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLButtonAttributes, "color">
    & IBtnOptions & {
      /**
       * @description
       * Shows a spinner and blocks interaction while keeping the button's size.
       */
      loading?: boolean;
      children?: Snippet;
    };

  const {
    color,
    variant,
    size,
    block,
    icon,
    loading = false,
    class: className,
    style,
    type = "button",
    children,
    ...rest
  }: TProps = $props();
</script>

<button
  {type}
  class={[classes.btn({ color, variant, size, block, icon }), className]}
  style={css(color, style)}
  aria-busy={loading || undefined}
  {...rest}
>
  {@render children?.()}
</button>
