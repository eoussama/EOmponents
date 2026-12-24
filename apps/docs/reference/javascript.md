# JavaScript API

```js
import { classes, configure, setTheme, tabs } from "@eoussama/eomponents";
```

The runtime is optional, depends only on
[`@eoussama/core`](https://www.npmjs.com/package/@eoussama/core) and is safe to
import on the server: functions that need a document do nothing without one. The
React, Vue, Svelte and Angular packages re-export the common parts.

With a script tag, the same API is on the `EOmponents` global. That is also how to
reach it from Blazor, through JS interop.

## Configuration

### `configure(config)`

Applies a configuration and returns a function that undoes it.

```ts
const restore = configure({
  prefix: "eo", // only if you changed $prefix in Sass
  theme: "dark",
  colors: { blue: "#2563eb" },
  tokens: { radius: "8px" },
  spacing: { 3: "1.25rem" },
  target: document.documentElement, // default
});
```

| Function | |
| --- | --- |
| `setToken(name, value, target?)` | Sets `--eo-<name>`. |
| `unsetToken(name, target?)` | Removes it again. |
| `getToken(name, target?)` | Reads the computed value. |
| `setColor(name, value, target?)` | Sets `--eo-color-<name>` and the matching `--eo-on-<name>`. |
| `unsetColor(name, target?)` | Removes both. |
| `setPrefix(prefix)` / `getPrefix()` | The prefix used for classes, properties and attributes. |

## Themes

| Function | |
| --- | --- |
| `setTheme(theme, target?)` | `'light'`, `'dark'`, `'auto'`, a custom theme, or `null` to reset. |
| `getTheme(target?)` | The attribute's value, or `null`. |
| `resolveTheme(target?)` | What is painted: `auto`, or no theme at all, becomes `light` or `dark`. |
| `toggleTheme(target?)` | Switches between light and dark; returns the new theme. |
| `onThemeChange(listener, target?)` | Calls `listener({ theme, resolved })` on every change, including the operating system switching under `auto`, and the theme around an element that has none. Returns an unsubscribe function. |
| `rememberTheme(key = 'eo-theme', target?)` | Restores the theme from `localStorage` and saves it on change. Returns a function that stops saving. |

`setTheme()` dispatches a bubbling `eo:themechange` event with `{ theme, resolved }`
in `event.detail`. Components switch at once, without transitions.

## Behaviors

### `autoInit(root = document)`

Wires up everything driven by markup. Call it again, with the inserted element,
after adding markup later. Importing `@eoussama/eomponents/auto`, or using the
script tag, calls it once when the page is ready.

| Markup | Effect |
| --- | --- |
| `[data-eo-tabs]` | Accessible [tabs](/components/tabs). |
| `input.eo-range` | Fills the track, and updates it as the thumb moves. |
| `[data-eo-open="<id>"]` | Opens that `<dialog>` as a modal. |
| `[data-eo-close]` | Closes the enclosing `<dialog>`. Its value, or that of the button, becomes the `returnValue`. |
| `<dialog data-eo-dismissible>` | Closes on backdrop click. |
| `[data-eo-theme-toggle]` | Switches between light and dark. |
| `.eo-btn[aria-busy="true"]` | Ignores clicks, from the keyboard too. |

### `tabs(element, options?)`

```ts
const controller = tabs(element, {
  selected: 0, // default: the tab marked aria-selected="true", else the first enabled one
  activation: "auto", // or 'manual'
  onChange: ({ index, tab, panel }) => {},
  observe: true, // pick up tabs that are added, removed or disabled later
});

controller.selected; // current index, -1 when there is none
controller.select(2, { focus: true });
controller.refresh();
controller.destroy();
```

A change also dispatches a bubbling `eo:change` event with `{ index, tab, panel }`
in `event.detail`. `select(index, { silent: true })` skips both the event and
`onChange`.

Calling `tabs()` twice on the same element returns the same controller, and ignores
the options of the second call.

### `dialog(element, options?)`

A thin helper around the native element.

```ts
const controller = dialog(element, {
  dismissOnBackdrop: true, // default: false
  onClose: (returnValue) => {},
});

controller.open();
controller.close("saved");
controller.destroy();
```

`syncDialog(element, open, returnValue?)` only opens the dialog as a modal or
closes it, and does nothing when it already is in that state. Both also measure
the scrollbar that is about to go away (`--eo-scrollbar`), so the page behind does
not move.

`isBackdropClick(dialog, event)` tells whether a click landed outside the box of the
dialog.

### `blockClick(event)`

Cancels a click before anything else hears about it. For a loading button in your
own component: listen in the capture phase, and call it while loading.

### `headingTag(level)`

The tag of a heading, `"h1"` to `"h6"`, whatever comes in. For a heading level that is
a property of your own component.

### Range

| Function | |
| --- | --- |
| `syncRange(input)` | Updates `--eo-range-fill` from the input's value. |
| `rangePercent(input)` | The value as a percentage of the track. |

## Class builders

The functions the JavaScript framework packages are built on. Use them in any
template. Blazor has the same in C#: `Eo.Block()`, `Eo.Element()` and `Eo.Accent()`.

```js
classes.btn({ color: "blue", size: "lg", variant: "invert" });
// "eo-btn eo-btn--invert eo-btn--lg eo-blue"

classes.cig({ round: true }); // "eo-cig eo-cig--round"
classes.fieldInput(); // "eo-field__input"
```

There is one per component and part: `btn`, `piano`, `cig`, `field`,
`fieldBox`, `fieldInput`, `fieldLabel`, `fieldHint`, `fieldError`, `check`,
`checkbox`, `radio`, `switch`, `range`, `select`, `file`, `alert`,
`alertTitle`, `card`, `cardMedia`, `cardHeader`, `cardBody`, `cardFooter`,
`landleg`, `landlegTitle`, `landlegSubtitle`, `landlegActions`, `dialog`,
`dialogHeader`, `dialogTitle`, `dialogClose`, `dialogBody`, `dialogFooter`,
`disclosure`, `disclosureBody`, `accordion`, `tabs`, `tabsList`, `tabsTab`,
`tabsPanel`, `progress`, `spinner`.

| Function | |
| --- | --- |
| `cx(...values)` | Joins class names; accepts strings, arrays and `{ name: condition }`. |
| `block(name, modifiers?, color?)` | Classes of a component of your own: `block('chip', { lg: true }, 'blue')` is `'eo-chip eo-chip--lg eo-blue'`. |
| `element(block, name)` | Class of a part: `element('chip', 'icon')` is `'eo-chip__icon'`. |
| `cls(name)`, `prop(name)`, `data(name)` | `eo-<name>`, `--eo-<name>` and `data-eo-<name>`, with the current prefix. |
| `isPaletteName(color)` | Whether a color is applied as a class. |
| `accentClass(color)` | `'eo-blue'` for a palette name, `''` for a CSS color. |
| `accentStyle(color)` | `{ '--eo-accent': …, '--eo-on-accent': … }` for a CSS color, `undefined` for a palette name. |
| `accentCss(color)` | The same as a declaration string. |

A `color` is treated as a palette name when it is a plain word (`blue`,
`brand-2`) and as a CSS color otherwise (`#0d9488`, `rgb(…)`, `var(--x)`). To
use a CSS named color that is not in your palette, write it another way,
`#663399` rather than `rebeccapurple`, or set `--eo-accent` yourself.

`accentStyle()` sets `--eo-on-accent` for hex, `rgb()`, `hsl()`, `hwb()`, `oklch()`
and `color(srgb …)`. For other formats and for `var(--x)` it sets only `--eo-accent`,
and the stylesheet derives the text color in browsers that support
[relative colors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors/Relative_colors).

## Color utilities

| Function | |
| --- | --- |
| `onColor(color)` | The ink for text on `color`, or `null` if it cannot be parsed. |
| `contrast(a, b)` | WCAG contrast ratio, or `null` if one of them cannot be parsed. |
| `parseColor(color)` | sRGB channels, 0 – 255, or `null` if it cannot be parsed. |
| `toOklch([r, g, b])` | `{ l, c, h }`. |
| `luminance([r, g, b])` | WCAG relative luminance. |

## Constants and types

| Constant | |
| --- | --- |
| `THEME_EVENT` | `'eo:themechange'` |
| `TABS_EVENT` | `'eo:change'` |
| `CONTRAST_THRESHOLD` | `0.58`, the default of `$contrast-threshold`. |

The types are exported too: `IEoConfig`, `TEoTheme`, `IThemeChangeDetail`, `TEoColor`,
`TEoPaletteColor`, `TRgb`, `TEoSize`, `TEoHeadingLevel`, `TClassValue`,
`ITabsBehaviorOptions`, `ITabsController`, `ITabsChangeDetail`,
`IDialogBehaviorOptions`, `IDialogController`, and the options of each class builder,
such as `IBtnOptions`.
