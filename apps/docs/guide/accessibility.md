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

Only [tabs](/components/tabs) need JavaScript, because HTML has no tab element.
The runtime implements the WAI-ARIA tabs pattern: roles, `aria-selected`,
`aria-controls`, roving `tabindex`, arrow keys, <kbd>Home</kbd> and
<kbd>End</kbd>, with disabled tabs skipped.

## Color contrast

- Text on every color of the default palette passes WCAG AA (4.5:1). This is
  checked by the test suite.
- Every component was audited with axe against every palette color, in both
  built-in themes, with no contrast failures.
- Text on arbitrary accents uses the same formula at runtime.
- Colored text on surfaces — field labels, alert titles, inverted buttons,
  selected tabs — keeps the accent's hue but takes its lightness from the theme
  (`--eo-ink-l`), so it stays readable for every color, in light and dark.
- Links are underlined: inside a paragraph, color alone does not mark a link.
- Unchecked controls use the muted text color for their border, not the
  accent, so they stay visible whatever color you pick.

## Focus

Every interactive component shows a visible ring on keyboard focus
(`:focus-visible`), 2px wide and offset from the element. Its color is
`--eo-focus`; its size `--eo-focus-width` and `--eo-focus-offset`.

## Motion

Transitions and animations collapse under `prefers-reduced-motion: reduce`.
Loading indicators slow down instead of stopping, so they still read as
activity.

## Forced colors

In Windows high-contrast mode, buttons gain a border, and check marks and the
selected tab switch to system colors, since backgrounds are discarded there.

## Your part

A stylesheet cannot do everything. Remember to:

- Label controls. Fields have a visible label; a bare checkbox, range or icon
  button needs `aria-label`.
- Give alerts a role: `role="alert"` for urgent messages, `role="status"` for
  polite ones.
- Name groups: `aria-label` on a piano and on a tab list.
- Title dialogs with `aria-labelledby` (the framework components do it).
- Use real buttons and links. `.eo-btn` on a `<div>` looks right and works for
  nobody.
