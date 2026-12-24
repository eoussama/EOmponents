# Card

A surface that groups related content.

```html demo
<article class="eo-card eo-blue" style="max-width: 24rem">
  <h3 class="eo-card__header">Card title</h3>
  <div class="eo-card__body">
    <p>Cards group related content. The accent draws the bar along the top edge.</p>
  </div>
  <footer class="eo-card__footer">
    <button class="eo-btn eo-btn--ghost">Cancel</button>
    <button class="eo-btn eo-blue">Continue</button>
  </footer>
</article>
```

::: code-group

```tsx [React]
import { Button, Card, CardBody, CardFooter, CardHeader } from "@eoussama/eomponents-react";



<Card color="blue">
  <CardHeader>Card title</CardHeader>
  <CardBody>Cards group related content.</CardBody>
  <CardFooter>
    <Button variant="ghost">Cancel</Button>
    <Button color="blue">Continue</Button>
  </CardFooter>
</Card>;
```

```vue [Vue]
<EoCard color="blue" title="Card title">
  Cards group related content.
  <template #footer>
    <EoButton variant="ghost">Cancel</EoButton>
    <EoButton color="blue">Continue</EoButton>
  </template>
</EoCard>
```

```svelte [Svelte]
<Card color="blue" title="Card title">
  Cards group related content.
  {#snippet footer()}
    <Button variant="ghost">Cancel</Button>
    <Button color="blue">Continue</Button>
  {/snippet}
</Card>
```

```html [Angular]
<article eoCard color="blue">
  <h3 eoCardHeader>Card title</h3>
  <div eoCardBody>Cards group related content.</div>
  <footer eoCardFooter>
    <button eoButton variant="ghost">Cancel</button>
    <button eoButton color="blue">Continue</button>
  </footer>
</article>
```

```razor [Blazor]
<EoCard Color="blue" Title="Card title">
    <ChildContent>Cards group related content.</ChildContent>
    <Footer>
        <EoButton Variant="ghost">Cancel</EoButton>
        <EoButton Color="blue">Continue</EoButton>
    </Footer>
</EoCard>
```

:::

## In a grid

```html demo
<div class="eo-row eo-row--auto">
  <article class="eo-card eo-green">
    <h3 class="eo-card__header">Starter</h3>
    <div class="eo-card__body">For side projects.</div>
  </article>
  <article class="eo-card eo-violet">
    <h3 class="eo-card__header">Team</h3>
    <div class="eo-card__body">For small groups.</div>
  </article>
  <article class="eo-card">
    <h3 class="eo-card__header">Plain</h3>
    <div class="eo-card__body">No accent, no bar.</div>
  </article>
</div>
```

## Reference

| Class | |
| --- | --- |
| `.eo-card` | The surface. An accent draws the top bar. |
| `.eo-card__media` | Full-width image or video at the top. |
| `.eo-card__header` | Heading. |
| `.eo-card__body` | Content; grows to fill the card. |
| `.eo-card__footer` | Actions, aligned to the end. |

No component wraps the media: in React and Angular, put the class on the first
child of the card; elsewhere, use the plain markup.

| Component prop | Values |
| --- | --- |
| `color` | palette name, alias or CSS color |
| `title` | text of the heading (Vue, Svelte and Blazor; in React and Angular you write the header) |
| `level` | level of the heading, `3` by default (on `CardHeader` in React; in Angular, use the tag you want) |
| `header`, `footer` | slots in Vue, snippets in Svelte; Blazor has `Footer` only |
