<script setup lang="ts">
import { accentStyle, classes, type EoColor } from '@eomponents/core';

/**
 * Collapsible content on native `<details>`. Bind with `v-model:open`; give
 * several the same `name` to make them mutually exclusive.
 */
defineProps<{
  /** The always-visible heading; use the `summary` slot for richer content. */
  summary?: string;
  color?: EoColor;
}>();

const open = defineModel<boolean>('open', { default: false });

function onToggle(event: Event): void {
  open.value = (event.target as HTMLDetailsElement).open;
}
</script>

<template>
  <details
    :open="open"
    :class="classes.disclosure({ color })"
    :style="accentStyle(color)"
    @toggle="onToggle"
  >
    <summary><slot name="summary">{{ summary }}</slot></summary>
    <div :class="classes.disclosureBody()"><slot /></div>
  </details>
</template>
