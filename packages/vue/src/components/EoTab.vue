<script setup lang="ts">
import { classes } from "@eoussama/eomponents";



/**
 * @description
 * A single tab.
 */
</script>

<template>
  <button type="button" role="tab" :class="classes.tabsTab()">
    <slot />
  </button>
</template>
