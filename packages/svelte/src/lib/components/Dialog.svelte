<!--
  @component
  A modal dialog on the native `<dialog>` element: focus trapping, Esc and the
  backdrop come from the browser. Bind visibility with `bind:open`.
-->
<script lang="ts">
  import type { IDialogOptions } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLDialogAttributes } from "svelte/elements";
  import { classes, isBackdropClick, syncDialog } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLDialogAttributes, "color" | "title" | "open" | "onclose">
    & IDialogOptions & {
      open?: boolean;
      /**
       * @description
       * Heading, and the dialog's accessible name.
       */
      title?: string;
      /**
       * @description
       * Content of the footer, usually buttons.
       */
      footer?: Snippet;
      /**
       * @description
       * Close when the backdrop is clicked.
       */
      dismissOnBackdrop?: boolean;
      /**
       * @description
       * Label of the close button. Pass `null` to hide the button.
       */
      closeLabel?: string | null;
      /**
       * @description
       * The dialog closed — Esc, the close button, the backdrop or a form inside it.
       */
      onclose?: (returnValue: string) => void;
      children?: Snippet;
    };

  const titleId = $props.id();

  let {
    open = $bindable(false),
    title,
    footer,
    color,
    size,
    dismissOnBackdrop = false,
    closeLabel = "Close",
    onclose,
    onclick,
    class: className,
    style,
    children,
    ...rest
  }: TProps = $props();

  let dialog: HTMLDialogElement;

  $effect(() => syncDialog(dialog, open));
</script>

<dialog
  bind:this={dialog}
  class={[classes.dialog({ color, size }), className]}
  style={css(color, style)}
  aria-labelledby={title ? titleId : undefined}
  onclose={({ currentTarget }) => {
    open = false;
    onclose?.(currentTarget.returnValue);
  }}
  onclick={(event) => {
    onclick?.(event);

    if (dismissOnBackdrop && isBackdropClick(dialog, event)) {
      dialog.close();
    }
  }}
  {...rest}
>
  {#if title || closeLabel}
    <header class={classes.dialogHeader()}>
      {#if title}
        <h2 id={titleId} class={classes.dialogTitle()}>{title}</h2>
      {:else}
        <span></span>
      {/if}
      {#if closeLabel}
        <button type="button" class={classes.dialogClose()} aria-label={closeLabel} onclick={() => dialog.close()}>
          ×
        </button>
      {/if}
    </header>
  {/if}
  <div class={classes.dialogBody()}>{@render children?.()}</div>
  {#if footer}
    <footer class={classes.dialogFooter()}>{@render footer()}</footer>
  {/if}
</dialog>
