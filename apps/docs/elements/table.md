# Table

```html demo
<div class="eo-table-wrap" tabindex="0" role="region" aria-label="Framework packages">
  <table class="eo-table eo-table--striped eo-table--hover eo-blue">
    <caption>Framework packages</caption>
    <thead>
      <tr><th>Package</th><th>Framework</th><th>Binding</th></tr>
    </thead>
    <tbody>
      <tr><td>@eoussama/eomponents-react</td><td>React 18+</td><td>props &amp; callbacks</td></tr>
      <tr><td>@eoussama/eomponents-vue</td><td>Vue 3.5+</td><td><code class="eo-code">v-model</code></td></tr>
      <tr><td>@eoussama/eomponents-svelte</td><td>Svelte 5.20+</td><td><code class="eo-code">bind:</code></td></tr>
      <tr><td>@eoussama/eomponents-angular</td><td>Angular 22+</td><td>signals &amp; forms</td></tr>
      <tr><td>EOmponents.Blazor</td><td>.NET 10+</td><td><code class="eo-code">@bind-Value</code></td></tr>
    </tbody>
  </table>
</div>
```

The accent colors the header; without one it is a quiet gray.

## Modifiers

```html demo
<table class="eo-table eo-table--bordered eo-table--compact">
  <thead>
    <tr><th>Token</th><th>Default</th></tr>
  </thead>
  <tbody>
    <tr><td>radius</td><td>3px</td></tr>
    <tr><td>key-depth</td><td>3px</td></tr>
  </tbody>
</table>
```

| Class | |
| --- | --- |
| `.eo-table` | The table. |
| `.eo-table--striped` | Shades every other row. |
| `.eo-table--hover` | Highlights the row under the pointer. |
| `.eo-table--bordered` | Outer border and column dividers. |
| `.eo-table--compact` | Tighter cells. |
| `.eo-table-wrap` | Wrapper that lets a wide table scroll sideways. |

## Accessibility

- Use `<th>` for headers, with `scope="row"` on row headers.
- A `<caption>` names the table; it is shown underneath.
- Wrap wide tables in `.eo-table-wrap` rather than shrinking the text. Give the
  wrapper `tabindex="0"`, `role="region"` and a label so keyboard users can
  scroll it.
