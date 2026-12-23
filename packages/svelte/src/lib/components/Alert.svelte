<!--
  @component
  A callout. Set `role="alert"` for urgent messages or `role="status"` for
  polite ones; leave it out for static content.
-->
<script lang="ts">
  import type { IAlertOptions } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLAttributes<HTMLDivElement>, "color" | "title">
    & IAlertOptions & {
      title?: string;
      children?: Snippet;
    };

  const { color, variant, title, class: className, style, children, ...rest }: TProps = $props();
</script>

<div class={[classes.alert({ color, variant }), className]} style={css(color, style)} {...rest}>
  {#if title}
    <p class={classes.alertTitle()}>{title}</p>
  {/if}
  {@render children?.()}
</div>
