<!--
  @component
  A file picker with a styled button. Supports `bind:files`.
-->
<script lang="ts">
  import type { TEoColor } from "@eoussama/eomponents";
  import type { HTMLInputAttributes } from "svelte/elements";
  import { classes } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLInputAttributes, "color" | "type" | "files"> & {
    color?: TEoColor;
    files?: FileList | null;
  };

  let { color, files = $bindable(), class: className, style, ...rest }: TProps = $props();
</script>

<input type="file" class={[classes.file({ color }), className]} style={css(color, style)} bind:files {...rest} />
