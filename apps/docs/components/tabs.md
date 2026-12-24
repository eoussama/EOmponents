# Tabs

HTML has no tab element, so this component needs JavaScript. The runtime
implements the WAI-ARIA tabs pattern over plain markup.

```html demo
<div class="eo-tabs eo-blue" data-eo-tabs>
  <div class="eo-tabs__list" role="tablist" aria-label="Install">
    <button class="eo-tabs__tab" role="tab">React</button>
    <button class="eo-tabs__tab" role="tab">Vue</button>
    <button class="eo-tabs__tab" role="tab">Svelte</button>
    <button class="eo-tabs__tab" role="tab">Angular</button>
    <button class="eo-tabs__tab" role="tab">Blazor</button>
    <button class="eo-tabs__tab" role="tab" disabled>Soon</button>
  </div>
  <div class="eo-tabs__panel" role="tabpanel"><code class="eo-code">npm i @eoussama/eomponents-react</code></div>
  <div class="eo-tabs__panel" role="tabpanel"><code class="eo-code">npm i @eoussama/eomponents-vue</code></div>
  <div class="eo-tabs__panel" role="tabpanel"><code class="eo-code">npm i @eoussama/eomponents-svelte</code></div>
  <div class="eo-tabs__panel" role="tabpanel"><code class="eo-code">npm i @eoussama/eomponents-angular</code></div>
  <div class="eo-tabs__panel" role="tabpanel"><code class="eo-code">dotnet add package EOmponents.Blazor</code></div>
  <div class="eo-tabs__panel" role="tabpanel">Nothing here yet.</div>
</div>
```

::: code-group

```tsx [React]
import { Tab, TabList, TabPanel, Tabs } from "@eoussama/eomponents-react";



<Tabs color="blue" value={index} onChange={setIndex}>
  <TabList aria-label="Install">
    <Tab>React</Tab>
    <Tab>Vue</Tab>
  </TabList>
  <TabPanel>npm i @eoussama/eomponents-react</TabPanel>
  <TabPanel>npm i @eoussama/eomponents-vue</TabPanel>
</Tabs>;
```

```vue [Vue]
<EoTabs v-model="index" color="blue">
  <EoTabList aria-label="Install">
    <EoTab>React</EoTab>
    <EoTab>Vue</EoTab>
  </EoTabList>
  <EoTabPanel>npm i @eoussama/eomponents-react</EoTabPanel>
  <EoTabPanel>npm i @eoussama/eomponents-vue</EoTabPanel>
</EoTabs>
```

```svelte [Svelte]
<Tabs bind:value={index} color="blue">
  <TabList aria-label="Install">
    <Tab>React</Tab>
    <Tab>Vue</Tab>
  </TabList>
  <TabPanel>npm i @eoussama/eomponents-react</TabPanel>
  <TabPanel>npm i @eoussama/eomponents-vue</TabPanel>
</Tabs>
```

```html [Angular]
<div eoTabs [(selected)]="index" color="blue">
  <div eoTabList aria-label="Install">
    <button eoTab>React</button>
    <button eoTab>Vue</button>
  </div>
  <div eoTabPanel>npm i @eoussama/eomponents-react</div>
  <div eoTabPanel>npm i @eoussama/eomponents-vue</div>
</div>
```

```razor [Blazor]
<div class="eo-tabs eo-blue" data-eo-tabs>
    <div class="eo-tabs__list" role="tablist" aria-label="Install">
        <button type="button" class="eo-tabs__tab" role="tab">React</button>
        <button type="button" class="eo-tabs__tab" role="tab">Vue</button>
    </div>
    <div class="eo-tabs__panel" role="tabpanel">npm i @@eoussama/eomponents-react</div>
    <div class="eo-tabs__panel" role="tabpanel">npm i @@eoussama/eomponents-vue</div>
</div>
```

:::

Tabs and panels are matched **by order**: the second tab shows the second panel.
Blazor has no component for them, so it uses the plain markup and the
[runtime](/frameworks/blazor#anything-else).

## What the runtime does

Add `data-eo-tabs` (and load the runtime), or call `tabs(element)` yourself:

```js
import { tabs } from "@eoussama/eomponents";



const controller = tabs(document.querySelector(".eo-tabs"), {
  selected: 1,
  activation: "manual",
  onChange: ({ index }) => console.log(index),
});

controller.select(0);
```

Leave `data-eo-tabs` out when you pass options: once the runtime has set the
element up, `tabs()` returns that controller and ignores them.

It then takes care of:

- ids, `aria-controls` and `aria-labelledby` between tabs and panels;
- `aria-selected`, and a roving `tabindex` so <kbd>Tab</kbd> enters and leaves
  the list in one step;
- <kbd>←</kbd> <kbd>→</kbd> (or <kbd>↑</kbd> <kbd>↓</kbd> when vertical),
  <kbd>Home</kbd> and <kbd>End</kbd>, skipping disabled tabs and respecting
  right-to-left text;
- showing the matching panel and hiding the others;
- picking up tabs and panels that are added, removed or disabled later. A selected
  tab that gets disabled stays selected, so its panel does not disappear.

A panel can hold another tab set. One anywhere else in the element needs
`data-eo-tabs`, so its tabs are not taken for those of the set around it.

Before the runtime has run, or without it, only the first panel shows.

An `eo:change` event bubbles from the element with `{ index, tab, panel }` in
`event.detail`.

## Activation

By default a tab is selected as soon as arrow keys reach it. With
`activation: "manual"`, arrows only move focus and <kbd>Enter</kbd> or
<kbd>Space</kbd> selects, which is preferable when showing a panel is slow.

## Vertical and filled

```html demo
<div class="eo-tabs eo-tabs--vertical eo-green" data-eo-tabs>
  <div class="eo-tabs__list" role="tablist" aria-label="Settings">
    <button class="eo-tabs__tab" role="tab">Profile</button>
    <button class="eo-tabs__tab" role="tab">Security</button>
    <button class="eo-tabs__tab" role="tab">Billing</button>
  </div>
  <div class="eo-tabs__panel" role="tabpanel">Name, photo and bio.</div>
  <div class="eo-tabs__panel" role="tabpanel">Password and two-factor.</div>
  <div class="eo-tabs__panel" role="tabpanel">Plan and invoices.</div>
</div>
```

The runtime tells screen readers about the direction too. `--fill` makes the tabs share
the full width.

## Reference

| Class | |
| --- | --- |
| `.eo-tabs`, `--vertical`, `--fill` | Wrapper; carries the accent. |
| `.eo-tabs__list` | With `role="tablist"` and a label. |
| `.eo-tabs__tab` | A `<button role="tab">`. |
| `.eo-tabs__panel` | With `role="tabpanel"`. |

| Component prop | |
| --- | --- |
| selected index | `value` / `onChange`, or `defaultValue` (React), `v-model` (Vue), `bind:value` (Svelte), `[(selected)]` (Angular) |
| `activation` | `auto` · `manual` |
| `color`, `vertical`, `fill` | As above. |
