<!--
  @component
  A file picker with a styled button. Supports `bind:files`.
-->
<script lang="ts">
  import { classes, type EoColor } from '@eomponents/core';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLInputAttributes, 'color' | 'type' | 'files'> & {
    color?: EoColor;
    files?: FileList | null;
  };

  let { color, files = $bindable(), class: className, style, ...rest }: Props = $props();
</script>

<input type="file" class={[classes.file({ color }), className]} style={css(color, style)} bind:files {...rest} />
