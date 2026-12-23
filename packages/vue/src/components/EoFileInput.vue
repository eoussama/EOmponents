<script setup lang="ts">
import { accentStyle, classes, type EoColor } from '@eomponents/core';

/** A file picker with a styled button. */
defineProps<{
  color?: EoColor;
}>();
</script>

<template>
  <input type="file" :class="classes.file({ color })" :style="accentStyle(color)" />
</template>
