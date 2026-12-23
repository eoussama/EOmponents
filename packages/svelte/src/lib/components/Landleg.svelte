<!--
  @component
  The big landing banner.
-->
<script lang="ts">
  import type { ILandlegOptions } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLAttributes<HTMLElement>, "color" | "title">
    & ILandlegOptions & {
      title?: string;
      subtitle?: string;
      /**
       * @description
       * Buttons or links shown under the text.
       */
      actions?: Snippet;
      children?: Snippet;
    };

  const { color, size, gradient, align, title, subtitle, actions, class: className, style, children, ...rest }: TProps
    = $props();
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
