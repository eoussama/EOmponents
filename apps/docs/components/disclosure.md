# Disclosure

Collapsible content on native `<details>`. No JavaScript.

```html demo
<details class="eo-disclosure eo-blue">
  <summary>Is it configurable at runtime?</summary>
  <div class="eo-disclosure__body">
    <p>Yes. Every value is a CSS custom property, so it can change without recompiling.</p>
  </div>
</details>
```

::: code-group

```tsx [React]
import { Disclosure } from "@eoussama/eomponents-react";



<Disclosure summary="Is it configurable at runtime?" color="blue">
  Yes. Every value is a CSS custom property.
</Disclosure>;
```

```vue [Vue]
<EoDisclosure v-model:open="open" summary="Is it configurable at runtime?" color="blue">
  Yes. Every value is a CSS custom property.
</EoDisclosure>
```

```svelte [Svelte]
<Disclosure bind:open summary="Is it configurable at runtime?" color="blue">
  Yes. Every value is a CSS custom property.
</Disclosure>
```

```html [Angular]
<details eoDisclosure summary="Is it configurable at runtime?" color="blue" [(open)]="open">
  Yes. Every value is a CSS custom property.
</details>
```

:::

## Accordion

Wrap several in `.eo-accordion`. Give them the same `name` and the browser keeps
only one open at a time.

```html demo
<div class="eo-accordion">
  <details class="eo-disclosure eo-violet" name="demo-faq" open>
    <summary>Does it need JavaScript?</summary>
    <div class="eo-disclosure__body"><p>Only tabs do. Everything else is HTML and CSS.</p></div>
  </details>
  <details class="eo-disclosure eo-violet" name="demo-faq">
    <summary>Can I rename the prefix?</summary>
    <div class="eo-disclosure__body"><p>Yes, with <code class="eo-code">$prefix</code> in Sass.</p></div>
  </details>
  <details class="eo-disclosure eo-violet" name="demo-faq">
    <summary>Is there a dark theme?</summary>
    <div class="eo-disclosure__body"><p>Yes — and you can add your own.</p></div>
  </details>
</div>
```

Opening and closing animates in browsers that can interpolate to `height: auto`;
elsewhere it simply snaps.

## Reference

| Class | |
| --- | --- |
| `.eo-disclosure` | On `<details>`. The accent colors the edge. |
| `.eo-disclosure__body` | Wrapper for the content after `<summary>`. |
| `.eo-accordion` | Stacks disclosures. |

| Component prop | |
| --- | --- |
| `summary` | The always-visible heading. |
| `open` | Two-way bindable. |
| `color` | palette name, alias or CSS color |
| `name` | Passed through; same name = mutually exclusive. |
