<script setup lang="ts">
import { accentStyle, classes, type EoColor, type EoSize } from '@eomponents/core';

/** A loading indicator. */
withDefaults(
  defineProps<{
    color?: EoColor;
    size?: EoSize;
    /** Announced by screen readers. */
    label?: string;
  }>(),
  { label: 'Loading' },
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
