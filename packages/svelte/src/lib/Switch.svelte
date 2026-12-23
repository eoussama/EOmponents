<!--
  @component
  An on/off switch (`role="switch"`). Children become its label. Supports
  `bind:checked`.
-->
<script lang="ts">
  import { classes, type EoColor, type EoSize } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLInputAttributes, 'color' | 'size' | 'type' | 'checked' | 'role'> & {
    color?: EoColor;
    size?: EoSize;
    checked?: boolean;
    children?: Snippet;
  };

  let { color, size, checked = $bindable(false), class: className, style, children, ...rest }: Props = $props();
</script>

<label class={[classes.check({ size }), className]}>
  <input
    type="checkbox"
    role="switch"
    class={classes.switch({ color })}
    style={css(color, style)}
    bind:checked
    {...rest}
  />
  {@render children?.()}
</label>
