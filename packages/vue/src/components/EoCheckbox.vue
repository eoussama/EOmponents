<script setup lang="ts">
import type { TEoColor, TEoSize } from "@eoussama/eomponents";
import { accentStyle, classes } from "@eoussama/eomponents";
import { onMounted, useTemplateRef, watch } from "vue";



/**
 * @description
 * A checkbox. The default slot is its label. Supports `v-model` (boolean).
 */
defineOptions({ inheritAttrs: false });

const props = defineProps<{
  color?: TEoColor;
  size?: TEoSize;
  /**
   * @description
   * Shows the "mixed" state. Purely visual.
   */
  indeterminate?: boolean;
}>();

const model = defineModel<boolean>({ default: false });
const input = useTemplateRef<HTMLInputElement>("input");

function sync(): void {
  if (input.value) {
    input.value.indeterminate = Boolean(props.indeterminate);
  }
}

onMounted(sync);
watch(() => props.indeterminate, sync);
</script>

<template>
  <label :class="classes.check({ size })">
    <input
      ref="input"
      v-bind="$attrs"
      v-model="model"
      type="checkbox"
      :class="classes.checkbox({ color })"
      :style="accentStyle(color)"
    >
    <slot />
  </label>
</template>
