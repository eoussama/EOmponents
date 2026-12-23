# Dialog

A modal dialog on the native `<dialog>` element. Focus trapping, <kbd>Esc</kbd>,
the backdrop and making the rest of the page inert all come from the browser.

```html demo
<button class="eo-btn eo-red" data-eo-open="demo-dialog">Delete project…</button>

<dialog class="eo-dialog eo-red" id="demo-dialog" aria-labelledby="demo-dialog-title" data-eo-dismissible>
  <header class="eo-dialog__header">
    <h2 class="eo-dialog__title" id="demo-dialog-title">Delete project?</h2>
    <button class="eo-dialog__close" aria-label="Close" data-eo-close>×</button>
  </header>
  <div class="eo-dialog__body">
    <p>This removes the project and everything in it. It cannot be undone.</p>
  </div>
  <footer class="eo-dialog__footer">
    <button class="eo-btn eo-btn--ghost" data-eo-close>Cancel</button>
    <button class="eo-btn eo-red" data-eo-close="deleted">Delete</button>
  </footer>
</dialog>
```

::: code-group

```tsx [React]
import { Button, Dialog } from "@eoussama/eomponents-react";
import { useState } from "react";



export function DeleteProject({ remove }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button color="red" onClick={() => setOpen(true)}>Delete project…</Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete project?"
        color="red"
        dismissOnBackdrop
        footer={(
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button color="red" onClick={remove}>Delete</Button>
          </>
        )}
      >
        This removes the project and everything in it. It cannot be undone.
      </Dialog>
    </>
  );
}
```

```vue [Vue]
<EoButton color="red" @click="open = true">Delete project…</EoButton>

<EoDialog v-model:open="open" title="Delete project?" color="red" dismiss-on-backdrop>
  This removes the project and everything in it. It cannot be undone.
  <template #footer>
    <EoButton variant="ghost" @click="open = false">Cancel</EoButton>
    <EoButton color="red" @click="remove">Delete</EoButton>
  </template>
</EoDialog>
```

```svelte [Svelte]
<Button color="red" onclick={() => (open = true)}>Delete project…</Button>

<Dialog bind:open title="Delete project?" color="red" dismissOnBackdrop>
  This removes the project and everything in it. It cannot be undone.
  {#snippet footer()}
    <Button variant="ghost" onclick={() => (open = false)}>Cancel</Button>
    <Button color="red" onclick={remove}>Delete</Button>
  {/snippet}
</Dialog>
```

```html [Angular]
<button eoButton color="red" (click)="open.set(true)">Delete project…</button>

<dialog eoDialog [(open)]="open" title="Delete project?" color="red" dismissOnBackdrop>
  This removes the project and everything in it. It cannot be undone.
  <footer eoDialogFooter>
    <button eoButton variant="ghost" (click)="open.set(false)">Cancel</button>
    <button eoButton color="red" (click)="remove()">Delete</button>
  </footer>
</dialog>
```

:::

## Opening and closing

**From markup**, with the runtime loaded:

| Attribute | |
| --- | --- |
| `data-eo-open="<id>"` | On any element: opens that dialog as a modal. |
| `data-eo-close` | Inside a dialog: closes it. A value becomes the dialog's `returnValue`. |
| `data-eo-dismissible` | On the dialog: clicking the backdrop closes it. |

**From script**, it is just the platform:

```js
const dialog = document.querySelector("#confirm");

dialog.showModal();
dialog.addEventListener("close", () => console.log(dialog.returnValue));
```

Where scrollbars take up room, the page widens a little when `showModal()` hides
its own. The attributes above, the framework components and
[`syncDialog()`](/reference/javascript#dialog-element-options) make up for it.

A `<form method="dialog">` inside closes the dialog on submit and reports which
button was used — no JavaScript at all.

## Sizes

`--sm` (22rem), default (32rem) and `--lg` (48rem). A dialog never grows past
the viewport; its body scrolls, or all of it when the window is very short.

## Accessibility

- Name the dialog: `aria-labelledby` pointing at its title. The components do it
  when you pass `title`.
- Keep the first focusable element sensible. The browser focuses it on open; put
  the safe action first when the dialog confirms something destructive.
- The page behind does not scroll while a modal is open.

## Reference

| Class | |
| --- | --- |
| `.eo-dialog`, `--sm`, `--lg` | On `<dialog>`. An accent draws the top bar. |
| `.eo-dialog__header`, `__title`, `__close` | Top row. |
| `.eo-dialog__body` | Scrolling content. |
| `.eo-dialog__footer` | Actions. |

| Component prop | |
| --- | --- |
| `open` | Two-way bindable (controlled in React, with `onClose`). |
| `title` | Heading and accessible name. |
| `color`, `size` | As above. |
| `dismissOnBackdrop` | Close on backdrop click. |
| `closeLabel` | Label of the × button; empty (`null` in React and Svelte) hides it. |
