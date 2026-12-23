<!--
  @component
  A loading indicator.
-->
<script lang="ts">
  import { classes, type SpinnerOptions } from '@eomponents/core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'color'> &
    SpinnerOptions & {
      /** Announced by screen readers. */
      label?: string;
    };

  let { color, size, label = 'Loading', class: className, style, ...rest }: Props = $props();
</script>

<span
  role="status"
  aria-label={label}
  class={[classes.spinner({ color, size }), className]}
  style={css(color, style)}
  {...rest}
></span>
