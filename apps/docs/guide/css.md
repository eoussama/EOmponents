# Extending with CSS

You do not need Sass to make EOmponents your own. Its colors, fonts, radii and
spacing are CSS custom properties, and the whole library sits in a
[cascade layer](/guide/getting-started#layered-or-unlayered), so the rules in your
own stylesheet win over its components, whatever their specificity. Only the
[helpers](/layout/helpers), which are `!important`, stay on top.

## Tokens

Set a [design token](/reference/tokens) on `:root` to change it everywhere, or on
any element to change it inside that element.
A palette color is the exception: inside an element, set its text color
`--eo-on-<name>` as well.

```css
:root {
  --eo-radius: 8px;
  --eo-font: 'Inter', system-ui, sans-serif;
}

.marketing {
  --eo-radius: 999px;
  --eo-key-depth: 5px;
}
```

```html demo
<div class="eo-cluster" style="--eo-radius: 999px; --eo-key-depth: 5px">
  <button class="eo-btn eo-blue">Save</button>
  <button class="eo-btn">Cancel</button>
  <span class="eo-cig eo-green">new</span>
</div>
```

## Colors

Change a palette color, point an alias at another one, or add your own: an accent
class only has to set `--eo-accent`. Hover, edge and text colors are worked out
from it.

```css
:root {
  --eo-color-blue: #2563eb;

  --eo-color-primary: var(--eo-color-violet);
  --eo-on-primary: var(--eo-on-violet);
}

.eo-brand {
  --eo-accent: #0d9488;
}
```

```html
<button class="eo-btn eo-brand">Save</button>
<input type="checkbox" role="switch" class="eo-switch eo-brand" aria-label="Wi-Fi" />
```

The framework packages take the name as well, `color="brand"`, because they turn
it into the class `eo-brand`.

## Themes

Select a built-in theme to adjust it. A theme token on `:root` applies whatever the
theme of the page is, but not inside a [themed island](/guide/themes#themed-islands).

```css
[data-eo-theme='dark'] {
  --eo-surface: #000;
}
```

A new theme is one rule. List every [theme token](/guide/themes#theme-tokens): what
you leave out keeps the value of the theme around it, the light one by default.

```css
[data-eo-theme='ocean'] {
  color-scheme: dark;
  --eo-surface: #02202b;
  --eo-surface-2: #063242;
  --eo-surface-3: #0b4257;
  --eo-text: #e0fbff;
  --eo-text-muted: #8fc4d0;
  --eo-border: #135468;
  --eo-neutral: #135468;
  --eo-key-light: rgb(255 255 255 / 0.16);
  --eo-ink-l: 0.88;            /* colored text must be light on this theme */
  --eo-edge-l: max(l, 0.6);    /* and so must borders */
  --eo-focus: #5bc0de;
  --eo-link: #5bc0de;
  --eo-link-visited: #c49cec;
  --eo-link-hover: #8fdcf3;
  --eo-shadow: rgb(0 0 0 / 0.5);
  --eo-backdrop: rgb(0 0 0 / 0.65);
}
```

```html
<html data-eo-theme="ocean">
```

`setTheme("ocean")`, `useTheme()` and `EoThemeService` accept it like any other.

## Components

Restyle a component through its class, or add a modifier of your own.

```css
.eo-btn {
  text-transform: uppercase;
}

.eo-btn--pill {
  padding-inline: 1.5em;
  border-radius: var(--eo-radius-pill);
}
```

```html
<button class="eo-btn eo-btn--pill eo-blue">Save</button>
```

::: warning Your rules also win over the modifiers
`.eo-btn { padding: 1rem }` makes `.eo-btn--sm` just as large. Leave out what should
stay as it is: `.eo-btn:not(.eo-btn--sm)`.
:::

## Your own components

Build them from the same tokens, and they follow the theme and the configuration.
Read the accent with a fallback, and they take every accent class too.

```css
.chip {
  padding: var(--eo-space-1) var(--eo-space-2);
  color: var(--eo-on-accent, var(--eo-text));
  background: var(--eo-accent, var(--eo-surface-2));
  border-radius: var(--eo-radius-pill);
}
```

```html
<span class="chip">Neutral</span>
<span class="chip eo-green">Green</span>
```

A class such as `.eo-brand` above has to set `--eo-on-accent` as well, the text on the
accent, if your own components use it. The ones in the library work it out.

## When you need Sass

Plain CSS changes what the stylesheet contains. [Sass](/guide/sass) decides what goes
into it:

- another prefix than `eo`, or another layer name;
- a smaller file, without the modules you do not use;
- more spacing steps or other breakpoints, with their classes;
- text and background [helpers](/layout/helpers) for your own colors;
- the mixins of the library, such as the key effect and the focus ring.
