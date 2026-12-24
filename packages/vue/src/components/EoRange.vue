<script setup lang="ts">
import type { TEoColor } from "@eoussama/eomponents";
import { accentStyle, classes, syncRange } from "@eoussama/eomponents";
import { onMounted, onUpdated, useTemplateRef } from "vue";
import { valueOf } from "../helpers/index.js";



/**
 * @description
 * A slider whose track fills up to the thumb. Supports `v-model` (number).
 */
// Bound by hand, to set the type last: it is what puts the thumb in the middle of the limits.
defineOptions({ inheritAttrs: false });

defineProps<{
  color?: TEoColor;
}>();

const model = defineModel<number>();
const input = useTemplateRef<HTMLInputElement>("input");


function sync(): void {
  syncRange(input.value!);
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
    :class="classes.range({ color })"
    :style="accentStyle(color)"
    v-bind="{ ...$attrs, ...valueOf(model) }"
    type="range"
    @input="onInput"
  >
</template>
