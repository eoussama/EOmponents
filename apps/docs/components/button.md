# Button & piano

The signature component: a flat key on a solid edge that compresses when
pressed.

```html demo
<div class="eo-cluster">
  <button class="eo-btn">Default</button>
  <button class="eo-btn eo-blue">Blue</button>
  <button class="eo-btn eo-green">Green</button>
  <button class="eo-btn eo-yellow">Yellow</button>
  <button class="eo-btn eo-red">Red</button>
  <button class="eo-btn eo-dark">Dark</button>
</div>
```

::: code-group

```tsx [React]
import { Button } from "@eoussama/eomponents-react";



<Button color="blue" onClick={save}>Save</Button>;
```

```vue [Vue]
<script setup>
import { EoButton } from '@eoussama/eomponents-vue';
</script>

<template>
  <EoButton color="blue" @click="save">Save</EoButton>
</template>
```

```svelte [Svelte]
<script>
  import { Button } from '@eoussama/eomponents-svelte';
</script>

<Button color="blue" onclick={save}>Save</Button>
```

```html [Angular]
<button eoButton color="blue" (click)="save()">Save</button>
```

```razor [Blazor]
<EoButton Color="blue" OnClick="Save">Save</EoButton>
```

:::

`.eo-btn` works on `<button>`, `<a>` and `<input type="button">`. The loading
state needs one of the first two, as an `<input>` cannot draw the spinner.

## Variants

```html demo
<div class="eo-cluster">
  <button class="eo-btn eo-blue">Solid</button>
  <button class="eo-btn eo-btn--invert eo-blue">Invert</button>
  <button class="eo-btn eo-btn--ghost eo-blue">Ghost</button>
  <button class="eo-btn eo-btn--flat eo-blue">Flat</button>
</div>
```

| Modifier | Look |
| --- | --- |
| *(none)* | Colored face, colored edge. |
| `--invert` | Neutral face, colored label. |
| `--ghost` | No face until hovered. |
| `--flat` | Keeps the face, drops the edge. |

## Sizes

```html demo
<div class="eo-cluster">
  <button class="eo-btn eo-btn--sm eo-green">Small</button>
  <button class="eo-btn eo-green">Medium</button>
  <button class="eo-btn eo-btn--lg eo-green">Large</button>
  <button class="eo-btn eo-btn--icon eo-green" aria-label="Add">+</button>
</div>
```

`--block` stretches a button to its container. Sizes are in `em`, so a button
also follows the font size around it.

## States

```html demo
<div class="eo-cluster">
  <button class="eo-btn eo-blue" disabled>Disabled</button>
  <button class="eo-btn eo-blue" aria-busy="true" aria-disabled="true">Loading</button>
  <button class="eo-btn eo-orange" aria-pressed="true">Pressed</button>
  <a class="eo-btn eo-violet" href="#states">Link</a>
  <a class="eo-btn eo-violet" aria-disabled="true">Disabled link</a>
</div>
```

States are driven by the attributes that already carry the meaning:

| State | Attribute |
| --- | --- |
| Disabled | `disabled`, or `aria-disabled="true"` where `disabled` does not exist (links). |
| Loading | `aria-busy="true"`: keeps the size, hides the label, shows a spinner, and keeps the pointer away. With the [runtime](/reference/javascript#autoinit-root-document), which ignores the keyboard too, add `aria-disabled="true"`, so it is announced as unavailable. The `loading` prop of the components does all of this without the runtime. |
| Toggled on | `aria-pressed="true"`: the key stays down. |

## Piano

`.eo-piano` fuses buttons into one bar of keys. Color the piano to color every
key; a key can still pick its own. Labels wrap on a phone only, so in a narrow
sidebar prefer `--vertical`.

```html demo
<div class="eo-cluster eo-gap-4">
  <div class="eo-piano eo-blue" role="group" aria-label="Alignment">
    <button class="eo-btn">Left</button>
    <button class="eo-btn" aria-pressed="true">Center</button>
    <button class="eo-btn">Right</button>
  </div>

  <div class="eo-piano" role="group" aria-label="Document">
    <button class="eo-btn">Save</button>
    <button class="eo-btn">Duplicate</button>
    <button class="eo-btn eo-red">Delete</button>
  </div>

  <div class="eo-piano eo-piano--vertical eo-dark" role="group" aria-label="Zoom">
    <button class="eo-btn" aria-label="Zoom in">+</button>
    <button class="eo-btn" aria-label="Zoom out">−</button>
  </div>
</div>
```

::: code-group

```tsx [React]
import { Button, Piano } from "@eoussama/eomponents-react";



<Piano color="blue" aria-label="Alignment">
  <Button>Left</Button>
  <Button aria-pressed>Center</Button>
  <Button>Right</Button>
</Piano>;
```

```vue [Vue]
<EoPiano color="blue" aria-label="Alignment">
  <EoButton>Left</EoButton>
  <EoButton aria-pressed="true">Center</EoButton>
  <EoButton>Right</EoButton>
</EoPiano>
```

```svelte [Svelte]
<Piano color="blue" aria-label="Alignment">
  <Button>Left</Button>
  <Button aria-pressed="true">Center</Button>
  <Button>Right</Button>
</Piano>
```

```html [Angular]
<div eoPiano color="blue" aria-label="Alignment">
  <button eoButton>Left</button>
  <button eoButton aria-pressed="true">Center</button>
  <button eoButton>Right</button>
</div>
```

```razor [Blazor]
<EoPiano Color="blue" aria-label="Alignment">
    <EoButton>Left</EoButton>
    <EoButton aria-pressed="true">Center</EoButton>
    <EoButton>Right</EoButton>
</EoPiano>
```

:::

Modifiers: `--vertical`, `--block`. Give the group `role="group"` and a label;
the components set the role.

## Reference

| Class | |
| --- | --- |
| `.eo-btn` | The button. |
| `.eo-btn--invert`, `--ghost`, `--flat` | Variants. |
| `.eo-btn--sm`, `--lg` | Sizes. |
| `.eo-btn--block` | Full width. |
| `.eo-btn--icon` | Square, for a single icon. |
| `.eo-piano`, `--vertical`, `--block` | Button group. |

| Custom property | Default | |
| --- | --- | --- |
| `--eo-accent` | `--eo-neutral` | Face color. |
| `--eo-btn-depth` | `--eo-key-depth` | Height of the edge. |
| `--eo-radius` | `3px` | Corner radius. |

| Component prop | Values |
| --- | --- |
| `color` | palette name, alias or CSS color |
| `variant` | `solid` · `invert` · `ghost` · `flat` |
| `size` | `sm` · `md` · `lg` |
| `block`, `icon`, `loading` | boolean |
| `type` | `button` by default, so it never submits a form by accident (set it yourself in Angular) |

| Piano prop | Values |
| --- | --- |
| `color` | palette name, alias or CSS color |
| `vertical`, `block` | boolean |
