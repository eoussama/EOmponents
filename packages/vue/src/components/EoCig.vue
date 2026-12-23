<script setup lang="ts">
import { accentStyle, classes, type EoColor, type EoSize } from '@eomponents/core';

/** A small label, badge or tag. */
defineProps<{
  color?: EoColor;
  variant?: 'solid' | 'invert';
  size?: EoSize;
  round?: boolean;
}>();
</script>

<template>
  <span :class="classes.cig({ color, variant, size, round })" :style="accentStyle(color)">
    <slot />
  </span>
</template>
