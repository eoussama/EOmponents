# Migrating from v1

Version 2 is a rewrite. The look is recognizably the same, with flat colors, the
key under buttons and the thick edge on fields, but the architecture changed.

## What changed

| | v1 | v2 |
| --- | --- | --- |
| Source | Less | Sass modules (`@use … with()`) |
| Class names | bare (`.btn`, `.blue`) | prefixed (`.eo-btn`, `.eo-blue`) |
| Colors | one rule set per color, compiled in | one accent, derived at runtime |
| Theming | recompile | custom properties, `data-eo-theme`, `configure()` |
| Form controls | `<div>` wrappers driven by a script | native inputs, no script |
| Fonts | Roboto imported from Google Fonts | Roboto first in the stack, loaded by you if wanted |
| Cascade | global element styles | cascade layers, small page defaults (`base`), element styles opt-in (`.eo-prose`) |
| Packages | one stylesheet | core + React, Vue, Svelte, Angular, Blazor |

## Class map

| v1 | v2 |
| --- | --- |
| `.btn` | `.eo-btn` |
| `.btn.blue` | `.eo-btn.eo-blue` |
| `.btn.invert` | `.eo-btn.eo-btn--invert` |
| `.btn.large` / `.small` | `.eo-btn--lg` / `.eo-btn--sm` |
| `.btn.disabled` | `disabled` attribute, or `aria-disabled="true"` on links |
| `div.piano > div.btns > .btn` | `.eo-piano > .eo-btn` |
| `.piano.vertical` | `.eo-piano--vertical` |
| `.cig`, `.cig.round`, `.cig.invert` | `.eo-cig`, `.eo-cig--round`, `.eo-cig--invert` |
| `div.textbox` + script | [`.eo-field`](/components/field), no script |
| `div.checkbox.checked` + script | `<input type="checkbox" class="eo-checkbox">` |
| `div.radio` + script | `<input type="radio" class="eo-radio">` |
| `input.range` | `<input type="range" class="eo-range">` |
| `div.file` | `<input type="file" class="eo-file">` |
| `ul.list` | `.eo-list` |
| `.table.strips`, `.table.border` | `.eo-table--striped`, `.eo-table--bordered` |
| `.landleg`, `.landleg.full` | `.eo-landleg`, `.eo-landleg--full` |
| `.landleg.radial-gradient` | `.eo-landleg--radial` |
| `.landleg .body` | `.eo-landleg__title`, `__subtitle`, `__actions` |
| `.container`, `.content` | `.eo-container`, `.eo-content` |
| `.cols > .col` | [`.eo-row > .eo-col`](/layout/grid) |
| `hr.fade` | `.eo-hr.eo-hr--fade` |
| `.txt-center`, `.txt-bold`… | `.eo-txt-center`, `.eo-txt-bold`… |
| `.txt-light` (the color) | `.eo-txt-light`. For a light weight, `.eo-txt-thin` is new |
| `.txt-blue`, `.bg-blue` | `.eo-txt-blue`, `.eo-bg-blue` |
| `.mt-6`, `.p-3`… | `.eo-mt-6`, `.eo-p-3`… *(the scale changed, see below)* |
| bare `a`, `kbd`, `blockquote`, `table`… | inside `.eo-prose`, or `.eo-link`, `.eo-kbd`, `.eo-quote`, `.eo-table`… |

## Things to watch

**Buttons no longer carry a margin.** v1 buttons had `margin: 5px`. Space them
with `.eo-cluster`, `.eo-stack` or a `gap`.

**The spacing scale is no longer ×10px.** Steps are now `0.25`, `0.5`, `1`,
`1.5`, `2.5` and `4rem`. To keep the old scale:

```scss
@use '@eoussama/eomponents' with (
  $spacing: (1: 10px, 2: 20px, 3: 30px, 4: 40px, 5: 50px, 6: 60px),
);
```

**Text on colors changed.** v1 put white text on mid-tone colors such as
blue, which fails contrast. v2 picks the readable ink; blue buttons now carry
dark text. To decide differently for a color, set `--eo-on-blue` yourself.

**Element styles are opt-in.** v1 styled every `a`, `hr` and `*` on the page.
v2 only sets page defaults: the font, text and background colors of `<html>`, no
margin on `<body>`, `box-sizing`, the code font, the focus ring and the selection
color. Leave those out too with `$exclude: (base)`. Links, rules, tables and the rest
are styled inside `.eo-prose`, or with their class.

**Keep the short names if you want them.** The prefix is yours to choose, but it
cannot be empty: `$prefix: 'e'` is as short as it gets.
