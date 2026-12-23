<script setup lang="ts">
import type { TEoColor } from "@eoussama/eomponents";

import { accentStyle, classes } from "@eoussama/eomponents";



/**
 * @description
 * A row of buttons fused into one bar. Give it an `aria-label`.
 */
defineProps<{
  /**
   * @description
   * Colors every key; a key's own `color` still wins.
   */
  color?: TEoColor;
  vertical?: boolean;
  block?: boolean;
}>();
</script>

<template>
  <div role="group" :class="classes.piano({ color, vertical, block })" :style="accentStyle(color)">
    <slot />
  </div>
</template>
