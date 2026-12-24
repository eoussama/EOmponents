<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/eoussama/eomponents/blob/master/assets/logo-dark.png?raw=true">
    <img width="180" alt="EOmponents logo" src="https://github.com/eoussama/eomponents/blob/master/assets/logo.png?raw=true">
  </picture>
</p>

<p align="center">Vivid lightweight stylesheet. Extensible with CSS or SCSS, configurable at runtime, at home in every framework.</p>

<p align="center">
    <a href="https://github.com/eoussama/eomponents/blob/master/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/eoussama/eomponents" /></a>
    <a href="https://github.com/eoussama/eomponents/actions/workflows/ci.yml" target="_blank"><img alt="CI status" src="https://github.com/eoussama/eomponents/actions/workflows/ci.yml/badge.svg" /></a>
    <a href="https://www.npmjs.com/package/@eoussama/eomponents" target="_blank"><img alt="npm version" src="https://img.shields.io/npm/v/%40eoussama%2Feomponents" /></a>
</p>

## Description

**EOmponents** is a stylesheet of flat colors and chunky "key" buttons, about 10 kB of CSS over the wire. Load it and write HTML. The Sass source is configurable, its colors, fonts, radii and spacing are CSS custom properties, and the JavaScript runtime is optional.

There are bindings for [React](https://www.npmjs.com/package/@eoussama/eomponents-react), [Vue](https://www.npmjs.com/package/@eoussama/eomponents-vue), [Svelte](https://www.npmjs.com/package/@eoussama/eomponents-svelte), [Angular](https://www.npmjs.com/package/@eoussama/eomponents-angular) and [Blazor](https://www.nuget.org/packages/EOmponents.Blazor).

## Installation

```bash
pnpm add @eoussama/eomponents
```

Or with npm:

```bash
npm install @eoussama/eomponents
```

Or from a CDN, without a build step:

```html
<link rel="stylesheet" href="https://unpkg.com/@eoussama/eomponents/dist/css/eomponents.min.css" />
```

## CSS

```js
import "@eoussama/eomponents/css";
```

```html
<button class="eo-btn eo-blue">Save</button>
```

The rules sit in a cascade layer, so your own CSS wins over every component without a fight. Import `@eoussama/eomponents/css/unlayered` instead to do without layers.

## Sass

```scss
@use "@eoussama/eomponents" with (
  $prefix: "ui",
  $colors: (brand: #6b21a8),
  $tokens: (radius: 8px),
  $exclude: (landleg),
);
```

In your own component styles, the API module emits nothing and gives you the vocabulary:

```scss
@use "@eoussama/eomponents/scss/api" as eo;

.price-tag {
  padding: eo.space(1) eo.space(2);
  background: eo.palette(yellow);
  @include eo.key(eo.palette(yellow));
}
```

Requires Dart Sass 1.92 or later, 2.x included.

## Runtime

Optional. Themes, runtime configuration and accessible tabs:

```ts
import { configure } from "@eoussama/eomponents";



configure({ theme: "auto", colors: { blue: "#2563eb" }, tokens: { radius: "8px" } });
```

Import `@eoussama/eomponents/auto` to wire up the data attributes when the page loads, or use a script tag, which does the same and exposes `window.EOmponents`:

```html
<script src="https://unpkg.com/@eoussama/eomponents"></script>
```

## Documentation

Every component, token and mixin is covered in the [documentation](https://eomponents.ouss.es/), and [Storybook](https://eomponents.ouss.es/storybook/) shows them in every state.

## License

[Apache-2.0](https://github.com/eoussama/eomponents/blob/master/LICENSE)
