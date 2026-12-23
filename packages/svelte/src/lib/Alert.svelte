<!--
  @component
  A callout. Set `role="alert"` for urgent messages or `role="status"` for
  polite ones; leave it out for static content.
-->
<script lang="ts">
  import { classes, type AlertOptions } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'title'> &
    AlertOptions & {
      title?: string;
      children?: Snippet;
    };

  let { color, variant, title, class: className, style, children, ...rest }: Props = $props();
</script>

<div class={[classes.alert({ color, variant }), className]} style={css(color, style)} {...rest}>
  {#if title}
    <p class={classes.alertTitle()}>{title}</p>
  {/if}
  {@render children?.()}
</div>
