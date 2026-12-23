<script setup lang="ts">
import type { TEoColor } from "@eoussama/eomponents";

import { accentStyle, classes } from "@eoussama/eomponents";



/**
 * @description
 * A progress bar. Omit `value` for the indeterminate animation. Give it an `aria-label`.
 */
defineProps<{
  color?: TEoColor;
}>();
</script>

<template>
  <progress :class="classes.progress({ color })" :style="accentStyle(color)" />
</template>
