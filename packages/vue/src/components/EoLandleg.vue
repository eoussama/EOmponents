<script setup lang="ts">
import type { ILandlegOptions, TEoColor, TEoHeadingLevel } from "@eoussama/eomponents";

import { accentStyle, classes, headingTag } from "@eoussama/eomponents";



/**
 * @description
 * The big landing banner.
 */
withDefaults(
  defineProps<{
    color?: TEoColor;
    size?: ILandlegOptions["size"];
    gradient?: ILandlegOptions["gradient"];
    align?: ILandlegOptions["align"];
    title?: string;
    /**
     * @description
     * Level of the title. Raise it when the page already has an `<h1>`.
     */
    level?: TEoHeadingLevel;
    subtitle?: string;
  }>(),
  { level: 1 },
);
</script>

<template>
  <header :class="classes.landleg({ color, size, gradient, align })" :style="accentStyle(color)">
    <component :is="headingTag(level)" v-if="title || $slots.title" :class="classes.landlegTitle()">
      <slot name="title">
        {{ title }}
      </slot>
    </component>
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
