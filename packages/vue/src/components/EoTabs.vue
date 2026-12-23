<script setup lang="ts">
import {
  accentStyle,
  classes,
  tabs as createTabs,
  type EoColor,
  type TabsController,
} from '@eomponents/core';
import { nextTick, onBeforeUnmount, onMounted, onUpdated, useTemplateRef, watch } from 'vue';

/**
 * Accessible tabs. Compose with `EoTabList`, `EoTab` and `EoTabPanel`; tabs
 * and panels are matched by order. `v-model` holds the selected index.
 */
const props = defineProps<{
  color?: EoColor;
  vertical?: boolean;
  fill?: boolean;
  /** `auto` selects on arrow keys; `manual` waits for Enter / Space. */
  activation?: 'auto' | 'manual';
}>();

const model = defineModel<number>({ default: 0 });
const root = useTemplateRef<HTMLElement>('root');
let controller: TabsController | null = null;

onMounted(() => {
  if (!root.value) return;

  controller = createTabs(root.value, {
    selected: model.value,
    activation: props.activation,
    onChange: ({ index }) => {
      model.value = index;

      // Controlled: if the parent did not accept the change, snap back.
      void nextTick(() => {
        if (controller && model.value !== controller.selected) {
          controller.select(model.value, { silent: true });
        }
      });
    },
  });
});

onUpdated(() => controller?.refresh());
watch(model, (index) => controller?.select(index, { silent: true }), { flush: 'post' });
onBeforeUnmount(() => controller?.destroy());

defineExpose({
  /** Re-reads tabs and panels from the DOM after adding or removing some. */
  refresh: () => controller?.refresh(),
});
</script>

<template>
  <div ref="root" :class="classes.tabs({ color, vertical, fill })" :style="accentStyle(color)">
    <slot />
  </div>
</template>
