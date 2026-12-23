<script setup lang="ts">
import type { IAlertOptions, TEoColor } from "@eoussama/eomponents";

import { accentStyle, classes } from "@eoussama/eomponents";



/**
 * @description
 * A callout. Set `role="alert"` for urgent messages or `role="status"` for
 * polite ones; leave it out for static content.
 */
defineProps<{
  color?: TEoColor;
  variant?: IAlertOptions["variant"];
  title?: string;
}>();
</script>

<template>
  <div :class="classes.alert({ color, variant })" :style="accentStyle(color)">
    <p v-if="title || $slots.title" :class="classes.alertTitle()">
      <slot name="title">
        {{ title }}
      </slot>
    </p>
    <slot />
  </div>
</template>
