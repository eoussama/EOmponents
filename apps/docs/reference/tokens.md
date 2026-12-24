# Design tokens

Every token is a custom property on `:root`. Change one in CSS, with
[`configure()`](/guide/runtime), or set its default in
[Sass](/guide/sass) with `$tokens`, `$spacing`, `$colors`, `$semantic` or `$themes`.

The names below drop the prefix: `radius` is `--eo-radius`, and `radius` again
in `$tokens: (radius: 8px)`, `eo.token(radius)` and `setToken('radius', '8px')`.

## General

| Token | Default | |
| --- | --- | --- |
| `font` | `"Roboto", system-ui, …` | Text font stack. |
| `font-mono` | `ui-monospace, "SF Mono", …` | Code font stack. |
| `font-size` | `1rem` | Base size (applied by the `base` module). |
| `line-height` | `1.6` | Base line height. |
| `radius` | `3px` | Corners of controls. |
| `radius-lg` | `10px` | Corners of surfaces; the far corner of fields. |
| `radius-pill` | `999px` | Fully rounded. |
| `border-width` | `1px` | Borders of controls and surfaces. |
| `key-depth` | `3px` | Height of the edge under buttons and keys. |
| `focus-width` | `2px` | Focus ring thickness. |
| `focus-offset` | `2px` | Gap between element and ring. |
| `duration` | `0.2s` | Transitions. |
| `duration-slow` | `0.5s` | For your own transitions; no component uses it. |
| `ease` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Easing of the transitions. |
| `container` | `1200px` | Width of `.eo-container`. |

## Spacing

| Token | Default |
| --- | --- |
| `space-0` | `0` |
| `space-1` | `0.25rem` |
| `space-2` | `0.5rem` |
| `space-3` | `1rem` |
| `space-4` | `1.5rem` |
| `space-5` | `2.5rem` |
| `space-6` | `4rem` |

Add steps in Sass (`$spacing: (7: 6rem)`) and the helpers follow: `.eo-mt-7`.

## Palette

For each color: `color-<name>` and `on-<name>`.

| Token | Default |
| --- | --- |
| `color-light` | `#f5f5f5` |
| `color-dark` | `#1f2931` |
| `color-gray` | `#808080` |
| `color-blue` | `#428bca` |
| `color-aqua` | `#5bc0de` |
| `color-green` | `#5cb85c` |
| `color-yellow` | `#f8b806` |
| `color-orange` | `#ff5100` |
| `color-red` | `#e73232` |
| `color-pink` | `#f25bc3` |
| `color-violet` | `#773aac` |
| `color-brown` | `#904d24` |

The aliases `color-primary`, `color-info`, `color-success`, `color-warning` and
`color-danger` point at palette entries. Each has its `on-<alias>` too.

## Theme

These change with [`data-eo-theme`](/guide/themes).

| Token | Light | Dark |
| --- | --- | --- |
| `surface` | `#ffffff` | `#141a20` |
| `surface-2` | `#f5f5f5` | `#1f2931` |
| `surface-3` | `#e8e8e8` | `#2a3742` |
| `text` | `#1f2931` | `#f5f5f5` |
| `text-muted` | `#56626c` | `#a3b0ba` |
| `border` | `#d5d9dc` | `#364552` |
| `neutral` | `#dcdcdc` | `#3a4a58` |
| `key-light` | `transparent` | `rgb(255 255 255 / 0.16)` |
| `on-neutral` | *derived* | *derived* |
| `ink-l` | `0.45` | `0.86` |
| `edge-l` | `min(l, 0.6)` | `max(l, 0.6)` |
| `focus` | `#2a669b` | `#7db6e6` |
| `link` | `#2a669b` | `#7db6e6` |
| `link-visited` | `#773aac` | `#c49cec` |
| `link-hover` | `#176780` | `#8fdcf3` |
| `shadow` | `rgb(31 41 49 / 0.18)` | `rgb(0 0 0 / 0.5)` |
| `backdrop` | `rgb(31 41 49 / 0.55)` | `rgb(0 0 0 / 0.65)` |

## Per component

Set on the element itself, in `style` or in a rule for its class. Only `--eo-gap`,
`--eo-col-min` and the size of a switch can also come from an ancestor, such as its label.

| Property | Component | |
| --- | --- | --- |
| `--eo-accent` | all | The accent color. Not inherited. |
| `--eo-on-accent` | all | Text on the accent; derived when unset. |
| `--eo-btn-depth` | button | Height of the edge. |
| `--eo-field-edge` | field | Width of the thick edge. |
| `--eo-field-inset` | field | Space between the edge and the text. |
| `--eo-switch-w`, `--eo-switch-h` | switch | Track size. |
| `--eo-range-fill` | range | Filled part of the track, as a percentage. |
| `--eo-scrollbar` | dialog | Width of the scrollbar of the page, set by the runtime. |
| `--eo-gap` | row, stack, cluster | Space between children. |
| `--eo-col-min` | auto row | Narrowest a column may get. |
