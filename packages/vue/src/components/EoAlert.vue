<script setup lang="ts">
import { accentStyle, classes, type EoColor } from '@eomponents/core';

/**
 * A callout. Set `role="alert"` for urgent messages or `role="status"` for
 * polite ones; leave it out for static content.
 */
defineProps<{
  color?: EoColor;
  variant?: 'soft' | 'solid';
  title?: string;
}>();
</script>

<template>
  <div :class="classes.alert({ color, variant })" :style="accentStyle(color)">
    <p v-if="title || $slots.title" :class="classes.alertTitle()">
      <slot name="title">{{ title }}</slot>
    </p>
    <slot />
  </div>
</template>
