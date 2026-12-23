<!--
  @component
  Stacks disclosures with consistent spacing.
-->
<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";



  type TProps = HTMLAttributes<HTMLDivElement> & { children?: Snippet };

  const { class: className, children, ...rest }: TProps = $props();
</script>

<div class={[classes.accordion(), className]} {...rest}>
  {@render children?.()}
</div>
