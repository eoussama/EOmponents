<!--
  @component
  A surface grouping related content, with optional `header` and `footer`
  snippets.
-->
<script lang="ts">
  import type { TEoColor, TEoHeadingLevel } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes, headingTag } from "@eoussama/eomponents";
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
    /**
     * @description
     * Level of the heading, 3 by default. Pick the one that follows the heading above the card.
     */
    level?: TEoHeadingLevel;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  };

  const { color, title, level = 3, header, footer, class: className, style, children, ...rest }: TProps = $props();
</script>

<article class={[classes.card({ color }), className]} style={css(color, style)} {...rest}>
  {#if header || title}
    <svelte:element this={headingTag(level)} class={classes.cardHeader()}>
      {#if header}{@render header()}{:else}{title}{/if}
    </svelte:element>
  {/if}
  <div class={classes.cardBody()}>{@render children?.()}</div>
  {#if footer}
    <footer class={classes.cardFooter()}>{@render footer()}</footer>
  {/if}
</article>
