<!--
  @component
  A single tab.
-->
<script lang="ts">
  import { classes } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';

  type Props = HTMLButtonAttributes & { children?: Snippet };

  let { class: className, type = 'button', children, ...rest }: Props = $props();
</script>

<button {type} role="tab" class={[classes.tabsTab(), className]} {...rest}>
  {@render children?.()}
</button>
