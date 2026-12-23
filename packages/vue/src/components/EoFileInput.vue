<script setup lang="ts">
import type { TEoColor } from "@eoussama/eomponents";

import { accentStyle, classes } from "@eoussama/eomponents";



/**
 * @description
 * A file picker with a styled button.
 */
defineProps<{
  color?: TEoColor;
}>();
</script>

<template>
  <input type="file" :class="classes.file({ color })" :style="accentStyle(color)">
</template>
