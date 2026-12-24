# Examples

The same small form, with a field, a checkbox, a range, tabs, a dialog and a theme
toggle, built once with each npm framework package. There is no Blazor page: that
library has [tests of its own](../../packages/blazor/test).

```sh
pnpm build                               # at the repository root, once
pnpm --filter @eoussama/eomponents-examples dev   # http://localhost:5173
```

| Page | Source |
| --- | --- |
| `/react.html` | `src/react.tsx` |
| `/vue.html` | `src/VueApp.vue` |
| `/svelte.html` | `src/SvelteApp.svelte` |
| `/angular.html` | `src/angular.ts` |

The Angular page uses the JIT compiler so it can live in a plain Vite project;
a real Angular application is compiled ahead of time by the Angular CLI.

## End-to-end test

```sh
pnpm --filter @eoussama/eomponents-examples e2e
```

This builds the pages, opens each one in your installed Chrome or Edge and checks
that all four behave the same: bindings, the range fill, tab keyboard
navigation, the native modal dialog (Esc, button, backdrop) and the theme.
`e2e:run` does the same without building again.

Set `CHROME_PATH` to use another Chromium, or `PLAYWRIGHT_BROWSER` to `firefox` or
`webkit` after `pnpm exec playwright-core install firefox webkit`.
