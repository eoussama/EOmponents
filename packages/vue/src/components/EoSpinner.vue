<script setup lang="ts">
import type { TEoColor, TEoSize } from "@eoussama/eomponents";

import { accentStyle, classes } from "@eoussama/eomponents";



/**
 * @description
 * A loading indicator.
 */
withDefaults(
  defineProps<{
    color?: TEoColor;
    size?: TEoSize;
    /**
     * @description
     * Announced by screen readers.
     */
    label?: string;
  }>(),
  { label: "Loading" },
);
</script>

<template>
  <span
    role="status"
    :aria-label="label"
    :class="classes.spinner({ color, size })"
    :style="accentStyle(color)"
  />
</template>
