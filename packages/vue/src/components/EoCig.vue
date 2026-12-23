<script setup lang="ts">
import type { ICigOptions, TEoColor, TEoSize } from "@eoussama/eomponents";

import { accentStyle, classes } from "@eoussama/eomponents";



/**
 * @description
 * A small label, badge or tag.
 */
defineProps<{
  color?: TEoColor;
  variant?: ICigOptions["variant"];
  size?: TEoSize;
  round?: boolean;
}>();
</script>

<template>
  <span :class="classes.cig({ color, variant, size, round })" :style="accentStyle(color)">
    <slot />
  </span>
</template>
