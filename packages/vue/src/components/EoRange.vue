<script setup lang="ts">
import type { TEoColor } from "@eoussama/eomponents";
import { accentStyle, classes, syncRange } from "@eoussama/eomponents";
import { computed, onMounted, onUpdated, useTemplateRef } from "vue";



/**
 * @description
 * A slider whose track fills up to the thumb. Supports `v-model` (number).
 */
defineProps<{
  color?: TEoColor;
}>();

const model = defineModel<number>();
const input = useTemplateRef<HTMLInputElement>("input");
const value = computed(() => (model.value === undefined ? {} : { value: model.value }));

function sync(): void {
  if (input.value) {
    syncRange(input.value);
  }
}

function onInput(event: Event): void {
  model.value = Number((event.target as HTMLInputElement).value);
  sync();
}

onMounted(sync);
onUpdated(sync);
</script>

<template>
  <input
    ref="input"
    v-bind="value"
    type="range"
    :class="classes.range({ color })"
    :style="accentStyle(color)"
    @input="onInput"
  >
</template>
