# Range, select & file

## Range

```html demo
<div class="eo-stack" style="max-width: 24rem">
  <input type="range" class="eo-range eo-blue" value="40" aria-label="Volume" />
  <input type="range" class="eo-range eo-green" value="75" aria-label="Brightness" />
  <input type="range" class="eo-range eo-red" value="60" aria-label="Disabled" disabled />
</div>
```

::: code-group

```tsx [React]
import { Range } from "@eoussama/eomponents-react";



<Range color="blue" min={0} max={100} value={volume} onChange={e => setVolume(+e.target.value)} aria-label="Volume" />;
```

```vue [Vue]
<EoRange v-model="volume" color="blue" min="0" max="100" aria-label="Volume" />
```

```svelte [Svelte]
<Range bind:value={volume} color="blue" min={0} max={100} aria-label="Volume" />
```

```html [Angular]
<input type="range" eoRange color="blue" min="0" max="100" [(ngModel)]="volume" aria-label="Volume" />
```

```razor [Blazor]
<input type="range" class="eo-range eo-blue" min="0" max="100" style="--eo-range-fill: @(volume)%"
       @bind="volume" @bind:event="oninput" aria-label="Volume" />
```

:::

The filled part of the track follows the custom property `--eo-range-fill`
(a percentage). The runtime updates it as the thumb moves. The React, Vue, Svelte
and Angular components do so too, and follow a value you bind. After setting the
value of a plain input from a script, or after a form reset, call
[`syncRange(input)`](/reference/javascript#range).

Without JavaScript the slider still works, just without the fill; you can also
set the property yourself, as the Blazor example does.

## Select

A native `<select>` dressed as a key. The picker itself stays the operating
system's, which is what you want on a phone.

```html demo
<div class="eo-cluster">
  <select class="eo-select" aria-label="Fruit"><option>Banana</option><option>Fig</option><option>Mango</option></select>
  <select class="eo-select eo-blue" aria-label="Color"><option>Blue</option><option>Aqua</option></select>
  <select class="eo-select eo-select--sm" aria-label="Small"><option>Small</option></select>
  <select class="eo-select" aria-label="Disabled" disabled><option>Disabled</option></select>
</div>
```

::: code-group

```tsx [React]
import { Select } from "@eoussama/eomponents-react";



<Select value={fruit} onChange={e => setFruit(e.target.value)} aria-label="Fruit">
  <option value="banana">Banana</option>
  <option value="fig">Fig</option>
</Select>;
```

```vue [Vue]
<EoSelect v-model="fruit" aria-label="Fruit">
  <option value="banana">Banana</option>
  <option value="fig">Fig</option>
</EoSelect>
```

```svelte [Svelte]
<Select bind:value={fruit} aria-label="Fruit">
  <option value="banana">Banana</option>
  <option value="fig">Fig</option>
</Select>
```

```html [Angular]
<select eoSelect [(ngModel)]="fruit" aria-label="Fruit">
  <option value="banana">Banana</option>
  <option value="fig">Fig</option>
</select>
```

```razor [Blazor]
<select class="eo-select" @bind="fruit" aria-label="Fruit">
    <option value="banana">Banana</option>
    <option value="fig">Fig</option>
</select>
```

:::

Modifiers: `--sm`, `--lg`, `--block`. For a select with a floating label, use a
[field](/components/field#textarea-and-select).

## File

```html demo
<div class="eo-stack">
  <input type="file" class="eo-file" aria-label="Attachment" />
  <input type="file" class="eo-file eo-violet" aria-label="Photos" multiple />
</div>
```

::: code-group

```tsx [React]
import { FileInput } from "@eoussama/eomponents-react";



<FileInput color="violet" multiple onChange={e => setFiles(e.target.files)} aria-label="Photos" />;
```

```vue [Vue]
<EoFileInput color="violet" multiple aria-label="Photos" @change="onFiles" />
```

```svelte [Svelte]
<FileInput bind:files color="violet" multiple aria-label="Photos" />
```

```html [Angular]
<input type="file" eoFile color="violet" multiple (change)="onFiles($event)" aria-label="Photos" />
```

```razor [Blazor]
<InputFile class="eo-file eo-violet" OnChange="OnFiles" multiple aria-label="Photos" />
```

:::

## Reference

| Class | On | |
| --- | --- | --- |
| `.eo-range` | `<input type="range">` | `--eo-range-fill` sets the filled part. |
| `.eo-select`, `--sm`, `--lg`, `--block` | `<select>` | |
| `.eo-file` | `<input type="file">` | |

| Component prop | Values |
| --- | --- |
| `color` | palette name, alias or CSS color |
| `size` | `sm` · `md` · `lg`, select only |
| `block` | boolean, select only |

Blazor has no components for these three, so it uses the classes on its own
elements.
