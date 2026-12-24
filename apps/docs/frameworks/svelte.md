# Svelte

```sh
npm install @eoussama/eomponents-svelte @eoussama/eomponents
```

```svelte
<script lang="ts">
  import '@eoussama/eomponents/css';
  import { Button, Field } from '@eoussama/eomponents-svelte';

  let email = $state('');
</script>

<form>
  <Field bind:value={email} label="Email" type="email" color="blue" />
  <Button color="blue" type="submit">Sign in</Button>
</form>
```

Requires Svelte 5.20 or newer. The components are written with runes and
snippets.

## Conventions

- **`bind:` where it makes sense**, see the table below.
- **Attributes pass through** to the element that matters, including event
  handlers (`onclick`, `oninput`…). `class` and `style` go to the outermost element,
  which on a field, checkbox, radio or switch is the one around the control.
- **`color`** takes a palette name (a class) or any CSS color (`--eo-accent`).
- **`Button` defaults to `type="button"`.**
- **Named content is a snippet**: `header` and `footer` on cards, `footer` on
  dialogs, `actions` on a landleg, and `summary` on a disclosure when it is more than
  text.

## Components

| Component | Binding | Snippets |
| --- | --- | --- |
| `Button`, `Piano` | | children |
| `Cig` | | children |
| `Field` | `bind:value` | children (options, for `as="select"`) |
| `Checkbox` | `bind:checked`, `bind:indeterminate` | children (label) |
| `Radio` | `bind:group` + `value` | children (label) |
| `Switch` | `bind:checked` | children (label) |
| `Range` | `bind:value` | |
| `Select` | `bind:value` | children (options) |
| `FileInput` | `bind:files` | |
| `Alert` | | children |
| `Card` | | children, `header`, `footer` |
| `Landleg` | | children, `actions` |
| `Dialog` | `bind:open`, `onclose` | children, `footer` |
| `Disclosure`, `Accordion` | `bind:open` | children; `summary` may be a snippet |
| `Tabs`, `TabList`, `Tab`, `TabPanel` | `bind:value` (index), `onchange` | children |
| `Progress`, `Spinner` | | |

The page of each component lists its options, such as `color`, `variant` and `size`,
starting with [Button](/components/button#reference).

## Links that look like buttons

```svelte
<script>
  import { classes } from '@eoussama/eomponents-svelte';
</script>

<a class={classes.btn({ color: 'blue', size: 'lg' })} href="/docs">Read the docs</a>
```

## Theme

```svelte
<script>
  import { Button, useTheme } from '@eoussama/eomponents-svelte';

  const theme = useTheme();
</script>

<Button onclick={theme.toggle}>{theme.resolved === 'dark' ? 'Light' : 'Dark'} mode</Button>
```

`useTheme()` returns `{ theme, resolved, setTheme, toggle }`. `theme` and
`resolved` are reactive getters: read them from the object (do not destructure)
and templates and effects update when the theme changes.

## Runtime configuration

```ts
import { configure } from "@eoussama/eomponents-svelte";



configure({ theme: "auto", tokens: { radius: "8px" } });
```

Also re-exported: `getTheme`, `setTheme`, `toggleTheme`, `rememberTheme`, `setToken`,
`setColor`, `setPrefix`, `classes`, `cx`.

## SvelteKit

Import the stylesheet in the root `+layout.svelte`. Call `configure()` or
`rememberTheme()` inside `onMount` or behind `browser`: without a `document` they
change nothing. If you changed `$prefix`, call `setPrefix()` where it runs on both
sides.
