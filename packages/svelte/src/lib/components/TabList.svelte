<!--
  @component
  The row of tabs. Give it an `aria-label`.
-->
<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";



  type TProps = HTMLAttributes<HTMLDivElement> & { children?: Snippet };

  const { class: className, children, ...rest }: TProps = $props();
</script>

<div role="tablist" class={[classes.tabsList(), className]} {...rest}>
  {@render children?.()}
</div>
