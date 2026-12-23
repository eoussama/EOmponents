<!--
  @component
  A button with the EOmponents "key" look.
  For links, style an anchor instead: `<a class={classes.btn({ color: 'blue' })}>`.
-->
<script lang="ts">
  import type { IBtnOptions } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import { blockClick, classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLButtonAttributes, "color">
    & IBtnOptions & {
      /**
       * @description
       * Shows a spinner and ignores clicks, while keeping the button's size and focus.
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
    onclickcapture,
    children,
    ...rest
  }: TProps = $props();
</script>

<button
  {type}
  class={[classes.btn({ color, variant, size, block, icon }), className]}
  style={css(color, style)}
  aria-busy={loading || undefined}
  aria-disabled={loading || undefined}
  onclickcapture={loading ? blockClick : onclickcapture}
  {...rest}
>
  {@render children?.()}
</button>
