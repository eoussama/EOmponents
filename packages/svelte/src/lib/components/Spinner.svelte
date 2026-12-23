<!--
  @component
  A loading indicator.
-->
<script lang="ts">
  import type { ISpinnerOptions } from "@eoussama/eomponents";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLAttributes<HTMLSpanElement>, "color">
    & ISpinnerOptions & {
      /**
       * @description
       * Announced by screen readers.
       */
      label?: string;
    };

  const { color, size, label = "Loading", class: className, style, ...rest }: TProps = $props();
</script>

<span
  role="status"
  aria-label={label}
  class={[classes.spinner({ color, size }), className]}
  style={css(color, style)}
  {...rest}
></span>
