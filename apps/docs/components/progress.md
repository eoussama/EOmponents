# Progress & spinner

## Progress

The native `<progress>` element. Leave out `value` when you cannot tell how far
along things are.

```html demo
<div class="eo-stack" style="max-width: 28rem">
  <progress class="eo-progress eo-green" value="64" max="100" aria-label="Upload"></progress>
  <progress class="eo-progress eo-blue" value="20" max="100" aria-label="Download"></progress>
  <progress class="eo-progress eo-orange" aria-label="Working"></progress>
</div>
```

::: code-group

```tsx [React]
import { Progress } from "@eoussama/eomponents-react";



<Progress color="green" value={64} max={100} aria-label="Upload" />;
```

```vue [Vue]
<EoProgress color="green" :value="64" max="100" aria-label="Upload" />
```

```svelte [Svelte]
<Progress color="green" value={64} max={100} aria-label="Upload" />
```

```html [Angular]
<progress eoProgress color="green" [value]="64" max="100" aria-label="Upload"></progress>
```

:::

## Spinner

Sizes with `font-size`; takes the accent or, without one, the color of the text
around it.

```html demo
<div class="eo-cluster eo-gap-4">
  <span class="eo-spinner eo-spinner--sm" role="status" aria-label="Loading"></span>
  <span class="eo-spinner" role="status" aria-label="Loading"></span>
  <span class="eo-spinner eo-spinner--lg eo-blue" role="status" aria-label="Loading"></span>
  <span class="eo-txt-red"><span class="eo-spinner" role="status" aria-label="Loading"></span> Inherits the text color</span>
  <button class="eo-btn eo-blue" aria-busy="true" aria-disabled="true">Saving</button>
</div>
```

::: code-group

```tsx [React]
import { Spinner } from "@eoussama/eomponents-react";



<Spinner color="blue" size="lg" label="Loading results" />;
```

```vue [Vue]
<EoSpinner color="blue" size="lg" label="Loading results" />
```

```svelte [Svelte]
<Spinner color="blue" size="lg" label="Loading results" />
```

```html [Angular]
<eo-spinner color="blue" size="lg" label="Loading results" />
```

:::

A button shows its own spinner with `aria-busy="true"` — see
[button states](/components/button#states).

## Reference

| Class | On | |
| --- | --- | --- |
| `.eo-progress` | `<progress>` | Label it with `aria-label`. |
| `.eo-spinner`, `--sm`, `--lg` | any inline element | Give it `role="status"` and a label. |

Under `prefers-reduced-motion`, both animations slow down rather than stop.
