# Changelog

## 2.0.0-alpha.0

A rewrite. The look of v1 carries over; everything underneath is new.

### Added

- **`@eomponents/core`**
  - SCSS source on the Sass module system, configured with `@use … with()`:
    prefix, cascade layer, palette, semantic aliases, tokens, themes, spacing,
    breakpoints, and which modules to emit.
  - A public Sass API (`scss/api`): `token()`, `palette()`, `space()`,
    `component()`, `accent()`, `key()`, `ink()`, `up()` / `down()` and more.
  - Every value as a CSS custom property; one accent per element, with hover,
    edge and text colours derived in the browser.
  - Light and dark themes, `auto`, custom themes, themed subtrees.
  - Components: button, piano, cig, field, checkbox, radio, switch, range,
    select, file, alert, card, landleg, dialog, disclosure, tabs, progress,
    spinner. Elements: link, hr, kbd, quote, code, mark, list, table, prose.
    Layout: container, grid, stack, cluster. Helpers: spacing, text, colour,
    depth, screen-reader.
  - An optional runtime: `configure()`, theme functions, accessible `tabs()`,
    `autoInit()` for data attributes, and the class builders used by the
    framework packages.
- **`@eomponents/react`**, **`@eomponents/vue`**, **`@eomponents/svelte`**,
  **`@eomponents/angular`** — bindings over the same markup.
- **`EOmponents.Blazor`** — a first, uncompiled draft of a Razor class library.
- Storybook, a documentation site with live previews, an examples app and an
  end-to-end test that drives all four bindings in a real browser.

### Changed from v1

- Less → Sass; bare class names → `eo-` prefixed; per-colour rule sets → a
  single runtime accent; script-driven `<div>` controls → native inputs.
- Text on mid-tone colours (blue, red, orange…) is now dark, to meet WCAG AA.
- Buttons no longer carry a margin; links are underlined; bare elements are
  only styled inside `.eo-prose`.
- The spacing scale is `0.25 – 4rem` instead of multiples of 10px.
- Roboto is no longer downloaded from Google Fonts.

See `apps/docs/guide/migrating.md` for the class map.
