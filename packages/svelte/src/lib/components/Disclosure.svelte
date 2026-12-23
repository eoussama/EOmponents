<!--
  @component
  Collapsible content on native `<details>`. Supports `bind:open`; give several
  the same `name` to make them mutually exclusive.
-->
<script lang="ts">
  import type { TEoColor } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLDetailsAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLDetailsAttributes, "color" | "open"> & {
    /**
     * @description
     * The always-visible heading that toggles the content.
     */
    summary: string | Snippet;
    color?: TEoColor;
    open?: boolean;
    children?: Snippet;
  };

  let { summary, color, open = $bindable(false), class: className, style, children, ...rest }: TProps = $props();
</script>

<details class={[classes.disclosure({ color }), className]} style={css(color, style)} bind:open {...rest}>
  <summary>
    {#if typeof summary === "string"}{summary}{:else}{@render summary()}{/if}
  </summary>
  <div class={classes.disclosureBody()}>{@render children?.()}</div>
</details>
