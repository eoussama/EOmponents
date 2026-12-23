<script setup lang="ts">
import { accentStyle, classes, isBackdropClick, type EoColor, type EoSize } from '@eomponents/core';
import { onMounted, useId, useTemplateRef, watch } from 'vue';

/**
 * A modal dialog on the native `<dialog>` element: focus trapping, Esc and the
 * backdrop come from the browser. Bind visibility with `v-model:open`.
 */
const props = withDefaults(
  defineProps<{
    /** Heading, and the dialog's accessible name. */
    title?: string;
    color?: EoColor;
    size?: EoSize;
    /** Close when the backdrop is clicked. */
    dismissOnBackdrop?: boolean;
    /** Label of the close button. Pass an empty string to hide the button. */
    closeLabel?: string;
  }>(),
  { closeLabel: 'Close' },
);

const emit = defineEmits<{
  /** The dialog closed — Esc, the close button, the backdrop or a form inside it. */
  close: [returnValue: string];
}>();

const open = defineModel<boolean>('open', { default: false });
const dialog = useTemplateRef<HTMLDialogElement>('dialog');
const titleId = useId();

const sync = (): void => {
  const element = dialog.value;
  if (!element) return;

  if (open.value && !element.open) element.showModal();
  else if (!open.value && element.open) element.close();
};

onMounted(sync);
watch(open, sync);

function onClose(): void {
  open.value = false;
  emit('close', dialog.value?.returnValue ?? '');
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
        <slot name="title">{{ title }}</slot>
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
    <div :class="classes.dialogBody()"><slot /></div>
    <footer v-if="$slots.footer" :class="classes.dialogFooter()"><slot name="footer" /></footer>
  </dialog>
</template>
