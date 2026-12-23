<!--
  @component
  A row of buttons fused into one bar. Give it an `aria-label`.
-->
<script lang="ts">
  import { classes, type PianoOptions } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'color'> & PianoOptions & { children?: Snippet };

  let { color, vertical, block, class: className, style, children, ...rest }: Props = $props();
</script>

<div
  role="group"
  class={[classes.piano({ color, vertical, block }), className]}
  style={css(color, style)}
  {...rest}
>
  {@render children?.()}
</div>
