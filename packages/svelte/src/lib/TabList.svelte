<!--
  @component
  The row of tabs. Give it an `aria-label`.
-->
<script lang="ts">
  import { classes } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLDivElement> & { children?: Snippet };

  let { class: className, children, ...rest }: Props = $props();
</script>

<div role="tablist" class={[classes.tabsList(), className]} {...rest}>
  {@render children?.()}
</div>
