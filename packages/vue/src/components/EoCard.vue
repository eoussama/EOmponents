<script setup lang="ts">
import type { TEoColor, TEoHeadingLevel } from "@eoussama/eomponents";

import { accentStyle, classes, headingTag } from "@eoussama/eomponents";



/**
 * @description
 * A surface grouping related content, with optional `header` and `footer` slots.
 */
withDefaults(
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
    /**
     * @description
     * Level of the heading. Pick the one that follows the heading above the card.
     */
    level?: TEoHeadingLevel;
  }>(),
  { level: 3 },
);
</script>

<template>
  <article :class="classes.card({ color })" :style="accentStyle(color)">
    <component :is="headingTag(level)" v-if="title || $slots.header" :class="classes.cardHeader()">
      <slot name="header">
        {{ title }}
      </slot>
    </component>
    <div :class="classes.cardBody()">
      <slot />
    </div>
    <footer v-if="$slots.footer" :class="classes.cardFooter()">
      <slot name="footer" />
    </footer>
  </article>
</template>
