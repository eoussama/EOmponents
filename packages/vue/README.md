# @eomponents/vue

Vue bindings for [EOmponents](../../README.md), the vivid lightweight stylesheet.

```sh
npm install @eomponents/vue @eomponents/core
```

```vue
<script setup>
import "@eomponents/core/css";
import { EoButton, EoField } from "@eomponents/vue";
</script>

<template>
  <EoField v-model="email" label="Email" type="email" color="blue" />
  <EoButton color="blue" @click="save">Save</EoButton>
</template>
```

Requires Vue 3.5+. The components are thin wrappers over the markup and class names
of `@eomponents/core`, so they look and behave exactly like the plain HTML
version.

The guide for this package is `apps/docs/frameworks/vue.md`.

## Scripts

| | |
| --- | --- |
| `pnpm build` | Builds the package into `dist/`. |
| `pnpm test` | Runs the component tests. Build `@eomponents/core` first. |
| `pnpm typecheck` | Type-checks sources and tests. |
