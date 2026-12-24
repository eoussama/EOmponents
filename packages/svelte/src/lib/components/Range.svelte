<!--
  @component
  A slider whose track fills up to the thumb. Supports `bind:value`.
-->
<script lang="ts">
  import type { TEoColor } from "@eoussama/eomponents";
  import type { HTMLInputAttributes } from "svelte/elements";
  import { classes, syncRange } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLInputAttributes, "color" | "type" | "value"> & {
    color?: TEoColor;
    value?: number;
  };

  let { color, value = $bindable(), class: className, style, ...rest }: TProps = $props();
  let input: HTMLInputElement;

  $effect(() => {
    // Re-run whenever anything that moves the thumb changes.
    void [value, rest.min, rest.max];
    syncRange(input);
  });
</script>

<!-- The type comes last: it is what puts the thumb in the middle of the limits. -->
<input
  bind:this={input}
  {...rest}
  type="range"
  class={[classes.range({ color }), className]}
  style={css(color, style)}
  bind:value
/>
