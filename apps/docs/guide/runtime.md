# Runtime configuration

Components read their colors, radii, spacing and transitions from **CSS custom
properties**. That makes the whole library configurable after it shipped, from
CSS or with a few lines of JavaScript.

<TokenPlayground />

## With CSS

Override a property where you want the change to apply. For a palette color, that is
`:root`: on any other element, set its text color `--eo-on-<name>` as well.

```css
:root {
  --eo-radius: 8px;
  --eo-key-depth: 5px;
  --eo-color-blue: #2563eb;
  --eo-font: 'Inter', system-ui, sans-serif;
}

/* …or only for part of the page */
.marketing {
  --eo-radius: 999px;
}
```

## With JavaScript

`configure()` sets the same properties and returns a function that undoes
exactly what it changed. The prefix is the exception: it stays.

```js
import { configure } from "@eoussama/eomponents";



const restore = configure({
  theme: "dark",
  colors: { blue: "#2563eb" },
  tokens: { "radius": "8px", "key-depth": "5px" },
  spacing: { 3: "1.25rem" },
});

restore(); // back to how it was
```

Pass `target` to scope a configuration to one element. This is how the
playground above leaves the rest of this page alone.

```js
configure({ target: document.querySelector(".preview"), theme: "dark" });
```

Single values have their own helpers:

```js
import { getToken, setColor, setToken } from "@eoussama/eomponents";



setToken("radius", "8px");
getToken("radius"); // "8px"
setColor("blue", "#2563eb"); // also updates --eo-on-blue
```

## Per element

Many components expose their own properties, on top of the global tokens.

```html demo
<div class="eo-cluster">
  <button class="eo-btn eo-blue" style="--eo-btn-depth: 8px">Deep key</button>
  <button class="eo-btn eo-green" style="--eo-radius: 999px">Pill</button>
  <button class="eo-btn" style="--eo-accent: #0d9488">Custom accent</button>
  <input type="checkbox" role="switch" class="eo-switch eo-orange" style="--eo-switch-w: 3.4em" checked aria-label="Wide switch" />
</div>
```

## What can change

Everything listed in [Design tokens](/reference/tokens): fonts, radii, the key
depth, motion, the focus ring, the palette, the spacing scale and every theme
color.

What **cannot** change at runtime is anything that decides which CSS exists:
the prefix, the cascade layer, which modules are included, the breakpoints, and
the classes and helpers of each palette color. Those are
[Sass configuration](/guide/sass). An accent class of your own is
[one CSS rule](/guide/css#colors).
