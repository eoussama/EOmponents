# Sass API

```scss
@use '@eoussama/eomponents/scss/api' as eo;
```

Loading the API emits no CSS. The examples assume the default prefix.

## Functions

### Reading values

| Function | Returns | |
| --- | --- | --- |
| `eo.token($name, $fallback: null)` | `var(--eo-<name>)` | Any [token](/reference/tokens). |
| `eo.palette($name)` | `var(--eo-color-<name>)` | Errors on unknown colors. |
| `eo.on($name)` | `var(--eo-on-<name>)` | Text for that color. |
| `eo.on-paint($color)` | `var(--eo-on-paint, <color>)` | `$color`, or the text color of the [painted](#looks) surface behind. |
| `eo.muted()` | `var(--eo-on-paint, var(--eo-text-muted))` | Secondary text and quiet borders, readable on a [painted](#looks) surface too. |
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

### Mixing colors at runtime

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

For literal colors known to Sass.

| Function | |
| --- | --- |
| `eo.on-color($color)` | The ink to place on `$color`. |
| `eo.contrast($a, $b)` | WCAG contrast ratio. |
| `eo.luminance($color)` | WCAG relative luminance. |
| `eo.on-color-runtime($color)` | The same ink as a CSS expression (relative color syntax). Use it inside `on-color-supports`. |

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
| `eo.accent($fallback, $on-fallback)` | Resolves the element's accent into `--eo-a` and `--eo-on-a`. `$fallback` (default: the neutral color) is used when no accent is set. Pass `false` as `$on-fallback` when nothing is painted on the accent. |
| `eo.set-accent($color)` | Sets the accent from a palette name, alias or color. |
| `eo.danger-accent` | Sets the accent to the `danger` color, for invalid states. |
| `eo.forced-accent` | Makes the system's highlight color the accent in Windows contrast themes, and its gray while disabled, for controls whose accent tells a state. Include it after `eo.accent`. |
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
| `eo.key-pressed($color, $depth)` | The same key, pressed down onto its edge. |
| `eo.key-motion` | Transitions for a key, minimal under `prefers-reduced-motion`. |
| `eo.spinner($color)` | A spinning ring that fills the element. |
| `eo.ink($property, $color, $own-face)` | Sets `$property` to a readable colored ink derived from `$color`, for colored text on a surface. Pass `true` as `$own-face` when the element paints its own background. |
| `eo.edge($property, $color, $own-face)` | Sets `$property` to `$color`, adjusted to reach 3:1 against the surface, for borders and indicators that carry meaning. |
| `eo.painted($ink)` | On an element painted with a color: links, focus rings, secondary and colored text inside take `$ink` (default: the text color of the accent). |
| `eo.unpainted($ring)` | On an element that paints the theme's surface again, inside a painted one. Pass `false` to leave its focus outline where it is. |
| `eo.own-face` | On a small element with a face of its own, such as a button: secondary and colored text inside take its text color, and the element keeps the focus ring of the surface around it. |
| `eo.tinted($amount)` | A wash of the accent over the surface, with links in the text color. |
| `eo.paint-wash($property, $color, $amount)` | Sets `$property` to `$color`, or on a painted surface to a wash that moves away from its text. |
| `eo.hit-area` | Grows the clickable area of a small, positioned control to 24px. |
| `eo.depth($level, $important)` | Soft shadow, `0` – `5`. Pass `!important` for a helper class. |
| `eo.focus-ring($color)` | The focus outline, unconditionally. |
| `eo.focusable($color)` | The focus outline on `:focus-visible`. |
| `eo.ring-inside($depth)` | Draws the focus outline of the element inside its edge, `$depth` times its width. `eo.painted` and `eo.unpainted` include it. |
| `eo.motion($properties…)` | Transition those properties with the library's duration and easing; disabled under reduced motion. |
| `eo.disabled` | The shared disabled treatment. |
| `eo.sr-only` | Visually hidden, still accessible. |
| `eo.forced-colors { … }` | Content for Windows contrast themes. |
| `eo.select-arrow` | A chevron drawn in `currentColor`, for selects. Windows contrast themes get the native one. |

## Configuration, resolved

Read-only values, after your configuration was merged with the defaults. Useful
for loops.

| Variable | |
| --- | --- |
| `eo.$prefix`, `eo.$layer`, `eo.$theme` | As configured. |
| `eo.$palette` | Map of color names to colors. |
| `eo.$aliases` | Map of alias to palette name. |
| `eo.$all-tokens`, `eo.$all-spacing`, `eo.$all-breakpoints`, `eo.$all-themes` | Maps. |
| `eo.$modules` | Every module name. |
| `eo.enabled($module)` | Whether a module is emitted. |

```scss
@use 'sass:map';
@use '@eoussama/eomponents/scss/api' as eo;

// A ring utility for every palette color. The `"" +` tells Sass that the name is text.
@each $name in map.keys(eo.$palette) {
  .ring-#{"" + $name} {
    box-shadow: 0 0 0 3px eo.palette($name);
  }
}
```
