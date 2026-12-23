<!--
  @component
  The content shown for the tab at the same position.
-->
<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";



  type TProps = HTMLAttributes<HTMLDivElement> & { children?: Snippet };

  const { class: className, children, ...rest }: TProps = $props();
</script>

<div role="tabpanel" class={[classes.tabsPanel(), className]} {...rest}>
  {@render children?.()}
</div>
