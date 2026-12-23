<script setup lang="ts">
import { accentStyle, classes, type EoColor } from '@eomponents/core';

/** A progress bar. Omit `value` for the indeterminate animation. Give it an `aria-label`. */
defineProps<{
  color?: EoColor;
}>();
</script>

<template>
  <progress :class="classes.progress({ color })" :style="accentStyle(color)" />
</template>
