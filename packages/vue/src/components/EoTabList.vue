<script setup lang="ts">
import { classes } from '@eomponents/core';

/** The row of tabs. Give it an `aria-label`. */
</script>

<template>
  <div role="tablist" :class="classes.tabsList()"><slot /></div>
</template>
