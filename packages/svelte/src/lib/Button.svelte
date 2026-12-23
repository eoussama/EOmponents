<!--
  @component
  A button with the EOmponents "key" look.
  For links, style an anchor instead: `<a class={classes.btn({ color: 'blue' })}>`.
-->
<script lang="ts">
  import { classes, type BtnOptions } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLButtonAttributes, 'color'> &
    BtnOptions & {
      /** Shows a spinner and blocks interaction while keeping the button's size. */
      loading?: boolean;
      children?: Snippet;
    };

  let {
    color,
    variant,
    size,
    block,
    icon,
    loading = false,
    class: className,
    style,
    type = 'button',
    children,
    ...rest
  }: Props = $props();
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
