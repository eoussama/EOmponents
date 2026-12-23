<!--
  @component
  The big landing banner.
-->
<script lang="ts">
  import { classes, type LandlegOptions } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLAttributes<HTMLElement>, 'color' | 'title'> &
    LandlegOptions & {
      title?: string;
      subtitle?: string;
      /** Buttons or links shown under the text. */
      actions?: Snippet;
      children?: Snippet;
    };

  let { color, size, gradient, align, title, subtitle, actions, class: className, style, children, ...rest }: Props =
    $props();
</script>

<header class={[classes.landleg({ color, size, gradient, align }), className]} style={css(color, style)} {...rest}>
  {#if title}
    <h1 class={classes.landlegTitle()}>{title}</h1>
  {/if}
  {#if subtitle}
    <p class={classes.landlegSubtitle()}>{subtitle}</p>
  {/if}
  {@render children?.()}
  {#if actions}
    <div class={classes.landlegActions()}>{@render actions()}</div>
  {/if}
</header>
