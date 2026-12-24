<!--
  @component
  A text control with a floating label, hint and error message.
  Supports `bind:value`.
-->
<script lang="ts">
  import type { TEoColor } from "@eoussama/eomponents";
  import type { Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import { classes, cx } from "@eoussama/eomponents";
  import { css } from "../helpers/index.js";



  type TProps = Omit<HTMLInputAttributes, "color" | "value" | "children"> & {
    /**
     * @description
     * The floating label. It is the control's accessible name.
     */
    label: string;
    /**
     * @description
     * Helper text shown under the control.
     */
    hint?: string;
    /**
     * @description
     * Error message. Marks the control invalid and replaces the hint.
     */
    error?: string;
    color?: TEoColor;
    /**
     * @description
     * Stretch to the container's width.
     */
    block?: boolean;
    /**
     * @description
     * Which control to render, an `input` by default. `select` takes `<option>` children.
     */
    as?: "input" | "textarea" | "select";
    value?: string | number | null;
    /**
     * @description
     * Rows, for `as="textarea"`.
     */
    rows?: number;
    children?: Snippet;
  };

  const uid = $props.id();

  let {
    label,
    hint,
    error,
    color,
    block,
    as,
    value = $bindable(),
    id,
    class: className,
    style,
    placeholder = " ",
    children,
    ...rest
  }: TProps = $props();

  const controlId = $derived(id ?? uid);
  const messageId = $derived(`${controlId}-message`);
  const message = $derived(error || hint);
  const shared = $derived({
    ...rest,
    "id": controlId,
    "class": classes.fieldInput(),
    "aria-invalid": error ? ("true" as const) : rest["aria-invalid"],
    "aria-describedby": cx(rest["aria-describedby"], message && messageId) || undefined,
  });
</script>

<div class={[classes.field({ color, block, invalid: Boolean(error) }), className]} style={css(color, style)}>
  <div class={classes.fieldBox()}>
    {#if as === "textarea"}
      <textarea {...shared as object} {placeholder} bind:value></textarea>
    {:else if as === "select"}
      <select {...shared as object} bind:value>
        {@render children?.()}
      </select>
    {:else}
      <input {...shared} {placeholder} bind:value />
    {/if}
    <label class={classes.fieldLabel()} for={controlId}>{label}</label>
  </div>
  {#if message}
    <p id={messageId} class={error ? classes.fieldError() : classes.fieldHint()}>{message}</p>
  {/if}
</div>
