<script setup lang="ts">
import { accentStyle, classes, syncRange, type EoColor } from '@eomponents/core';
import { computed, onMounted, onUpdated, useTemplateRef } from 'vue';

/** A slider whose track fills up to the thumb. Supports `v-model` (number). */
defineProps<{
  color?: EoColor;
}>();

const model = defineModel<number>();
const input = useTemplateRef<HTMLInputElement>('input');
const value = computed(() => (model.value === undefined ? {} : { value: model.value }));

const sync = (): void => {
  if (input.value) syncRange(input.value);
};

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
  />
</template>
