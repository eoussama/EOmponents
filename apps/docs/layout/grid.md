# Grid & flow

## Container

`.eo-container` centers content and pads the sides, up to `--eo-container`
(1200px). `--narrow` is for reading widths, `--fluid` removes the cap.
`.eo-content` pads a block on all sides.

## Grid

Twelve columns on CSS grid.

```html demo
<div class="eo-row">
  <div class="eo-col eo-col-md-8 eo-bg-surface-2 eo-p-3">.eo-col-md-8</div>
  <div class="eo-col eo-col-md-4 eo-bg-surface-2 eo-p-3">.eo-col-md-4</div>
  <div class="eo-col eo-col-sm-6 eo-col-lg-3 eo-bg-surface-2 eo-p-3">sm-6 · lg-3</div>
  <div class="eo-col eo-col-sm-6 eo-col-lg-3 eo-bg-surface-2 eo-p-3">sm-6 · lg-3</div>
  <div class="eo-col eo-col-sm-6 eo-col-lg-3 eo-bg-surface-2 eo-p-3">sm-6 · lg-3</div>
  <div class="eo-col eo-col-sm-6 eo-col-lg-3 eo-bg-surface-2 eo-p-3">sm-6 · lg-3</div>
</div>
```

| Class | |
| --- | --- |
| `.eo-row` | The grid. |
| `.eo-col` | A cell, full width by default. |
| `.eo-col-<n>` | Spans *n* of 12 columns. |
| `.eo-col-<breakpoint>-<n>` | Spans *n* columns from that breakpoint up. |

| Breakpoint | From |
| --- | --- |
| `sm` | 480px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |

Breakpoints are [Sass configuration](/guide/sass): `$breakpoints: (md: 800px)`.

### Auto grid

`.eo-row--auto` needs no column classes. Children share the row equally and wrap
once they would be narrower than `--eo-col-min` (14rem unless you say
otherwise).

```html demo
<div class="eo-row eo-row--auto" style="--eo-col-min: 9rem">
  <div class="eo-bg-surface-2 eo-p-3">One</div>
  <div class="eo-bg-surface-2 eo-p-3">Two</div>
  <div class="eo-bg-surface-2 eo-p-3">Three</div>
  <div class="eo-bg-surface-2 eo-p-3">Four</div>
</div>
```

## Flow

Two small layouts cover most spacing needs.

```html demo
<div class="eo-stack eo-gap-4">
  <div class="eo-cluster">
    <span class="eo-cig eo-blue">cluster</span>
    <span class="eo-cig eo-green">wraps</span>
    <span class="eo-cig eo-orange">and</span>
    <span class="eo-cig eo-pink">aligns</span>
  </div>
  <div class="eo-cluster eo-cluster--between">
    <strong>Between</strong>
    <button class="eo-btn eo-blue">Action</button>
  </div>
  <div class="eo-cluster eo-cluster--end">
    <button class="eo-btn eo-btn--ghost">Cancel</button>
    <button class="eo-btn eo-green">Save</button>
  </div>
</div>
```

| Class | |
| --- | --- |
| `.eo-stack` | Children in a column, evenly spaced. |
| `.eo-cluster` | Children in a row that wraps, vertically centered. `--center`, `--end`, `--between` justify. |
| `.eo-center` | Centers a single child both ways. |

## Gaps

Rows, stacks and clusters read `--eo-gap`. Set it directly, or use a helper from
the spacing scale: `.eo-gap-0` … `.eo-gap-6`.

```html
<div class="eo-row eo-gap-5">…</div>
<div class="eo-stack" style="--eo-gap: 3px">…</div>
```
