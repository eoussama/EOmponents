<script setup lang="ts">
import type { ITabsBehaviorOptions, ITabsController, TEoColor } from "@eoussama/eomponents";
import { accentStyle, classes, tabs as createTabs } from "@eoussama/eomponents";
import { nextTick, onBeforeUnmount, onMounted, onUpdated, useTemplateRef, watch } from "vue";



/**
 * @description
 * Accessible tabs. Compose with `EoTabList`, `EoTab` and `EoTabPanel`; tabs
 * and panels are matched by order. `v-model` holds the selected index.
 */
const props = defineProps<{
  color?: TEoColor;
  vertical?: boolean;
  fill?: boolean;
  /**
   * @description
   * `auto` selects on arrow keys; `manual` waits for Enter / Space.
   */
  activation?: ITabsBehaviorOptions["activation"];
}>();

const model = defineModel<number>({ default: 0 });
const root = useTemplateRef<HTMLElement>("root");
let controller: ITabsController | null = null;

onMounted(() => {
  if (!root.value) {
    return;
  }

  controller = createTabs(root.value, {
    selected: model.value,
    get activation() {
      return props.activation;
    },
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

onUpdated(refresh);
watch(model, index => controller?.select(index, { silent: true }), { flush: "post" });
onBeforeUnmount(() => controller?.destroy());

/**
 * @description
 * Re-reads tabs and panels from the DOM after adding or removing some.
 */
function refresh(): void {
  controller?.refresh();
}

defineExpose({ refresh });
</script>

<template>
  <div ref="root" :class="classes.tabs({ color, vertical, fill })" :style="accentStyle(color)">
    <slot />
  </div>
</template>
