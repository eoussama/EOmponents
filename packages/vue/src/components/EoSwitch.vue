<script setup lang="ts">
import { accentStyle, classes, type EoColor, type EoSize } from '@eomponents/core';

/** An on/off switch (`role="switch"`). The default slot is its label. Supports `v-model` (boolean). */
defineOptions({ inheritAttrs: false });

defineProps<{
  color?: EoColor;
  size?: EoSize;
}>();

const model = defineModel<boolean>({ default: false });
</script>

<template>
  <label :class="classes.check({ size })">
    <input
      v-bind="$attrs"
      v-model="model"
      type="checkbox"
      role="switch"
      :class="classes.switch({ color })"
      :style="accentStyle(color)"
    />
    <slot />
  </label>
</template>
