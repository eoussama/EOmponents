<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/eoussama/eomponents/blob/master/assets/logo-dark.png?raw=true">
    <img width="220" alt="EOmponents logo" src="https://github.com/eoussama/eomponents/blob/master/assets/logo.png?raw=true">
  </picture>
</p>

<p align="center">Vivid lightweight stylesheet. Extensible with CSS or SCSS, configurable at runtime, at home in every framework.</p>

<p align="center">
    <a href="https://github.com/eoussama/eomponents/blob/master/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/eoussama/eomponents" /></a>
    <a href="https://github.com/eoussama/eomponents/actions/workflows/ci.yml" target="_blank"><img alt="CI status" src="https://github.com/eoussama/eomponents/actions/workflows/ci.yml/badge.svg" /></a>
    <a href="https://github.com/eoussama/eomponents/actions/workflows/publish.yml" target="_blank"><img alt="Publish status" src="https://github.com/eoussama/eomponents/actions/workflows/publish.yml/badge.svg" /></a>
    <a href="https://github.com/eoussama/eomponents/actions/workflows/doc.yml" target="_blank"><img alt="Documentation status" src="https://github.com/eoussama/eomponents/actions/workflows/doc.yml/badge.svg" /></a>
    <a href="https://www.npmjs.com/package/@eoussama/eomponents" target="_blank"><img alt="npm version" src="https://img.shields.io/npm/v/%40eoussama%2Feomponents" /></a>
    <img alt="Code size" src="https://img.shields.io/github/languages/code-size/eoussama/eomponents" />
</p>

## Description

**EOmponents** is a stylesheet of flat colors and chunky "key" buttons, about 10 kB of CSS over the wire. Load it and write HTML.

- **Extensible with CSS.** Everything sits in a cascade layer and reads custom properties, so your own rules win, and a new color or theme is a few lines.
- **Extensible with SCSS.** `@use "@eoussama/eomponents" with (…)` renames the prefix, reshapes the palette, adds themes or drops modules. The mixins the library is built from are public.
- **Configurable at runtime.** Every value is a CSS custom property. Change a color, the radius or the whole theme from CSS or with `configure()`.
- **Native first.** `<dialog>`, `<details>`, real checkboxes and selects. Only tabs need JavaScript.
- **Framework bindings.** React, Vue, Svelte, Angular and Blazor packages over the same markup, each idiomatic to its framework.

## Installation

