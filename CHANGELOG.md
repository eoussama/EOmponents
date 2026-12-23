# Changelog

## 2.0.0

A rewrite. The look of v1 carries over; everything underneath is new. The [migration guide](https://github.com/eoussama/eomponents/blob/master/apps/docs/guide/migrating.md) has the class map.

### Breaking changes

- Less is now Sass, and bare class names are prefixed with `eo-`.
- One accent per element, set at runtime, replaces the rule sets for each color.
- Native inputs replace the script-driven `<div>` controls.
- Text on mid-tone colors, such as blue, red and orange, is now dark, to meet WCAG AA.
- Buttons no longer carry a margin, links are underlined, and bare elements are only styled inside `.eo-prose`.
- The spacing scale is `0.25` to `4rem` instead of multiples of 10px.
- Roboto is no longer downloaded from Google Fonts.
- The light font weight is `.eo-txt-thin`, since `.eo-txt-light` is a color.

### Features

- **`@eoussama/eomponents`**
  - SCSS source on the Sass module system, configured with `@use … with ()`: prefix, cascade layer, palette, semantic aliases, tokens, themes, spacing, breakpoints, and which modules to emit.
  - A public Sass API, `scss/api`: `token()`, `palette()`, `space()`, `component()`, `accent()`, `key()`, `ink()`, `up()`, `down()` and more.
  - Every value as a CSS custom property. Hover, edge and text colors are derived from the accent in the browser.
  - Light and dark themes, `auto`, custom themes and themed subtrees.
  - Components: button, piano, cig, field, checkbox, radio, switch, range, select, file, alert, card, landleg, dialog, disclosure, tabs, progress and spinner.
  - Elements: link, hr, kbd, quote, code, mark, list, table and prose. Layout: container, grid, stack and cluster. Helpers: spacing, text, color, depth and screen reader.
  - WCAG 2.2 AA contrast for every component in every color and state, a focus ring everywhere, targets of at least 24px, layouts that fit 320px, and support for Windows contrast themes.
  - An optional runtime: `configure()`, theme functions, accessible `tabs()`, `autoInit()` for data attributes, and the class builders used by the framework packages.
- **`@eoussama/eomponents-react`**, **`@eoussama/eomponents-vue`**, **`@eoussama/eomponents-svelte`** and **`@eoussama/eomponents-angular`**: bindings over the same markup.
- **`EOmponents.Blazor`**: a Razor class library for .NET 10, on NuGet, with components for the most used parts.
- A new logo.

### Internal

- Storybook, a documentation site with live previews, and an examples app with an end-to-end test that drives all four bindings in a real browser.
- `pnpm check` audits, lints, builds, type checks and tests the repository. Linting comes from `@eoussama/dx`.
- `pnpm a11y` checks every story in a real browser: axe, focus, contrast, small screens and contrast themes.
- Pushing a version tag publishes the packages to npm, NuGet and GitHub Packages, and creates the GitHub release.
- Pushing to `master` publishes the documentation, Storybook and the examples to [eomponents.ouss.es](https://eomponents.ouss.es).
