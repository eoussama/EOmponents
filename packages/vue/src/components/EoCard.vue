<script setup lang="ts">
import type { TEoColor } from "@eoussama/eomponents";

import { accentStyle, classes } from "@eoussama/eomponents";



/**
 * @description
 * A surface grouping related content, with optional `header` and `footer` slots.
 */
defineProps<{
  /**
   * @description
   * Draws a colored bar along the top edge.
   */
  color?: TEoColor;
  /**
   * @description
   * Heading text; use the `header` slot for richer content.
   */
  title?: string;
}>();
</script>

<template>
  <article :class="classes.card({ color })" :style="accentStyle(color)">
    <h3 v-if="title || $slots.header" :class="classes.cardHeader()">
      <slot name="header">
        {{ title }}
      </slot>
    </h3>
    <div :class="classes.cardBody()">
      <slot />
    </div>
    <footer v-if="$slots.footer" :class="classes.cardFooter()">
      <slot name="footer" />
    </footer>
  </article>
</template>