Using [pnpm](https://pnpm.io):

```bash
pnpm add @eoussama/eomponents
```

Or with npm:

```bash
npm install @eoussama/eomponents
```

Or with yarn:

```bash
yarn add @eoussama/eomponents
```

Or from a CDN, without a build step:

```html
<link rel="stylesheet" href="https://unpkg.com/@eoussama/eomponents/dist/css/eomponents.min.css" />
```

## Usage

```js
import "@eoussama/eomponents/css";
```

```html
<button class="eo-btn eo-blue">Save</button>
<span class="eo-cig eo-green">new</span>
<label class="eo-check"><input type="checkbox" role="switch" class="eo-switch eo-green" checked /> Wi-Fi</label>
```

Shape it with plain CSS:

```css
:root {
  --eo-radius: 8px;
}

.eo-brand {
  --eo-accent: #6b21a8;
}
```

At build time with Sass:

```scss
@use "@eoussama/eomponents" with (
  $colors: (brand: #6b21a8),
  $tokens: (radius: 8px),
);
```

Or at runtime:

```ts
import { configure } from "@eoussama/eomponents";



configure({ theme: "auto", colors: { blue: "#2563eb" }, tokens: { radius: "8px" } });
```

## Packages

| Package                                            | Version                                                                                                                                     | Description                                                 |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| [`@eoussama/eomponents`](packages/core)            | [![npm version](https://img.shields.io/npm/v/%40eoussama%2Feomponents)](https://www.npmjs.com/package/@eoussama/eomponents)                 | The SCSS source, the compiled CSS and the optional runtime. |
| [`@eoussama/eomponents-react`](packages/react)     | [![npm version](https://img.shields.io/npm/v/%40eoussama%2Feomponents-react)](https://www.npmjs.com/package/@eoussama/eomponents-react)     | Components for React 18 and later.                          |
| [`@eoussama/eomponents-vue`](packages/vue)         | [![npm version](https://img.shields.io/npm/v/%40eoussama%2Feomponents-vue)](https://www.npmjs.com/package/@eoussama/eomponents-vue)         | Components for Vue 3.5 and later.                           |
| [`@eoussama/eomponents-svelte`](packages/svelte)   | [![npm version](https://img.shields.io/npm/v/%40eoussama%2Feomponents-svelte)](https://www.npmjs.com/package/@eoussama/eomponents-svelte)   | Components for Svelte 5.                                    |
| [`@eoussama/eomponents-angular`](packages/angular) | [![npm version](https://img.shields.io/npm/v/%40eoussama%2Feomponents-angular)](https://www.npmjs.com/package/@eoussama/eomponents-angular) | Directives and components for Angular 22 and later.         |
| [`EOmponents.Blazor`](packages/blazor)             | [![NuGet version](https://img.shields.io/nuget/v/EOmponents.Blazor)](https://www.nuget.org/packages/EOmponents.Blazor)                      | Components for Blazor on .NET 10 and later.                 |

`@eoussama/eomponents` owns the look, the class names and the few behaviors that need a script. The framework packages are thin: they call the same class builders and the same behaviors, so markup and accessibility are identical everywhere, and a fix in the core reaches all of them.

## Documentation

- [Documentation](https://eomponents.ouss.es/): every component, token and mixin, with live previews.
- [Storybook](https://eomponents.ouss.es/storybook/): every component in every state, with an accessibility panel.
- [Framework examples](https://eomponents.ouss.es/examples/): the same form in React, Vue, Svelte and Angular.

The documentation lives in [`apps/docs`](apps/docs) and runs locally with `pnpm docs:dev`.

## Migrating from v1

Version 2 is a rewrite of the original Less stylesheet. The look carries over; the architecture does not. The [migration guide](apps/docs/guide/migrating.md) has the class map.

## Development

Requires [Node.js](https://nodejs.org) 24 or later and [pnpm](https://pnpm.io). Only the Blazor library also needs the [.NET](https://dotnet.microsoft.com) 10 SDK.

```bash
pnpm install
pnpm build
```

### Scripts

| Command                                  | Description                                                                                        |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `pnpm check`                             | Audit the dependencies, then lint, build, type-check and test everything, Storybook and docs included. |
| `pnpm lint`, `pnpm lint:fix`             | Lint the repository with [`@eoussama/dx`](https://github.com/eoussama/dx), or fix what can be fixed. |
| `pnpm build`                             | Build the packages, the core first.                                                                |
| `pnpm typecheck`                         | Type-check every package. Needs a build: the bindings are checked against the built core.          |
| `pnpm test`                              | Run every test suite. Needs a build too.                                                           |
| `pnpm test:blazor`                       | Compile and test the Blazor library with the .NET SDK. Needs a build too.                          |
| `pnpm e2e`                               | Drive the four framework examples in your installed Chrome or Edge.                                |
| `pnpm a11y`                              | Check the accessibility of every story in the same browser. Needs `pnpm storybook:build`.          |
| `pnpm storybook`, `pnpm storybook:build` | Run or build Storybook.                                                                            |
| `pnpm docs:dev`, `pnpm docs:build`       | Run or build the documentation site.                                                               |
| `pnpm examples`                          | Run the framework examples.                                                                        |
| `pnpm clean`                             | Delete the build output.                                                                           |

While working on the stylesheet, `pnpm --filter @eoussama/eomponents dev` rebuilds the CSS when a `.scss` file changes, and `packages/core/playground/index.html` shows every component on one page.

### Structure

```text
packages/
  core/       scss/ (source)  src/ (runtime)  test/  playground/
  react/      src/  test/
  vue/        src/  test/
  svelte/     src/lib/  test/
  angular/    src/  test/
  blazor/     Components/  test/
apps/
  docs/       guide/  components/  frameworks/  reference/
  storybook/  stories/  scripts/a11y.mjs
  examples/   one page per framework, e2e.mjs
config/       shared TypeScript options
scripts/      release notes, browser launcher
```

### Publishing the site

Each push to `master` publishes the documentation to [eomponents.ouss.es](https://eomponents.ouss.es), with Storybook and the examples in folders of their own. See the [documentation workflow](.github/workflows/doc.yml).

### Releasing

Set the new version in every `packages/*/package.json` and in `EOmponents.Blazor.csproj`, add its section to [`CHANGELOG.md`](CHANGELOG.md), then push a matching tag, such as `v2.0.0`. The [publish workflow](.github/workflows/publish.yml) checks the repository, publishes the five packages to npm and the Blazor library to NuGet, copies all six to GitHub Packages, and creates the GitHub release from the changelog.

## Contributing

See the [contributing guide](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md). Report vulnerabilities as the [security policy](SECURITY.md) describes, not in an issue.

## License

[Apache-2.0](LICENSE)

Made by [Oussama Essamadi](https://ouss.es). If EOmponents is useful to you, you can [leave a tip](https://to.ouss.es/tip).
