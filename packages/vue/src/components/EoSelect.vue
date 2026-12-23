<script setup lang="ts">
import type { TEoColor, TEoSize } from "@eoussama/eomponents";
import { accentStyle, classes } from "@eoussama/eomponents";
import { computed } from "vue";



/**
 * @description
 * A native `<select>` dressed as a key. Supports `v-model`.
 * For a labeled one, use `<EoField as="select">`.
 */
defineProps<{
  color?: TEoColor;
  size?: TEoSize;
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
