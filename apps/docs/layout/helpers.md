# Helpers

Single-purpose classes for the last ten percent. They live in the last cascade
layer and, except for the ones for screen readers, use `!important`, so they always
apply.

## Spacing

`.eo-<property><side>-<step>` from the spacing scale.

| Part | Values |
| --- | --- |
| property | `m` margin · `p` padding |
| side | *(all)* · `t` · `r` · `b` · `l` · `x` · `y` |
| step | `0` – `6` → `0`, `0.25`, `0.5`, `1`, `1.5`, `2.5`, `4rem` |

```html demo
<div class="eo-bg-surface-2 eo-p-4">
  <button class="eo-btn eo-blue">No margin</button>
  <button class="eo-btn eo-blue eo-ml-5">.eo-ml-5</button>
</div>
```

Also: `.eo-mx-auto`, and `.eo-gap-<step>` for [rows, stacks and clusters](/layout/grid#gaps).

## Text

```html demo
<div class="eo-stack eo-gap-1">
  <span class="eo-txt-bold">.eo-txt-bold</span>
  <span class="eo-txt-italic">.eo-txt-italic</span>
  <span class="eo-txt-uppercase">.eo-txt-uppercase</span>
  <span class="eo-txt-underline">.eo-txt-underline</span>
  <span class="eo-txt-muted">.eo-txt-muted</span>
  <span class="eo-txt-mono">.eo-txt-mono</span>
  <span class="eo-txt-truncate" style="max-width: 14rem">.eo-txt-truncate cuts long text with an ellipsis</span>
</div>
```

| Group | Classes |
| --- | --- |
| Alignment | `.eo-txt-left`, `-center`, `-right`, `-justify`, `-start`, `-end` |
| Weight & style | `.eo-txt-bold`, `-thin`, `-italic` |
| Decoration | `.eo-txt-underline`, `-strikethrough`, `-overline`, `-shadow` |
| Case | `.eo-txt-uppercase`, `-lowercase`, `-capitalize` |
| Size | `.eo-txt-sm`, `-lg` |
| Other | `.eo-txt-muted`, `-mono`, `-truncate`, `-reset` |

## Color

For every palette color and alias: `.eo-txt-<color>` and `.eo-bg-<color>`.
Text helpers keep the hue and adapt the lightness to the theme, so even yellow is
readable on white. Background helpers also set a readable text color, which links
and `.eo-txt-*` inside take as well.

Colors close to white or black, such as `.eo-txt-light` and `.eo-txt-dark`, never
adapt. They are for text over a picture or a background of your own.

`.eo-bg-surface` and `.eo-bg-surface-2` bring back the surfaces of the theme, and its
text color.

```html demo
<div class="eo-cluster">
  <span class="eo-txt-red eo-txt-bold">.eo-txt-red</span>
  <span class="eo-txt-green eo-txt-bold">.eo-txt-green</span>
  <span class="eo-bg-violet eo-p-2">.eo-bg-violet</span>
  <span class="eo-bg-yellow eo-p-2">.eo-bg-yellow</span>
  <span class="eo-bg-surface-2 eo-p-2">.eo-bg-surface-2</span>
</div>
```

## Depth

`.eo-depth-1` … `.eo-depth-5` add a soft shadow; `.eo-depth-0` removes it.

```html demo
<div class="eo-cluster eo-gap-4">
  <div class="eo-depth-1 eo-p-3">1</div>
  <div class="eo-depth-2 eo-p-3">2</div>
  <div class="eo-depth-3 eo-p-3">3</div>
  <div class="eo-depth-4 eo-p-3">4</div>
  <div class="eo-depth-5 eo-p-3">5</div>
</div>
```

## Screen readers

| Class | |
| --- | --- |
| `.eo-sr-only` | Hidden visually, still read aloud. |
| `.eo-sr-only-focusable` | The same, but visible while focused, for skip links. |

```html
<a class="eo-sr-only-focusable" href="#main">Skip to content</a>
```
