<script setup lang="ts">
import type { IBtnOptions, TEoColor, TEoSize } from "@eoussama/eomponents";

import { accentStyle, classes } from "@eoussama/eomponents";



/**
 * @description
 * A button with the EOmponents "key" look.
 * For links, style an anchor instead: `<a :class="classes.btn({ color: 'blue' })">`.
 */
withDefaults(
  defineProps<{
    color?: TEoColor;
    variant?: IBtnOptions["variant"];
    size?: TEoSize;
    /**
     * @description
     * Stretch to the container's width.
     */
    block?: boolean;
    /**
     * @description
     * Square, for a single icon.
     */
    icon?: boolean;
    /**
     * @description
     * Shows a spinner and blocks interaction while keeping the button's size.
     */
    loading?: boolean;
    type?: "button" | "submit" | "reset";
  }>(),
  { type: "button" },
);
</script>

<template>
  <button
    :type="type"
    :class="classes.btn({ color, variant, size, block, icon })"
    :style="accentStyle(color)"
    :aria-busy="loading || undefined"
  >
    <slot />
  </button>
</template>
