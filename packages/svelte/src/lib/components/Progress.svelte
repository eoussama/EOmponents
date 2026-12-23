<!--
  @component
  A progress bar. Omit `value` for the indeterminate animation. Give it an
  `aria-label`.
-->
<script lang="ts">
  import type { TEoColor } from "@eoussama/eomponents";
  import type { HTMLProgressAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLProgressAttributes, "color"> & { color?: TEoColor };

  const { color, class: className, style, ...rest }: TProps = $props();
</script>

<progress class={[classes.progress({ color }), className]} style={css(color, style)} {...rest}></progress>
