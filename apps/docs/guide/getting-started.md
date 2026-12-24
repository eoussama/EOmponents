# Getting started

EOmponents is a stylesheet first. Load the CSS and write HTML; add the small
runtime or a framework package when you want them.

## Install

::: code-group

```sh [npm]
npm install @eoussama/eomponents
```

```sh [pnpm]
pnpm add @eoussama/eomponents
```

```sh [yarn]
yarn add @eoussama/eomponents
```

:::

## Load the stylesheet

Pick whichever fits your setup.

::: code-group

```js [Bundler]
import "@eoussama/eomponents/css";
```

```scss [Sass]
// Compiles the library with your configuration.
@use '@eoussama/eomponents' with (
  $tokens: (radius: 6px),
);
```

```html [CDN]
<link rel="stylesheet" href="https://unpkg.com/@eoussama/eomponents/dist/css/eomponents.min.css" />
```

:::

## Write some markup

Components are classes prefixed with `eo-`. Colors are classes too.

```html demo
<button class="eo-btn eo-blue">Save</button>
<button class="eo-btn eo-btn--invert eo-red">Delete</button>
<span class="eo-cig eo-green">new</span>
```

That is all a static page needs.

## Add behavior (optional)

Almost everything works without JavaScript. The runtime adds what CSS cannot:
tabs, the filled part of range sliders, opening dialogs and switching the theme
from markup, and loading buttons that ignore the keyboard.

::: code-group

```js [Bundler]
import "@eoussama/eomponents/auto";



// wires up the page on load
```

```html [CDN]
<script src="https://unpkg.com/@eoussama/eomponents"></script>
```

:::

```html demo
<div class="eo-tabs eo-blue" data-eo-tabs>
  <div class="eo-tabs__list" role="tablist" aria-label="Example">
    <button class="eo-tabs__tab" role="tab">First</button>
    <button class="eo-tabs__tab" role="tab">Second</button>
  </div>
  <div class="eo-tabs__panel" role="tabpanel">Arrow keys move between tabs.</div>
  <div class="eo-tabs__panel" role="tabpanel">Selection, ids and ARIA are handled for you.</div>
</div>
```

After inserting markup later, call `autoInit(element)` again. See the
[JavaScript API](/reference/javascript#autoinit-root-document).

## Use a framework

Each package wraps the same markup with components that feel native there.

| Package | Framework | Guide |
| --- | --- | --- |
| `@eoussama/eomponents-react` | React 18+ | [React](/frameworks/react) |
| `@eoussama/eomponents-vue` | Vue 3.5+ | [Vue](/frameworks/vue) |
| `@eoussama/eomponents-svelte` | Svelte 5.20+ | [Svelte](/frameworks/svelte) |
| `@eoussama/eomponents-angular` | Angular 22+ | [Angular](/frameworks/angular) |
| `EOmponents.Blazor` | .NET 10+ | [.NET (Blazor)](/frameworks/blazor) |

## Layered or unlayered?

The default stylesheet lives in [cascade layers](https://developer.mozilla.org/docs/Web/CSS/@layer)
(`eo.tokens`, `eo.base`, `eo.layout`, `eo.components`, `eo.helpers`). Your own
unlayered CSS therefore wins over every component, with no specificity battles.
Only the [helpers](/layout/helpers) win over it: they are `!important` on purpose.
See [Extending with CSS](/guide/css).

The flip side: an unlayered reset already on your page (`button { padding: 0 }`)
also wins. If that is your situation, either put the reset in a layer declared
before `eo`, or load the unlayered build:

::: code-group

```js [Bundler]
import "@eoussama/eomponents/css/unlayered";
```

```scss [Sass]
@use '@eoussama/eomponents' with ($layer: false);
```

:::

Both have a minified version: `@eoussama/eomponents/css/min` and
`@eoussama/eomponents/css/unlayered/min`.

With Tailwind CSS 4, declare the order once so utilities still beat components:

```css
@layer theme, base, eo, components, utilities;
```

## Browser support

EOmponents targets browsers from 2024 onwards. It relies on cascade layers,
`color-mix()`, `:has()`, registered custom properties and the native
`<dialog>`. Relative color syntax, `interpolate-size` and `::details-content`
are used as progressive enhancements with fallbacks.
