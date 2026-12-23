<script setup lang="ts">
import type { ILandlegOptions, TEoColor } from "@eoussama/eomponents";

import { accentStyle, classes } from "@eoussama/eomponents";



/**
 * @description
 * The big landing banner.
 */
defineProps<{
  color?: TEoColor;
  size?: ILandlegOptions["size"];
  gradient?: ILandlegOptions["gradient"];
  align?: ILandlegOptions["align"];
  title?: string;
  subtitle?: string;
}>();
</script>

<template>
  <header :class="classes.landleg({ color, size, gradient, align })" :style="accentStyle(color)">
    <h1 v-if="title || $slots.title" :class="classes.landlegTitle()">
      <slot name="title">
        {{ title }}
      </slot>
    </h1>
    <p v-if="subtitle || $slots.subtitle" :class="classes.landlegSubtitle()">
      <slot name="subtitle">
        {{ subtitle }}
      </slot>
    </p>
    <slot />
    <div v-if="$slots.actions" :class="classes.landlegActions()">
      <slot name="actions" />
    </div>
  </header>
</template>
