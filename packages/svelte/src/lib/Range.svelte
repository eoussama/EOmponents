<!--
  @component
  A slider whose track fills up to the thumb. Supports `bind:value`.
-->
<script lang="ts">
  import { classes, syncRange, type EoColor } from '@eomponents/core';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLInputAttributes, 'color' | 'type' | 'value'> & {
    color?: EoColor;
    value?: number;
  };

  let { color, value = $bindable(), class: className, style, ...rest }: Props = $props();
  let input: HTMLInputElement;

  $effect(() => {
    // Re-run whenever anything that moves the thumb changes.
    void [value, rest.min, rest.max];
    syncRange(input);
  });
</script>

<input
  bind:this={input}
  type="range"
  class={[classes.range({ color }), className]}
  style={css(color, style)}
  bind:value
  {...rest}
/>
