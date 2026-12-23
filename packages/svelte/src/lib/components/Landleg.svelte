<!--
  @component
  The big landing banner.
-->
<script lang="ts">
  import type { ILandlegOptions, TEoHeadingLevel } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes, headingTag } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLAttributes<HTMLElement>, "color" | "title">
    & ILandlegOptions & {
      title?: string;
      /**
       * @description
       * Level of the title, 1 by default. Raise it when the page already has an `<h1>`.
       */
      level?: TEoHeadingLevel;
      subtitle?: string;
      /**
       * @description
       * Buttons or links shown under the text.
       */
      actions?: Snippet;
      children?: Snippet;
    };

  const {
    color,
    size,
    gradient,
    align,
    title,
    level = 1,
    subtitle,
    actions,
    class: className,
    style,
    children,
    ...rest
  }: TProps = $props();
</script>

<header class={[classes.landleg({ color, size, gradient, align }), className]} style={css(color, style)} {...rest}>
  {#if title}
    <svelte:element this={headingTag(level)} class={classes.landlegTitle()}>{title}</svelte:element>
  {/if}
  {#if subtitle}
    <p class={classes.landlegSubtitle()}>{subtitle}</p>
  {/if}
  {@render children?.()}
  {#if actions}
    <div class={classes.landlegActions()}>{@render actions()}</div>
  {/if}
</header>
