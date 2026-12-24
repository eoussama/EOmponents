---
layout: home

hero:
  name: EOmponents
  text: Vivid lightweight stylesheet.
  tagline: Flat colors, chunky keys, and nothing you have to fight. Extensible with CSS or SCSS, configurable at runtime, at home in every framework.
  image:
    light: /logo.svg
    dark: /logo-dark.svg
    alt: EOmponents
  actions:
    - theme: brand
      text: Get started
      link: /guide/getting-started
    - theme: alt
      text: Browse components
      link: /components/button
    - theme: alt
      text: GitHub
      link: https://github.com/eoussama/eomponents

features:
  - icon: 🎨
    title: Extensible with CSS or SCSS
    details: Your own CSS wins over every component, and a new color or theme is a few lines. With Sass, one <code>@use … with()</code> also renames the prefix or drops modules you do not need.
    link: /guide/css
    linkText: Extending with CSS
  - icon: 🎛️
    title: Configurable at runtime
    details: Colors, fonts, radii, depth and spacing are CSS custom properties. Change a color, the radius or the whole theme from CSS or with <code>configure()</code>, and the hover, edge and text colors follow.
    link: /guide/runtime
    linkText: Runtime configuration
  - icon: 🧩
    title: React, Vue, Svelte, Angular, Blazor
    details: Thin, typed bindings over the same markup, each idiomatic to its framework — <code>v-model</code>, <code>bind:</code>, signals and forms included.
    link: /frameworks/react
    linkText: Framework packages
  - icon: ♿
    title: Native first
    details: Real <code>&lt;dialog&gt;</code>, <code>&lt;details&gt;</code>, checkboxes and selects. Keyboard and screen-reader behavior comes from the platform; only tabs need JavaScript.
    link: /guide/accessibility
    linkText: Accessibility
  - icon: 🌗
    title: Light, dark and your own
    details: Themes are sets of tokens selected by one attribute, on the page or on any subtree. Text on every palette color passes WCAG AA.
    link: /guide/themes
    linkText: Themes
  - icon: 🪶
    title: Lightweight
    details: About 10 kB of CSS over the wire for everything, less when you pick modules. The runtime is optional and about 6 kB.
---

## A taste

```html demo
<div class="eo-cluster">
  <button class="eo-btn eo-blue">Save</button>
  <button class="eo-btn eo-btn--invert eo-red">Delete</button>
  <div class="eo-piano eo-dark" role="group" aria-label="View">
    <button class="eo-btn">Day</button>
    <button class="eo-btn">Week</button>
    <button class="eo-btn">Month</button>
  </div>
  <span class="eo-cig eo-green eo-cig--round">new</span>
  <label class="eo-check"><input type="checkbox" role="switch" class="eo-switch eo-green" checked /> Wi-Fi</label>
</div>
```

::: code-group

```sh [npm]
npm install @eoussama/eomponents
```

```sh [pnpm]
pnpm add @eoussama/eomponents
```

```html [CDN]
<link rel="stylesheet" href="https://unpkg.com/@eoussama/eomponents/dist/css/eomponents.min.css" />
```

:::
