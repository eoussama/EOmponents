<!--
  @component
  A surface grouping related content, with optional `header` and `footer`
  snippets.
-->
<script lang="ts">
  import type { TEoColor } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLAttributes<HTMLElement>, "color" | "title"> & {
    /**
     * @description
     * Draws a colored bar along the top edge.
     */
    color?: TEoColor;
    /**
     * @description
     * Heading text; use the `header` snippet for richer content.
     */
    title?: string;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  };

  const { color, title, header, footer, class: className, style, children, ...rest }: TProps = $props();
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
