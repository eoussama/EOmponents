# Colors & accents

## The palette

Twelve colors, each available as a custom property, a readable text color and
an accent class.

<div class="eo-docs-swatches vp-raw">
  <div class="eo-docs-swatch eo-bg-light">light<code>#f5f5f5</code></div>
  <div class="eo-docs-swatch eo-bg-dark">dark<code>#1f2931</code></div>
  <div class="eo-docs-swatch eo-bg-gray">gray<code>#808080</code></div>
  <div class="eo-docs-swatch eo-bg-blue">blue<code>#428bca</code></div>
  <div class="eo-docs-swatch eo-bg-aqua">aqua<code>#5bc0de</code></div>
  <div class="eo-docs-swatch eo-bg-green">green<code>#5cb85c</code></div>
  <div class="eo-docs-swatch eo-bg-yellow">yellow<code>#f8b806</code></div>
  <div class="eo-docs-swatch eo-bg-orange">orange<code>#ff5100</code></div>
  <div class="eo-docs-swatch eo-bg-red">red<code>#e73232</code></div>
  <div class="eo-docs-swatch eo-bg-pink">pink<code>#f25bc3</code></div>
  <div class="eo-docs-swatch eo-bg-violet">violet<code>#773aac</code></div>
  <div class="eo-docs-swatch eo-bg-brown">brown<code>#904d24</code></div>
</div>

For a color named `blue` you get:

| | |
| --- | --- |
| `--eo-color-blue` | The color. |
| `--eo-on-blue` | Text that is readable on it (WCAG AA for the whole default palette). |
| `.eo-blue` | Accent class understood by every component. |
| `.eo-txt-blue`, `.eo-bg-blue` | [Helpers](/layout/helpers) for one-off text and backgrounds. |

## Semantic aliases

Aliases point at palette colors, so intent survives a rebrand.

<div class="eo-docs-swatches vp-raw">
  <div class="eo-docs-swatch eo-bg-primary">primary<code>→ blue</code></div>
  <div class="eo-docs-swatch eo-bg-info">info<code>→ aqua</code></div>
  <div class="eo-docs-swatch eo-bg-success">success<code>→ green</code></div>
  <div class="eo-docs-swatch eo-bg-warning">warning<code>→ yellow</code></div>
  <div class="eo-docs-swatch eo-bg-danger">danger<code>→ red</code></div>
</div>

```scss
@use '@eoussama/eomponents' with (
  $semantic: (primary: violet),
);
```

## Accents

Components do not come in "blue" and "red" versions. They read a single
**accent** and derive everything else from it: hover, edge, soft backgrounds and
text. An accent class sets it:

```html demo
<div class="eo-cluster">
  <button class="eo-btn eo-violet">Button</button>
  <span class="eo-cig eo-violet">Cig</span>
  <input type="checkbox" class="eo-checkbox eo-violet" checked aria-label="Checkbox" />
  <input type="checkbox" role="switch" class="eo-switch eo-violet" checked aria-label="Switch" />
  <kbd class="eo-kbd eo-violet">K</kbd>
</div>
```

### Any color

The accent is the custom property `--eo-accent`, so it is not limited to the
palette. Text and edge colors are worked out in the browser.

```html demo
<div class="eo-cluster">
  <button class="eo-btn" style="--eo-accent: #0d9488">#0d9488</button>
  <button class="eo-btn" style="--eo-accent: rebeccapurple">rebeccapurple</button>
  <button class="eo-btn" style="--eo-accent: oklch(0.85 0.18 95)">oklch(0.85 0.18 95)</button>
  <span class="eo-cig eo-cig--round" style="--eo-accent: hotpink">hotpink</span>
</div>
```

In the framework packages the `color` prop accepts both: a plain word becomes a
class, anything else becomes `--eo-accent`. Write a CSS color name another way
there, `#ff69b4` rather than `hotpink`.

### Accents do not leak

The accent is registered as a non-inherited property. Coloring a card does not
recolor the buttons inside it:

```html demo
<article class="eo-card eo-orange" style="max-width: 22rem">
  <div class="eo-card__body">The card is orange; the button keeps its own accent.</div>
  <footer class="eo-card__footer">
    <button class="eo-btn">Default</button>
    <button class="eo-btn eo-blue">Blue</button>
  </footer>
</article>
```

The one deliberate exception is the [piano](/components/button#piano), which
passes its accent down to its keys.

## Readable text, automatically

`--eo-on-<color>` is a deep, slightly tinted ink on light colors and an
almost-white one on dark colors. The switch happens at an OKLCH lightness of
0.58 (`$contrast-threshold` in Sass).

- At **build time**, Sass computes it for the palette. This is the fallback.
- At **runtime**, browsers with relative color syntax recompute it live, so
  changing `--eo-color-blue` on `:root` in plain CSS keeps contrast right. On
  another element, set `--eo-on-blue` too, or use `setColor()` with a target.
- From **JavaScript**, `setColor()` and `configure()` apply the same formula.

## Changing the palette

::: code-group

```scss [Sass (build time)]
@use '@eoussama/eomponents' with (
  $colors: (
    blue: #2563eb,      // change
    brand: #6b21a8,     // add → .eo-brand, --eo-color-brand
    brown: null,        // remove
  ),
);
```

```js [JavaScript (runtime)]
import { configure } from "@eoussama/eomponents";



configure({ colors: { blue: "#2563eb" } });
```

```css [CSS (runtime)]
:root {
  --eo-color-blue: #2563eb;   /* change */
}

.eo-brand {
  --eo-accent: #6b21a8;       /* add */
}
```

:::
