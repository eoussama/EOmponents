<!--
  @component
  A progress bar. Omit `value` for the indeterminate animation. Give it an
  `aria-label`.
-->
<script lang="ts">
  import { classes, type EoColor } from '@eomponents/core';
  import type { HTMLProgressAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLProgressAttributes, 'color'> & { color?: EoColor };

  let { color, class: className, style, ...rest }: Props = $props();
</script>

<progress class={[classes.progress({ color }), className]} style={css(color, style)} {...rest}></progress>
