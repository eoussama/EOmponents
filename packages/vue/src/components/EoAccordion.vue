<script setup lang="ts">
import { classes } from "@eoussama/eomponents";



/**
 * @description
 * Stacks disclosures with consistent spacing.
 */
</script>

<template>
  <div :class="classes.accordion()">
    <slot />
  </div>
</template>
