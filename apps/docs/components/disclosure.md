# Disclosure

Collapsible content on native `<details>`. No JavaScript.

```html demo
<details class="eo-disclosure eo-blue">
  <summary>Is it configurable at runtime?</summary>
  <div class="eo-disclosure__body">
    <p>Yes. Colors, radii and spacing are CSS custom properties, so they can change without recompiling.</p>
  </div>
</details>
```

::: code-group

```tsx [React]
import { Disclosure } from "@eoussama/eomponents-react";



<Disclosure summary="Is it configurable at runtime?" color="blue">
  Yes. Colors, radii and spacing are CSS custom properties.
</Disclosure>;
```

```vue [Vue]
<EoDisclosure v-model:open="open" summary="Is it configurable at runtime?" color="blue">
  Yes. Colors, radii and spacing are CSS custom properties.
</EoDisclosure>
```

```svelte [Svelte]
<Disclosure bind:open summary="Is it configurable at runtime?" color="blue">
  Yes. Colors, radii and spacing are CSS custom properties.
</Disclosure>
```

```html [Angular]
<details eoDisclosure summary="Is it configurable at runtime?" color="blue" [(open)]="open">
  Yes. Colors, radii and spacing are CSS custom properties.
</details>
```

```razor [Blazor]
<EoDisclosure Summary="Is it configurable at runtime?" Color="blue">
    Yes. Colors, radii and spacing are CSS custom properties.
</EoDisclosure>
```

:::

## Accordion

Wrap several in `.eo-accordion`. Give them the same `name` and the browser keeps
only one open at a time.

```html demo
<div class="eo-accordion">
  <details class="eo-disclosure eo-violet" name="demo-faq" open>
    <summary>Does it need JavaScript?</summary>
    <div class="eo-disclosure__body"><p>Not this one. Tabs do, and so does opening a dialog.</p></div>
  </details>
  <details class="eo-disclosure eo-violet" name="demo-faq">
    <summary>Can I rename the prefix?</summary>
    <div class="eo-disclosure__body"><p>Yes, with <code class="eo-code">$prefix</code> in Sass.</p></div>
  </details>
  <details class="eo-disclosure eo-violet" name="demo-faq">
    <summary>Is there a dark theme?</summary>
    <div class="eo-disclosure__body"><p>Yes, and you can add your own.</p></div>
  </details>
</div>
```

::: code-group

```tsx [React]
import { Accordion, Disclosure } from "@eoussama/eomponents-react";



<Accordion>
  <Disclosure summary="Can I rename the prefix?" name="faq">Yes.</Disclosure>
  <Disclosure summary="Is there a dark theme?" name="faq">Yes.</Disclosure>
</Accordion>;
```

```vue [Vue]
<EoAccordion>
  <EoDisclosure summary="Can I rename the prefix?" name="faq">Yes.</EoDisclosure>
  <EoDisclosure summary="Is there a dark theme?" name="faq">Yes.</EoDisclosure>
</EoAccordion>
```

```svelte [Svelte]
<Accordion>
  <Disclosure summary="Can I rename the prefix?" name="faq">Yes.</Disclosure>
  <Disclosure summary="Is there a dark theme?" name="faq">Yes.</Disclosure>
</Accordion>
```

```html [Angular]
<div eoAccordion>
  <details eoDisclosure summary="Can I rename the prefix?" name="faq">Yes.</details>
  <details eoDisclosure summary="Is there a dark theme?" name="faq">Yes.</details>
</div>
```

```razor [Blazor]
<div class="eo-accordion">
    <EoDisclosure Summary="Can I rename the prefix?" Name="faq">Yes.</EoDisclosure>
    <EoDisclosure Summary="Is there a dark theme?" Name="faq">Yes.</EoDisclosure>
</div>
```

:::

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
| `open` | Two-way bindable (in React, with `onToggle`; in Blazor, `Open` only sets how it starts). |
| `color` | palette name, alias or CSS color |
| `name` | Passed through; same name = mutually exclusive. |
