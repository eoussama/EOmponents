<script setup lang="ts">
import { accentStyle, classes, type EoColor } from '@eomponents/core';

/** A row of buttons fused into one bar. Give it an `aria-label`. */
defineProps<{
  /** Colours every key; a key's own `color` still wins. */
  color?: EoColor;
  vertical?: boolean;
  block?: boolean;
}>();
</script>

<template>
  <div role="group" :class="classes.piano({ color, vertical, block })" :style="accentStyle(color)">
    <slot />
  </div>
</template>
