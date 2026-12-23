<!--
  @component
  A row of buttons fused into one bar. Give it an `aria-label`.
-->
<script lang="ts">
  import type { IPianoOptions } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLAttributes<HTMLDivElement>, "color"> & IPianoOptions & { children?: Snippet };

  const { color, vertical, block, class: className, style, children, ...rest }: TProps = $props();
</script>

<div
  role="group"
  class={[classes.piano({ color, vertical, block }), className]}
  style={css(color, style)}
  {...rest}
>
  {@render children?.()}
</div>
