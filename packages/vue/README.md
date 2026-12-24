<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/eoussama/eomponents/blob/master/assets/logo-dark.png?raw=true">
    <img width="180" alt="EOmponents logo" src="https://github.com/eoussama/eomponents/blob/master/assets/logo.png?raw=true">
  </picture>
</p>

<p align="center">Vue bindings for <a href="https://eomponents.ouss.es">EOmponents</a>, the vivid lightweight stylesheet.</p>

<p align="center">
    <a href="https://github.com/eoussama/eomponents/blob/master/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/eoussama/eomponents" /></a>
    <a href="https://github.com/eoussama/eomponents/actions/workflows/ci.yml" target="_blank"><img alt="CI status" src="https://github.com/eoussama/eomponents/actions/workflows/ci.yml/badge.svg" /></a>
    <a href="https://www.npmjs.com/package/@eoussama/eomponents-vue" target="_blank"><img alt="npm version" src="https://img.shields.io/npm/v/%40eoussama%2Feomponents-vue" /></a>
</p>

## Description

Thin wrappers over the markup and class names of [`@eoussama/eomponents`](https://www.npmjs.com/package/@eoussama/eomponents), so they look and behave exactly like the plain HTML version. Requires Vue 3.5 or later.

## Installation

```bash
pnpm add @eoussama/eomponents-vue @eoussama/eomponents
```

Or with npm:

```bash
npm install @eoussama/eomponents-vue @eoussama/eomponents
```

## Usage

```vue
<script setup>
import "@eoussama/eomponents/css";
import { EoButton, EoField } from "@eoussama/eomponents-vue";
import { ref } from "vue";

const emit = defineEmits(["save"]);
const email = ref("");
</script>

<template>
  <EoField v-model="email" label="Email" type="email" color="blue" />
  <EoButton color="blue" @click="emit('save', email)">Save</EoButton>
</template>
```

Every component is in the [Vue guide](https://eomponents.ouss.es/frameworks/vue), its options are on the [component pages](https://eomponents.ouss.es/components/button), and you can [try it live](https://eomponents.ouss.es/examples/vue.html).

## License

[Apache-2.0](https://github.com/eoussama/eomponents/blob/master/LICENSE)
