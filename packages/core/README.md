# @eomponents/core

Vivid lightweight stylesheet. Extensible through SCSS, configurable at runtime.

```sh
npm install @eomponents/core
```

## CSS

```js
import '@eomponents/core/css';            // layered (default)
import '@eomponents/core/css/unlayered';  // without cascade layers
```

```html
<button class="eo-btn eo-blue">Save</button>
```

## Sass

```scss
@use '@eomponents/core' with (
  $prefix: 'ui',
  $colors: (brand: #6b21a8),
  $tokens: (radius: 8px),
  $exclude: (landleg),
);
```

```scss
// In your own component styles — emits nothing, gives you the vocabulary.
@use '@eomponents/core/scss/api' as eo;

.price-tag {
  padding: eo.space(1) eo.space(2);
  background: eo.palette(yellow);
  @include eo.key(eo.palette(yellow));
}
```

Requires Dart Sass 1.79+ (2.x included).

## Runtime (optional)

```js
import { configure, setTheme, tabs } from '@eomponents/core';
import '@eomponents/core/auto'; // wires up data attributes on load

configure({ theme: 'auto', colors: { blue: '#2563eb' }, tokens: { radius: '8px' } });
```

Or with a script tag: `<script src="https://unpkg.com/@eomponents/core"></script>`
exposes `window.EOmponents` and initialises the page.

## What is inside

| Path | |
| --- | --- |
| `scss/` | Source. `_config.scss` lists every option; `abstracts/` is the public API. |
| `dist/css/` | `eomponents.css`, `.min.css`, and `unlayered` variants. |
| `dist/` | ESM, CommonJS, type declarations and the global build. |

## Scripts

| | |
| --- | --- |
| `pnpm build` | CSS, then JavaScript. |
| `pnpm dev` | Rebuild the CSS on change. |
| `pnpm test` | Sass configuration tests (against Sass 1.x and 2.x) and runtime tests. |

Full documentation lives in `apps/docs`.
