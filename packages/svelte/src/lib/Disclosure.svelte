<!--
  @component
  Collapsible content on native `<details>`. Supports `bind:open`; give several
  the same `name` to make them mutually exclusive.
-->
<script lang="ts">
  import { classes, type EoColor } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLDetailsAttributes } from 'svelte/elements';
  import { css } from './shared.js';

  type Props = Omit<HTMLDetailsAttributes, 'color' | 'open'> & {
    /** The always-visible heading that toggles the content. */
    summary: string | Snippet;
    color?: EoColor;
    open?: boolean;
    children?: Snippet;
  };

  let { summary, color, open = $bindable(false), class: className, style, children, ...rest }: Props = $props();
</script>

<details class={[classes.disclosure({ color }), className]} style={css(color, style)} bind:open {...rest}>
  <summary>
    {#if typeof summary === 'string'}{summary}{:else}{@render summary()}{/if}
  </summary>
  <div class={classes.disclosureBody()}>{@render children?.()}</div>
</details>
