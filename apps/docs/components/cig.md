# Cig

A small label, badge or tag.

```html demo
<div class="eo-cluster">
  <span class="eo-cig">default</span>
  <span class="eo-cig eo-blue">blue</span>
  <span class="eo-cig eo-green eo-cig--round">round</span>
  <span class="eo-cig eo-red eo-cig--invert">invert</span>
  <span class="eo-cig eo-yellow eo-cig--invert eo-cig--round">invert round</span>
</div>
```

::: code-group

```tsx [React]
import { Cig } from "@eoussama/eomponents-react";



<Cig color="green" round>new</Cig>;
```

```vue [Vue]
<EoCig color="green" round>new</EoCig>
```

```svelte [Svelte]
<Cig color="green" round>new</Cig>
```

```html [Angular]
<span eoCig color="green" round>new</span>
```

```razor [Blazor]
<EoCig Color="green" Round>new</EoCig>
```

:::

## Sizes

Cigs size with the text around them; `--sm` and `--lg` nudge that.

```html demo
<div class="eo-cluster">
  <span class="eo-cig eo-violet eo-cig--sm">small</span>
  <span class="eo-cig eo-violet">medium</span>
  <span class="eo-cig eo-violet eo-cig--lg">large</span>
  <button class="eo-btn eo-dark">Inbox <span class="eo-cig eo-cig--round eo-red">3</span></button>
</div>
```

## Reference

| Class | |
| --- | --- |
| `.eo-cig` | The cig. |
| `.eo-cig--round` | Pill shape. |
| `.eo-cig--invert` | Soft background, colored text and border. |
| `.eo-cig--sm`, `--lg` | Sizes. |

| Component prop | Values |
| --- | --- |
| `color` | palette name, alias or CSS color |
| `variant` | `solid` · `invert` |
| `size` | `sm` · `md` · `lg` |
| `round` | boolean |
