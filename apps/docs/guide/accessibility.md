# Accessibility

EOmponents leans on the platform instead of re-implementing it.

## Native elements

| Component | Built on | What you get for free |
| --- | --- | --- |
| Checkbox, radio, switch | `<input>` | Keyboard, form submission, labels, validation. |
| Select, file, range | `<select>`, `<input>` | The operating system's pickers, on every device. |
| Dialog | `<dialog>` | Focus trapping, <kbd>Esc</kbd>, inert background, top layer. |
| Disclosure | `<details>` | Toggle semantics, find-in-page, exclusive groups via `name`. |
| Progress | `<progress>` | The progressbar role and value. |

Only [tabs](/components/tabs) need the runtime to work, because HTML has no tab
element. It implements the WAI-ARIA tabs pattern: `aria-selected`, `aria-controls`,
roving `tabindex`, arrow keys, <kbd>Home</kbd> and <kbd>End</kbd>, with disabled
tabs skipped. A modal dialog needs one call to `showModal()`, or `data-eo-open` with
the runtime.

## Color contrast

- Text on every color of the default palette, and the theme's own text and link
  colors on every surface, pass WCAG AA (4.5:1). The test suite checks both.
- Every component that takes a color is checked with axe in every palette color, at
  rest, hovered and pressed, in both built-in themes. See
  [how it is checked](#how-it-is-checked).
- Text on arbitrary accents uses the same formula at runtime.
- Colored text on surfaces (field labels, alert titles, inverted buttons, selected
  tabs) keeps the accent's hue but takes its lightness from the theme
  (`--eo-ink-l`), so it stays readable for every color, in light and dark.
- Borders and indicators that carry meaning (fields, selects, checked controls, the
  selected tab, the thumb of a range) reach 3:1 against the surface. They use the
  accent as it is when that is enough, and a darker or lighter version of it
  (`--eo-edge-l`) when it is not.
- On a surface painted with a color (a landleg, a solid alert, `.eo-bg-*`), links,
  focus rings, ghost buttons and `.eo-txt-<color>` (except `light` and `dark`) take
  the text color of that surface, and so does text inside a button, a cig or a
  keyboard key. To keep them colored on a surface, use a themed area instead:
  `data-eo-theme="dark"` with `.eo-bg-surface`.
- Links are underlined: inside a paragraph, color alone does not mark a link.

## Focus

Every interactive component shows a visible ring on keyboard focus
(`:focus-visible`), 2px wide and offset from the element. Its color is
`--eo-focus`, or the accent of a colored field; its size `--eo-focus-width` and
`--eo-focus-offset`. A surface that takes the focus itself, such as a card that is a
link, draws it inside its edge.

## Small screens and zoom

Components fit a page 320px wide, which is also what a laptop shows at 400% zoom.
Long button labels wrap below `480px`, tab lists and [wrapped tables](/elements/table)
scroll on their own, and a dialog scrolls as a whole when the window is too short
for its header and footer. Checkboxes, radios and switches react to a pointer in
an area of at least 24 by 24px, whatever their size.

## Motion

Transitions and animations collapse under `prefers-reduced-motion: reduce`.
Loading indicators slow down instead of stopping, so they still read as
activity. With `setTheme()`, components switch at once, without transitions.

## Forced colors

Windows contrast themes discard backgrounds, shadows and gradients. Components
draw what they lose with borders and system colors: buttons and keys get an
outline, checked and pressed controls, the selected tab, the range and the
progress bar use the highlight color, disabled ones the gray of the system, and
selects get their native arrow back.

## How it is checked

`pnpm a11y` opens every story in a real browser, in both themes, and fails on:

- any WCAG 2.2 A or AA rule of [axe](https://github.com/dequelabs/axe-core), and its
  contrast rule again with every component in every color, hovered and pressed;
- a control without a focus indicator, or with an indicator or outline below 3:1;
- a story that scrolls sideways at 320px, left to right or right to left;
- a state that can not be told apart, or disabled text that can not be read, in a
  contrast theme.

It runs on every pull request and every push to `master`, next to the unit tests.
Tools find a part of the problems only, so try your own pages with a keyboard and a
screen reader too.

## Your part

A stylesheet cannot do everything. Remember to:

- Label controls. Fields have a visible label; a bare checkbox, range or icon
  button needs `aria-label`.
- Give alerts a role: `role="alert"` for urgent messages, `role="status"` for
  polite ones.
- Name groups: `aria-label` on a piano and on a tab list.
- Title dialogs with `aria-labelledby` (the React, Vue, Svelte and Angular
  components do it when you pass `title`).
- Keep headings in order. Cards start at `<h3>` and landlegs at `<h1>`; change
  the tag, or the `level` of the component, to fit your page.
- Tell people that a button is loading beyond its spinner, for example with a
  `role="status"` message once it is done.
- Use real buttons and links. `.eo-btn` on a `<div>` looks right and works for
  nobody.
