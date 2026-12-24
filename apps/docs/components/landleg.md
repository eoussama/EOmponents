# Landleg

The big landing banner at the top of a page.

```html demo flush
<header class="eo-landleg eo-dark eo-landleg--radial">
  <h1 class="eo-landleg__title">Vivid lightweight stylesheet</h1>
  <p class="eo-landleg__subtitle">Flat colors, chunky keys, and nothing you have to fight.</p>
  <div class="eo-landleg__actions">
    <a class="eo-btn eo-btn--lg eo-yellow" href="#reference">Get started</a>
    <a class="eo-btn eo-btn--lg" href="#reference">Components</a>
  </div>
</header>
```

::: code-group

```tsx [React]
import { Button, Landleg } from "@eoussama/eomponents-react";



<Landleg
  color="dark"
  gradient="radial"
  title="Vivid lightweight stylesheet"
  subtitle="Flat colors, chunky keys, and nothing you have to fight."
  actions={<Button color="yellow" size="lg">Get started</Button>}
/>;
```

```vue [Vue]
<EoLandleg
  color="dark"
  gradient="radial"
  title="Vivid lightweight stylesheet"
  subtitle="Flat colors, chunky keys, and nothing you have to fight."
>
  <template #actions>
    <EoButton color="yellow" size="lg">Get started</EoButton>
  </template>
</EoLandleg>
```

```svelte [Svelte]
<Landleg
  color="dark"
  gradient="radial"
  title="Vivid lightweight stylesheet"
  subtitle="Flat colors, chunky keys, and nothing you have to fight."
>
  {#snippet actions()}
    <Button color="yellow" size="lg">Get started</Button>
  {/snippet}
</Landleg>
```

```html [Angular]
<header
  eoLandleg
  color="dark"
  gradient="radial"
  title="Vivid lightweight stylesheet"
  subtitle="Flat colors, chunky keys, and nothing you have to fight."
>
  <div eoLandlegActions>
    <button eoButton color="yellow" size="lg">Get started</button>
  </div>
</header>
```

```razor [Blazor]
<header class="eo-landleg eo-landleg--radial eo-dark">
    <h1 class="eo-landleg__title">Vivid lightweight stylesheet</h1>
    <p class="eo-landleg__subtitle">Flat colors, chunky keys, and nothing you have to fight.</p>
    <div class="eo-landleg__actions">
        <EoButton Color="yellow" Size="lg">Get started</EoButton>
    </div>
</header>
```

:::

## Colors and gradients

Any accent works; the text color follows. `--linear` and `--radial` add a
gradient derived from the same accent.

```html demo flush
<div class="eo-row eo-gap-0">
  <header class="eo-col eo-col-md-4 eo-landleg eo-landleg--sm eo-blue">
    <h2 class="eo-landleg__title" style="font-size: 1.5rem">Flat</h2>
  </header>
  <header class="eo-col eo-col-md-4 eo-landleg eo-landleg--sm eo-landleg--linear eo-violet">
    <h2 class="eo-landleg__title" style="font-size: 1.5rem">Linear</h2>
  </header>
  <header class="eo-col eo-col-md-4 eo-landleg eo-landleg--sm eo-landleg--radial eo-orange">
    <h2 class="eo-landleg__title" style="font-size: 1.5rem">Radial</h2>
  </header>
</div>
```

## Reference

| Class | |
| --- | --- |
| `.eo-landleg` | The banner, at least 400px tall. |
| `.eo-landleg--sm`, `--lg`, `--full` | 200px, 600px, or the whole viewport. |
| `.eo-landleg--linear`, `--radial` | Gradients. |
| `.eo-landleg--start` | Aligned to the start instead of centered. |
| `.eo-landleg__title`, `__subtitle`, `__actions` | Parts. |

| Component prop | Values |
| --- | --- |
| `color` | palette name, alias or CSS color |
| `size` | `sm` · `md` · `lg` · `full` |
| `gradient` | `linear` · `radial` |
| `align` | `center` · `start` |
| `title`, `subtitle` | text |
| `level` | level of the title, `1` by default |
| `actions` | buttons or links: a prop in React, a slot in Vue, a snippet in Svelte, `<div eoLandlegActions>` in Angular |

Blazor has no component for it, so it uses the plain markup.
