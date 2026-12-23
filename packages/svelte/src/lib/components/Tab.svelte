<!--
  @component
  A single tab.
-->
<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";



  type TProps = HTMLButtonAttributes & { children?: Snippet };

  const { class: className, type = "button", children, ...rest }: TProps = $props();
</script>

<button {type} role="tab" class={[classes.tabsTab(), className]} {...rest}>
  {@render children?.()}
</button>
