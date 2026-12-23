<script setup lang="ts">
import type { TEoColor, TEoSize } from "@eoussama/eomponents";
import { accentStyle, classes, isBackdropClick, syncDialog } from "@eoussama/eomponents";
import { onMounted, useId, useTemplateRef, watch } from "vue";



/**
 * @description
 * A modal dialog on the native `<dialog>` element: focus trapping, Esc and the
 * backdrop come from the browser. Bind visibility with `v-model:open`.
 */
const props = withDefaults(
  defineProps<{
    /**
     * @description
     * Heading, and the dialog's accessible name.
     */
    title?: string;
    color?: TEoColor;
    size?: TEoSize;
    /**
     * @description
     * Close when the backdrop is clicked.
     */
    dismissOnBackdrop?: boolean;
    /**
     * @description
     * Label of the close button. Pass an empty string to hide the button.
     */
    closeLabel?: string;
  }>(),
  { closeLabel: "Close" },
);

const emit = defineEmits<{
  /**
   * @description
   * The dialog closed — Esc, the close button, the backdrop or a form inside it.
   */
  close: [returnValue: string];
}>();

const open = defineModel<boolean>("open", { default: false });
const dialog = useTemplateRef<HTMLDialogElement>("dialog");
const titleId = useId();

function sync(): void {
  if (dialog.value) {
    syncDialog(dialog.value, open.value);
  }
}

onMounted(sync);
watch(open, sync);

function onClose(): void {
  open.value = false;
  emit("close", dialog.value?.returnValue ?? "");
}

function onClick(event: MouseEvent): void {
  if (props.dismissOnBackdrop && dialog.value && isBackdropClick(dialog.value, event)) {
    dialog.value.close();
  }
}
</script>

<template>
  <dialog
    ref="dialog"
    :class="classes.dialog({ color, size })"
    :style="accentStyle(color)"
    :aria-labelledby="title || $slots.title ? titleId : undefined"
    @close="onClose"
    @click="onClick"
  >
    <header v-if="title || $slots.title || closeLabel" :class="classes.dialogHeader()">
      <h2 v-if="title || $slots.title" :id="titleId" :class="classes.dialogTitle()">
        <slot name="title">
          {{ title }}
        </slot>
      </h2>
      <span v-else />
      <button
        v-if="closeLabel"
        type="button"
        :class="classes.dialogClose()"
        :aria-label="closeLabel"
        @click="dialog?.close()"
      >
        ×
      </button>
    </header>
    <div :class="classes.dialogBody()">
      <slot />
    </div>
    <footer v-if="$slots.footer" :class="classes.dialogFooter()">
      <slot name="footer" />
    </footer>
  </dialog>
</template>
