<script setup lang="ts">
import { accentStyle, classes, type EoColor, type EoSize } from '@eomponents/core';
import { computed } from 'vue';

/**
 * A native `<select>` dressed as a key. Supports `v-model`.
 * For a labelled one, use `<EoField as="select">`.
 */
defineProps<{
  color?: EoColor;
  size?: EoSize;
  block?: boolean;
}>();

const model = defineModel<string>();
const value = computed(() => (model.value === undefined ? {} : { value: model.value }));

function onChange(event: Event): void {
  model.value = (event.target as HTMLSelectElement).value;
}
</script>

<template>
  <select
    v-bind="value"
    :class="classes.select({ color, size, block })"
    :style="accentStyle(color)"
    @change="onChange"
  >
    <slot />
  </select>
</template>
