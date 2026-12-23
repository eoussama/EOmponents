<script setup lang="ts" generic="T">
import type { TEoColor, TEoSize } from "@eoussama/eomponents";

import { accentStyle, classes } from "@eoussama/eomponents";



/**
 * @description
 * A radio button. The default slot is its label. `v-model` holds the selected `value`.
 */
defineOptions({ inheritAttrs: false });

defineProps<{
  /**
   * @description
   * The value this radio stands for.
   */
  value: T;
  color?: TEoColor;
  size?: TEoSize;
}>();

const model = defineModel<T>();
</script>

<template>
  <label :class="classes.check({ size })">
    <input
      v-bind="$attrs"
      v-model="model"
      type="radio"
      :value="value"
      :class="classes.radio({ color })"
      :style="accentStyle(color)"
    >
    <slot />
  </label>
</template>
