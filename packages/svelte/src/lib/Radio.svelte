<!--
  @component
  A radio button. Children become its label. `bind:group` holds the selected
  `value`.
-->
<script lang="ts" generics="T">
  import { classes, type EoColor, type EoSize } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLInputAttributes, 'color' | 'size' | 'type' | 'value' | 'group'> & {
    /** The value this radio stands for. */
    value: T;
    /** The selected value of the group. */
    group?: T;
    color?: EoColor;
    size?: EoSize;
    children?: Snippet;
  };

  let { value, group = $bindable(), color, size, class: className, style, children, ...rest }: Props = $props();
</script>

<label class={[classes.check({ size }), className]}>
  <input type="radio" class={classes.radio({ color })} style={css(color, style)} {value} bind:group {...rest} />
  {@render children?.()}
</label>
