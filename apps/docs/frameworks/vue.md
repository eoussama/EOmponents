# Vue

```sh
npm install @eoussama/eomponents-vue @eoussama/eomponents
```

```vue
<script setup lang="ts">
import '@eoussama/eomponents/css';
import { EoButton, EoField } from '@eoussama/eomponents-vue';
import { ref } from 'vue';

const email = ref('');
</script>

<template>
  <form>
    <EoField v-model="email" label="Email" type="email" color="blue" />
    <EoButton color="blue" type="submit">Sign in</EoButton>
  </form>
</template>
```

Requires Vue 3.5 or newer.

## Global registration

Prefer not to import each component? Register them all:

```ts
import { EOmponents } from "@eoussama/eomponents-vue";
import { createApp } from "vue";
import App from "./App.vue";



createApp(App).use(EOmponents).mount("#app");
```

Individual imports tree-shake better.

## Conventions

- **`v-model` everywhere it makes sense**, see the table below.
- **Attributes fall through** to the element that matters: the control inside a
  field, checkbox, radio or switch, the root element elsewhere. `name`, `disabled`,
  `aria-*`, `class` and listeners all land there.
- **`color`** takes a palette name (a class) or any CSS color (`--eo-accent`).
- **`EoButton` defaults to `type="button"`.**

## Components

| Component | Binding | Slots |
| --- | --- | --- |
| `EoButton`, `EoPiano` | | default |
| `EoCig` | | default |
| `EoField` | `v-model` | default (options, for `as="select"`) |
| `EoCheckbox`, `EoSwitch` | `v-model` (boolean) | default (label) |
| `EoRadio` | `v-model` + `value` | default (label) |
| `EoRange` | `v-model` (number) | |
| `EoSelect` | `v-model` | default (options) |
| `EoFileInput` | | |
| `EoAlert` | | default, `title` |
| `EoCard` | | default, `header`, `footer` |
| `EoLandleg` | | default, `title`, `subtitle`, `actions` |
| `EoDialog` | `v-model:open`, `@close` | default, `title`, `footer` |
| `EoDisclosure`, `EoAccordion` | `v-model:open` | default, `summary` |
| `EoTabs`, `EoTabList`, `EoTab`, `EoTabPanel` | `v-model` (index) | default |
| `EoProgress`, `EoSpinner` | | |

`EoCheckbox` also takes `indeterminate`. The page of each component lists its options,
such as `color`, `variant` and `size`, starting with
[Button](/components/button#reference).

## Links that look like buttons

```vue
<script setup>
import { classes } from '@eoussama/eomponents-vue';
</script>

<template>
  <RouterLink :class="classes.btn({ color: 'blue', size: 'lg' })" to="/docs">Read the docs</RouterLink>
</template>
```

## Theme

```vue
<script setup>
import { EoButton, useTheme } from '@eoussama/eomponents-vue';

const { resolved, toggle } = useTheme();
</script>

<template>
  <EoButton @click="toggle">{{ resolved === 'dark' ? 'Light' : 'Dark' }} mode</EoButton>
</template>
```

`useTheme()` returns `{ theme, resolved, setTheme, toggle }`; `theme` and
`resolved` are read-only refs.

## Runtime configuration

```ts
import { configure } from "@eoussama/eomponents-vue";



configure({ theme: "auto", tokens: { radius: "8px" } });
```

Also re-exported: `getTheme`, `setTheme`, `toggleTheme`, `rememberTheme`, `setToken`,
`setColor`, `setPrefix`, `classes`, `cx`.

## Nuxt

Add the stylesheet to `css` in `nuxt.config`, and call `configure()` or
`rememberTheme()` from a client-only plugin: without a `document` they change nothing.
If you changed `$prefix`, call `setPrefix()` in a plugin that runs on both sides.
