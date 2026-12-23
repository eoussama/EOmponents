<!--
  @component
  A surface grouping related content, with optional `header` and `footer`
  snippets.
-->
<script lang="ts">
  import { classes, type EoColor } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLAttributes<HTMLElement>, 'color' | 'title'> & {
    /** Draws a coloured bar along the top edge. */
    color?: EoColor;
    /** Heading text; use the `header` snippet for richer content. */
    title?: string;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  };

  let { color, title, header, footer, class: className, style, children, ...rest }: Props = $props();
</script>

<article class={[classes.card({ color }), className]} style={css(color, style)} {...rest}>
  {#if header || title}
    <h3 class={classes.cardHeader()}>
      {#if header}{@render header()}{:else}{title}{/if}
    </h3>
  {/if}
  <div class={classes.cardBody()}>{@render children?.()}</div>
  {#if footer}
    <footer class={classes.cardFooter()}>{@render footer()}</footer>
  {/if}
</article>
