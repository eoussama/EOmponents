<p align="center">
  <img width="120" src="apps/docs/public/logo.svg" alt="" />
</p>

<h1 align="center">EOmponents</h1>

<p align="center">
  Vivid lightweight stylesheet.<br />
  Extensible through SCSS, configurable at runtime, at home in every framework.
</p>

---

```html
<link rel="stylesheet" href="https://unpkg.com/@eomponents/core/dist/css/eomponents.min.css" />

<button class="eo-btn eo-blue">Save</button>
<span class="eo-cig eo-green">new</span>
<label class="eo-check"><input type="checkbox" role="switch" class="eo-switch eo-green" checked /> Wi-Fi</label>
```

## What it is

- **A stylesheet first.** Flat colours and chunky "key" buttons, in about 10 kB
  of CSS over the wire. Load it and write HTML.
- **Extensible through SCSS.** `@use "@eomponents/core" with (…)` renames the
  prefix, reshapes the palette, adds themes or drops modules. The mixins the
  library is built from are public.
- **Configurable at runtime.** Every value is a CSS custom property. Change a
  colour, the radius or the whole theme from CSS or with `configure()`.
- **Native first.** `<dialog>`, `<details>`, real checkboxes and selects.
  Only tabs need JavaScript.
- **Framework bindings.** React, Vue, Svelte and Angular packages over the same
  markup, each idiomatic to its framework. A Blazor library is started.

## Packages

| Package | What | Status |
| --- | --- | --- |
| [`@eomponents/core`](packages/core) | The SCSS source, compiled CSS and the optional runtime | built, tested |
| [`@eomponents/react`](packages/react) | React 18+ components | built, tested |
| [`@eomponents/vue`](packages/vue) | Vue 3.5+ components | built, tested |
| [`@eomponents/svelte`](packages/svelte) | Svelte 5 components | built, tested |
| [`@eomponents/angular`](packages/angular) | Angular 22+ directives and components | built, tested |
| [`EOmponents.Blazor`](packages/blazor) | Razor class library | written, **not compiled yet** |
| [`apps/storybook`](apps/storybook) | Storybook for every component | builds |
| [`apps/docs`](apps/docs) | Documentation site with live previews | builds |
| [`apps/examples`](apps/examples) | The same form in React, Vue, Svelte and Angular, plus the end-to-end test | passes |

## Develop

Requires Node 20.19+ and [pnpm](https://pnpm.io) 10.

```sh
pnpm install
pnpm build            # core first, then every framework package
pnpm test             # 107 tests across core and the four bindings
pnpm e2e              # the four bindings, driven in a real Chrome
pnpm storybook        # http://localhost:6006
pnpm docs             # http://localhost:5173
```

| Script | |
| --- | --- |
| `pnpm build` | Builds all packages. |
| `pnpm test` | Runs every test suite. Needs a build first: bindings are tested against the built core. |
| `pnpm typecheck` | Type-checks everything. |
| `pnpm storybook` / `pnpm storybook:build` | Storybook, dev server or static build. |
| `pnpm docs` / `pnpm docs:build` | Documentation site, dev server or static build. |
| `pnpm e2e` | Builds the examples and drives all four framework pages in your installed Chrome (`CHROME_PATH` overrides). |
| `pnpm examples` | Dev server for the examples. |
| `pnpm verify` | Build, test, Storybook and docs in one go. |
| `pnpm --filter @eomponents/core dev` | Rebuilds the CSS when a `.scss` file changes. |

`packages/core/playground/index.html` is a single page with every component,
handy while working on the stylesheet.

### Layout

```
packages/
  core/       scss/ (source)  src/ (runtime, TypeScript)  test/  playground/
  react/      src/  test/
  vue/        src/  test/
  svelte/     src/lib/  test/
  angular/    src/  test/
  blazor/     Components/  Eo.cs
apps/
  examples/   one page per framework, e2e.mjs
  storybook/  .storybook/  stories/
  docs/       .vitepress/  guide/  components/  frameworks/  reference/
```

### How the pieces fit

`@eomponents/core` owns the look (SCSS), the class names (`classes.*`) and the
few behaviours that need script (`tabs()`, range fill, dialog helpers). The
framework packages are thin: they call the same class builders and the same
behaviours, so markup and accessibility are identical everywhere and a fix in
core reaches all of them.

## Version 2

This is a rewrite of the original Less stylesheet. The look carries over; the
architecture does not. See *Migrating from v1* in the docs
(`apps/docs/guide/migrating.md`) for the class map.

## Licence

[Apache-2.0](LICENSE).

The logo was created by [aripadrian](https://dribbble.com/aripadrian) under the
[Attribution 3.0 Unported (CC BY 3.0)](https://creativecommons.org/licenses/by/3.0/)
licence. No changes were made.
