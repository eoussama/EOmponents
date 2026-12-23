# Sass API

```scss
@use '@eomponents/core/scss/api' as eo;
```

Loading the API emits no CSS. The examples assume the default prefix.

## Functions

### Reading values

| Function | Returns | |
| --- | --- | --- |
| `eo.token($name, $fallback: null)` | `var(--eo-<name>)` | Any [token](/reference/tokens). |
| `eo.palette($name)` | `var(--eo-color-<name>)` | Errors on unknown colours. |
| `eo.on($name)` | `var(--eo-on-<name>)` | Text for that colour. |
| `eo.space($step)` | `var(--eo-space-<step>)` | Errors on unknown steps. |
| `eo.prop($name)` | `--eo-<name>` | A property name, for declarations. |
| `eo.sel($name)` | `.eo-<name>` | A class selector. |
| `eo.data($name)` | `data-eo-<name>` | A data attribute name. |

```scss
.thing {
  #{eo.prop(thing-size)}: 2rem;       // --eo-thing-size: 2rem
  width: eo.token(thing-size);        // var(--eo-thing-size)

  #{eo.sel(btn)} & { margin: 0; }     // .eo-btn .thing
}
```

### Mixing colours at runtime

These wrap `color-mix()`, so they work on custom properties.

| Function | |
| --- | --- |
| `eo.mix($color, $with, $amount)` | Mixes `$amount` of `$with` into `$color`, in OKLab. |
| `eo.tint($color, $amount)` | Towards white. |
| `eo.shade($color, $amount)` | Towards black. |

```scss
background: eo.tint(eo.palette(blue), 14%);
border-color: eo.mix(eo.token(a), eo.token(surface), 50%);
```

### Contrast at build time

For literal colours known to Sass.

| Function | |
| --- | --- |
| `eo.on-color($color)` | The ink to place on `$color`. |
| `eo.contrast($a, $b)` | WCAG contrast ratio. |
| `eo.luminance($color)` | WCAG relative luminance. |
| `eo.on-color-runtime($color)` | The same ink as a CSS expression (relative colour syntax) — use inside `on-color-supports`. |

## Mixins

### Structure

| Mixin | |
| --- | --- |
| `eo.component($name) { … }` | Declares `.eo-<name>` in the component layer. |
| `eo.layer($name) { … }` | Wraps content in a sub-layer: `tokens`, `base`, `layout`, `components`, `helpers`. No-op when layers are off. |
| `eo.up($breakpoint) { … }` | From a breakpoint up. Takes a name or a length. |
| `eo.down($breakpoint) { … }` | Below a breakpoint. |

### Accent

| Mixin | |
| --- | --- |
| `eo.accent($fallback, $on-fallback)` | Resolves the element's accent into `--eo-a` and `--eo-on-a`. `$fallback` (default: the neutral colour) is used when no accent is set. |
| `eo.set-accent($color)` | Sets the accent from a palette name, alias or colour. |
| `eo.on-color-supports { … }` | Content for browsers that can derive contrast live. |

```scss
@include eo.component(banner) {
  @include eo.accent(eo.palette(dark), eo.on(dark));

  color: eo.token(on-a);
  background: eo.token(a);
}

.checkout .eo-btn {
  @include eo.set-accent(green);
}
```

### Looks

| Mixin | |
| --- | --- |
| `eo.key($color, $depth)` | The solid edge under an element. |
| `eo.ink($property, $color)` | Sets `$property` to a readable coloured ink derived from `$color` — for coloured text on a surface. |
| `eo.depth($level)` | Soft shadow, `0` – `5`. |
| `eo.focus-ring($color)` | The focus outline, unconditionally. |
| `eo.focusable($color)` | The focus outline on `:focus-visible`. |
| `eo.motion($properties…)` | Transition those properties with the library's duration and easing; disabled under reduced motion. |
| `eo.disabled` | The shared disabled treatment. |
| `eo.sr-only` | Visually hidden, still accessible. |
| `eo.select-arrow` | A chevron drawn in `currentColor`, for selects. |

## Configuration, resolved

Read-only values, after your configuration was merged with the defaults. Useful
for loops.

| Variable | |
| --- | --- |
| `eo.$prefix`, `eo.$layer`, `eo.$theme` | As configured. |
| `eo.$palette` | Map of colour names to colours. |
| `eo.$aliases` | Map of alias to palette name. |
| `eo.$all-tokens`, `eo.$all-spacing`, `eo.$all-breakpoints`, `eo.$all-themes` | Maps. |
| `eo.$modules` | Every module name. |
| `eo.enabled($module)` | Whether a module is emitted. |

```scss
@use 'sass:map';
@use '@eomponents/core/scss/api' as eo;

// A ring utility for every palette colour.
@each $name in map.keys(eo.$palette) {
  .ring-#{$name} {
    box-shadow: 0 0 0 3px eo.palette($name);
  }
}
```
