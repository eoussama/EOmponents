# Extending with SCSS

The library is written with the Sass module system. Loading it with
`@use … with()` compiles it to your specification; loading its API gives you
the functions and mixins it is built from.

Not using Sass? Most of this works from [plain CSS](/guide/css) too.

Requires Dart Sass 1.92 or newer (2.x included).

## Configure

```scss
@use '@eoussama/eomponents' with (
  $prefix: 'ui',
  $colors: (brand: #6b21a8, brown: null),
  $semantic: (primary: brand),
  $tokens: (radius: 8px, key-depth: 4px),
  $exclude: (landleg, table),
);
```

Maps are **merged** over the defaults: list only what changes. A `null` value
removes a key.

| Variable | Default | What it does |
| --- | --- | --- |
| `$prefix` | `'eo'` | Prefix of classes (`.eo-btn`), custom properties (`--eo-radius`) and data attributes (`data-eo-theme`). |
| `$layer` | `'eo'` | Name of the cascade layer. `false` emits unlayered CSS. |
| `$theme` | `'light'` | Theme used when no `data-eo-theme` is present: `light`, `dark`, `auto` or one of yours. |
| `$colors` | `()` | Palette changes. Each color gets a property, a text color, an accent class and helpers. |
| `$semantic` | `()` | Aliases: `(primary: blue)`. |
| `$tokens` | `()` | Design tokens, see [Design tokens](/reference/tokens). |
| `$themes` | `()` | New themes, or changes to `light` / `dark`, see [Themes](/guide/themes#your-own-theme). |
| `$spacing` | `()` | The spacing scale behind `--eo-space-<n>` and the spacing helpers. |
| `$breakpoints` | `()` | `sm` (480px), `md` (768px), `lg` (1024px), `xl` (1280px), used by the grid and by `up()` / `down()`. |
| `$include` | `null` | Emit only these modules. `null` means all. |
| `$exclude` | `()` | Leave these modules out. |
| `$contrast-threshold` | `0.58` | OKLCH lightness below which text on a color turns light. |

::: warning Changed the prefix?
Tell the runtime once, before rendering: `setPrefix('ui')` (or
`configure({ prefix: 'ui' })`). The React, Vue, Svelte and Angular packages follow
it. In Blazor, set `Eo.Prefix = "ui"` at start-up and link your own build of the
stylesheet. With `@eoussama/eomponents/auto`, call `autoInit()` again after
`setPrefix()`.
:::

## Pick modules

Every part of the library is a module that can be left out.

```scss
// Just the tokens, buttons and fields.
@use '@eoussama/eomponents' with (
  $include: (root, btn, field),
);
```

| Group | Modules |
| --- | --- |
| Tokens | `root` *(required by everything else)* |
| Base | `base`, `prose` |
| Layout | `container`, `grid`, `flow` |
| Elements | `link`, `hr`, `kbd`, `quote`, `code`, `mark`, `list`, `table` |
| Components | `btn`, `piano`, `cig`, `field`, `check`, `switch`, `range`, `select`, `file`, `alert`, `card`, `landleg`, `dialog`, `disclosure`, `tabs`, `progress`, `spinner` |
| Helpers | `spacing`, `text`, `color`, `depth`, `a11y` |

## Use the API in your own styles

Load `@eoussama/eomponents/scss/api` wherever you write component styles. It emits
no CSS, so it is safe to load in every file.

```scss
@use '@eoussama/eomponents/scss/api' as eo;

.price-tag {
  padding: eo.space(1) eo.space(2);
  color: eo.on(yellow);
  background: eo.palette(yellow);
  border-radius: eo.token(radius-pill);
  @include eo.key(eo.palette(yellow));

  @include eo.up(md) {
    padding: eo.space(2) eo.space(3);
  }
}
```

### One configuration for the whole project

Bundlers compile each stylesheet separately, so a component file that loads the
API directly would see the *default* configuration. Keep the configuration in
one partial and load that everywhere instead:

```scss
// styles/_eo.scss — the single source of configuration
@forward '@eoussama/eomponents/scss/api' with (
  $prefix: 'ui',
  $tokens: (radius: 8px),
);
```

```scss
// styles/main.scss — emits the library, configured
@use 'eo';
@use '@eoussama/eomponents';
```

```scss
// components/widget.scss — same prefix, same tokens, no CSS emitted twice
@use '../styles/eo';

.widget {
  padding: eo.space(2);
  border-radius: eo.token(radius);
}
```

## Write a component the EOmponents way

`component()` puts your rule in the library's component layer with the right
prefix; `accent()` gives it color support for free.

```scss
@use '@eoussama/eomponents/scss/api' as eo;

@include eo.component(chip) {
  // --eo-a is the accent (or the neutral face), --eo-on-a the text for it.
  @include eo.accent;

  display: inline-flex;
  gap: eo.space(1);
  padding: eo.space(1) eo.space(2);
  color: eo.token(on-a);
  background: eo.token(a);
  border-radius: eo.token(radius-pill);
  @include eo.motion(background-color);
  @include eo.focusable;

  &:hover {
    background: eo.tint(eo.token(a), 14%);
  }
}
```

```html
<button class="eo-chip eo-green">Now it takes any accent</button>
<button class="eo-chip" style="--eo-accent: #0d9488">Including arbitrary ones</button>
```

The full list of functions and mixins is in the [Sass API reference](/reference/sass).

## Importing single files

Each module is also reachable on its own, for example
`@use '@eoussama/eomponents/scss/components/btn'`. Load `tokens/root` first: every
component depends on the custom properties it emits.
