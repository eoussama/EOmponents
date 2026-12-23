<!--
  @component
  A small label, badge or tag.
-->
<script lang="ts">
  import type { ICigOptions } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLAttributes<HTMLSpanElement>, "color"> & ICigOptions & { children?: Snippet };

  const { color, variant, size, round, class: className, style, children, ...rest }: TProps = $props();
</script>

<span class={[classes.cig({ color, variant, size, round }), className]} style={css(color, style)} {...rest}>
  {@render children?.()}
</span>
