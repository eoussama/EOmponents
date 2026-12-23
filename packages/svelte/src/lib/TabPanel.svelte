<!--
  @component
  The content shown for the tab at the same position.
-->
<script lang="ts">
  import { classes } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLDivElement> & { children?: Snippet };

  let { class: className, children, ...rest }: Props = $props();
</script>

<div role="tabpanel" class={[classes.tabsPanel(), className]} {...rest}>
  {@render children?.()}
</div>
