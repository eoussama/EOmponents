<script setup lang="ts" generic="T">
import { accentStyle, classes, type EoColor, type EoSize } from '@eomponents/core';

/** A radio button. The default slot is its label. `v-model` holds the selected `value`. */
defineOptions({ inheritAttrs: false });

defineProps<{
  /** The value this radio stands for. */
  value: T;
  color?: EoColor;
  size?: EoSize;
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
    />
    <slot />
  </label>
</template>
