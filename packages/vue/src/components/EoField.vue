<script setup lang="ts">
import { accentStyle, classes, type EoColor } from '@eomponents/core';
import { computed, useAttrs, useId } from 'vue';

/** A text control with a floating label, hint and error message. Supports `v-model`. */
defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** The floating label. It is the control's accessible name. */
    label: string;
    /** Helper text shown under the control. */
    hint?: string;
    /** Error message. Marks the control invalid and replaces the hint. */
    error?: string;
    color?: EoColor;
    /** Stretch to the container's width. */
    block?: boolean;
    /** Which control to render. `select` takes `<option>` children. */
    as?: 'input' | 'textarea' | 'select';
    id?: string;
  }>(),
  { as: 'input' },
);

const model = defineModel<string | number>();
const attrs = useAttrs();
const uid = useId();

const controlId = computed(() => props.id ?? uid);
const messageId = computed(() => `${controlId.value}-message`);
const message = computed(() => props.error || props.hint);
const value = computed(() => (model.value === undefined ? {} : { value: model.value }));

function onInput(event: Event): void {
  model.value = (event.target as HTMLInputElement).value;
}
</script>

<template>
  <div :class="classes.field({ color, block, invalid: Boolean(error) })" :style="accentStyle(color)">
    <div :class="classes.fieldBox()">
      <component
        :is="as"
        v-bind="{ ...attrs, ...value }"
        :id="controlId"
        :class="classes.fieldInput()"
        :placeholder="as === 'select' ? undefined : (attrs.placeholder ?? ' ')"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="message ? messageId : undefined"
        @input="onInput"
      >
        <slot v-if="as === 'select'" />
      </component>
      <label :class="classes.fieldLabel()" :for="controlId">{{ label }}</label>
    </div>
    <p v-if="message" :id="messageId" :class="error ? classes.fieldError() : classes.fieldHint()">
      {{ message }}
    </p>
  </div>
</template>
