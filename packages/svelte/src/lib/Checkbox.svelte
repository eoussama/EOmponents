<!--
  @component
  A checkbox. Children become its label. Supports `bind:checked` and
  `bind:indeterminate`.
-->
<script lang="ts">
  import { classes, type EoColor, type EoSize } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLInputAttributes, 'color' | 'size' | 'type' | 'checked' | 'indeterminate'> & {
    color?: EoColor;
    size?: EoSize;
    checked?: boolean;
    /** Shows the "mixed" state. Purely visual. */
    indeterminate?: boolean;
    children?: Snippet;
  };

  let {
    color,
    size,
    checked = $bindable(false),
    indeterminate = $bindable(false),
    class: className,
    style,
    children,
    ...rest
  }: Props = $props();
</script>

<label class={[classes.check({ size }), className]}>
  <input
    type="checkbox"
    class={classes.checkbox({ color })}
    style={css(color, style)}
    bind:checked
    bind:indeterminate
    {...rest}
  />
  {@render children?.()}
</label>
