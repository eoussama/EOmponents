# Alert

A callout for messages that should stand out from the page.

```html demo
<div class="eo-stack">
  <div class="eo-alert">
    <p class="eo-alert__title">Heads up</p>
    A neutral callout with no color.
  </div>
  <div class="eo-alert eo-success" role="status">
    <p class="eo-alert__title">Saved</p>
    Your changes are live.
  </div>
  <div class="eo-alert eo-danger" role="alert">
    <p class="eo-alert__title">Payment failed</p>
    Check the card number and try again.
  </div>
</div>
```

::: code-group

```tsx [React]
import { Alert } from "@eoussama/eomponents-react";



<Alert color="danger" title="Payment failed" role="alert">
  Check the card number and try again.
</Alert>;
```

```vue [Vue]
<EoAlert color="danger" title="Payment failed" role="alert">
  Check the card number and try again.
</EoAlert>
```

```svelte [Svelte]
<Alert color="danger" title="Payment failed" role="alert">
  Check the card number and try again.
</Alert>
```

```html [Angular]
<eo-alert color="danger" title="Payment failed" role="alert">
  Check the card number and try again.
</eo-alert>
```

```razor [Blazor]
<EoAlert Color="danger" Title="Payment failed" role="alert">
    Check the card number and try again.
</EoAlert>
```

:::

## Solid

```html demo
<div class="eo-alert eo-warning eo-alert--solid">
  <p class="eo-alert__title">Maintenance</p>
  Back at 14:00.
</div>
```

## Choosing a role

The class only styles. Whether a screen reader announces the message is up to
the role:

| Role | Use it for |
| --- | --- |
| `role="alert"` | Urgent messages that interrupt: errors, failures. |
| `role="status"` | Polite updates: saved, copied, three results found. |
| *(none)* | Static content that is simply part of the page. |

For an announcement to happen, the element must already be in the page when its
content changes: render the container first, then fill it.

## Reference

| Class | |
| --- | --- |
| `.eo-alert` | The alert. Takes any accent. |
| `.eo-alert--solid` | Filled with the accent. |
| `.eo-alert__title` | Optional heading. |

| Component prop | Values |
| --- | --- |
| `color` | palette name, alias or CSS color |
| `variant` | `soft` · `solid` |
| `title` | text |
