<script setup lang="ts">
import type { TEoColor } from "@eoussama/eomponents";
import { accentStyle, classes, cx } from "@eoussama/eomponents";
import { computed, useAttrs, useId } from "vue";
import { valueOf } from "../helpers/index.js";



/**
 * @description
 * A text control with a floating label, hint and error message. Supports `v-model`.
 */
defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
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
     * Which control to render. `select` takes `<option>` children.
     */
    as?: "input" | "textarea" | "select";
    id?: string;
  }>(),
  { as: "input" },
);

const model = defineModel<string | number>();
const attrs = useAttrs();
const uid = useId();

// The server renderer writes a tag as it is, so nothing else may get through.
const tag = computed(() => (props.as === "textarea" || props.as === "select" ? props.as : "input"));
const controlId = computed(() => props.id ?? uid);
const messageId = computed(() => `${controlId.value}-message`);
const message = computed(() => props.error || props.hint);


function onInput(event: Event): void {
  model.value = (event.target as HTMLInputElement).value;
}
</script>

<template>
  <div :class="classes.field({ color, block, invalid: Boolean(error) })" :style="accentStyle(color)">
    <div :class="classes.fieldBox()">
      <component
        :is="tag"
        v-bind="{ ...attrs, ...valueOf(model) }"
        :id="controlId"
        :class="classes.fieldInput()"
        :placeholder="tag === 'select' ? undefined : (attrs.placeholder ?? ' ')"
        :aria-invalid="error ? 'true' : attrs['aria-invalid']"
        :aria-describedby="cx(attrs['aria-describedby'] as string, message && messageId) || undefined"
        @input="onInput"
      >
        <slot v-if="tag === 'select'" />
      </component>
      <label :class="classes.fieldLabel()" :for="controlId">{{ label }}</label>
    </div>
    <p v-if="message" :id="messageId" :class="error ? classes.fieldError() : classes.fieldHint()">
      {{ message }}
    </p>
  </div>
</template>
