<!--
  @component
  Stacks disclosures with consistent spacing.
-->
<script lang="ts">
  import { classes } from '@eomponents/core';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLDivElement> & { children?: Snippet };

  let { class: className, children, ...rest }: Props = $props();
</script>

<div class={[classes.accordion(), className]} {...rest}>
  {@render children?.()}
</div>
