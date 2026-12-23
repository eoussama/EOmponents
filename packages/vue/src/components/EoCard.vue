<script setup lang="ts">
import { accentStyle, classes, type EoColor } from '@eomponents/core';

/** A surface grouping related content, with optional `header` and `footer` slots. */
defineProps<{
  /** Draws a coloured bar along the top edge. */
  color?: EoColor;
  /** Heading text; use the `header` slot for richer content. */
  title?: string;
}>();
</script>

<template>
  <article :class="classes.card({ color })" :style="accentStyle(color)">
    <h3 v-if="title || $slots.header" :class="classes.cardHeader()">
      <slot name="header">{{ title }}</slot>
    </h3>
    <div :class="classes.cardBody()"><slot /></div>
    <footer v-if="$slots.footer" :class="classes.cardFooter()"><slot name="footer" /></footer>
  </article>
</template>
