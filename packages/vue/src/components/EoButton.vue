<script setup lang="ts">
import { accentStyle, classes, type EoColor, type EoSize } from '@eomponents/core';

/**
 * A button with the EOmponents "key" look.
 * For links, style an anchor instead: `<a :class="classes.btn({ color: 'blue' })">`.
 */
withDefaults(
  defineProps<{
    color?: EoColor;
    variant?: 'solid' | 'invert' | 'ghost' | 'flat';
    size?: EoSize;
    /** Stretch to the container's width. */
    block?: boolean;
    /** Square, for a single icon. */
    icon?: boolean;
    /** Shows a spinner and blocks interaction while keeping the button's size. */
    loading?: boolean;
    type?: 'button' | 'submit' | 'reset';
  }>(),
  { type: 'button' },
);
</script>

<template>
  <button
    :type="type"
    :class="classes.btn({ color, variant, size, block, icon })"
    :style="accentStyle(color)"
    :aria-busy="loading || undefined"
  >
    <slot />
  </button>
</template>
