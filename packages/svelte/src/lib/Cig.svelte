<!--
  @component
  A small label, badge or tag.
-->
<script lang="ts">
  import { classes, type CigOptions } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'color'> & CigOptions & { children?: Snippet };

  let { color, variant, size, round, class: className, style, children, ...rest }: Props = $props();
</script>

<span class={[classes.cig({ color, variant, size, round }), className]} style={css(color, style)} {...rest}>
  {@render children?.()}
</span>
