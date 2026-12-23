<!--
  @component
  A native `<select>` dressed as a key. Supports `bind:value`.
  For a labelled one, use `<Field as="select">`.
-->
<script lang="ts">
  import { classes, type SelectOptions } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLSelectAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLSelectAttributes, 'color' | 'size' | 'value'> &
    SelectOptions & {
      value?: string;
      children?: Snippet;
    };

  let { color, size, block, value = $bindable(), class: className, style, children, ...rest }: Props = $props();
</script>

<select class={[classes.select({ color, size, block }), className]} style={css(color, style)} bind:value {...rest}>
  {@render children?.()}
</select>
