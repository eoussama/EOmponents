<script setup lang="ts">
import { classes } from '@eomponents/core';

/** The content shown for the tab at the same position. */
</script>

<template>
  <div role="tabpanel" :class="classes.tabsPanel()"><slot /></div>
</template>
