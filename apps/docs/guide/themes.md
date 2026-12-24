# Themes

A theme is a set of surface, text and border tokens. One attribute selects it.

```html
<html data-eo-theme="dark">
```

| Value | Result |
| --- | --- |
| *(no attribute)* | The default theme: `light` unless you changed `$theme`. |
| `light` / `dark` | That theme. |
| `auto` | Follows the operating system. |
| *your own* | Any theme you declared, in CSS or in Sass. |

## Themed islands

The attribute works on any element, and themes nest. Put it on the area around your
controls rather than on a single one, whose focus outline would take its color from
one theme and sit on another.

```html demo
<div class="eo-row eo-row--auto">
  <section data-eo-theme="light" style="padding: 1.25rem; background: var(--eo-surface); border: 1px solid var(--eo-border); border-radius: 10px">
    <p class="eo-txt-muted" style="margin-top: 0">light</p>
    <button class="eo-btn">Default</button>
    <button class="eo-btn eo-blue">Blue</button>
  </section>
  <section data-eo-theme="dark" style="padding: 1.25rem; background: var(--eo-surface); border: 1px solid var(--eo-border); border-radius: 10px">
    <p class="eo-txt-muted" style="margin-top: 0">dark</p>
    <button class="eo-btn">Default</button>
    <button class="eo-btn eo-blue">Blue</button>
  </section>
</div>
```

## Switching at runtime

```js
import { rememberTheme, setTheme, toggleTheme } from "@eoussama/eomponents";



setTheme("dark"); // or 'light', 'auto', a custom theme, null to reset
toggleTheme(); // light ⇄ dark
rememberTheme(); // restore from localStorage now, save on every change
```

Without writing JavaScript, a toggle is one attribute away (with the runtime
loaded):

```html
<button class="eo-btn" data-eo-theme-toggle>Toggle theme</button>
```

The framework packages expose the same thing idiomatically: `useTheme()` in
React, Vue and Svelte, `EoThemeService` in Angular. Blazor has no service for it:
use the attribute above, or call `EOmponents.setTheme()` through JS interop.

::: tip Avoiding a flash
Call `rememberTheme()` in a small inline script in `<head>`, before the page
paints, or set `data-eo-theme` on the server.
:::

## Following the system by default

```scss
@use '@eoussama/eomponents' with ($theme: 'auto');
```

Pages without the attribute then follow `prefers-color-scheme`.

## Your own theme

Declare it in Sass, as below, or in [plain CSS](/guide/css#themes), where you list
every token. In Sass, list only what you change: tokens you leave out come from the
built-in theme with the same `scheme`, `dark` when it says so, else `light`.

```scss
@use '@eoussama/eomponents' with (
  $themes: (
    ocean: (
      scheme: dark,            // sets `color-scheme`
      surface: #02202b,
      surface-2: #063242,
      surface-3: #0b4257,
      text: #e0fbff,
      text-muted: #8fc4d0,
      border: #135468,
      neutral: #135468,
      ink-l: 0.88,             // colored text must be light on this theme
      focus: #5bc0de,
      link: #5bc0de,
    ),
  ),
);
```

```html
<html data-eo-theme="ocean">
```

Built-in themes can be adjusted the same way: `$themes: (dark: (surface: #000))`.

## Theme tokens

| Token | Purpose |
| --- | --- |
| `--eo-surface` | Page background. |
| `--eo-surface-2` | Raised or muted areas: footers, stripes, code. |
| `--eo-surface-3` | Wells and tracks: switch, range, progress. |
| `--eo-text` | Text. |
| `--eo-text-muted` | Secondary text, hints. |
| `--eo-border` | Borders and dividers. |
| `--eo-neutral` | Face of uncolored buttons and cigs. |
| `--eo-key-light` | Highlight along the top of buttons and keys. |
| `--eo-ink-l` | OKLCH lightness (0 – 1) of colored text on surfaces: field labels, alert titles, inverted buttons. Low for light themes, high for dark ones. |
| `--eo-edge-l` | OKLCH lightness of borders and indicators that must stand out: `min(l, 0.6)` on light themes, `max(l, 0.6)` on dark ones, where `l` is the color's own. |
| `--eo-focus` | Focus ring. |
| `--eo-shadow` | Shadow color. |
| `--eo-backdrop` | Dialog backdrop. |
| `--eo-link`, `--eo-link-visited`, `--eo-link-hover` | Links. |
