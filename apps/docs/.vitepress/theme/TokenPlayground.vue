<script setup lang="ts">
import { configure } from "@eoussama/eomponents";

import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";



// A live demonstration of runtime configuration: the controls call
// `configure()` scoped to the preview element, so the rest of the site is
// left alone.

const target = ref<HTMLElement>();
const radius = ref(3);
const depth = ref(3);
const blue = ref("#428bca");
const dark = ref(false);

let restore: (() => void) | undefined;

const code = computed(
  () => `configure({
  theme: "${dark.value ? "dark" : "light"}",
  colors: { blue: "${blue.value}" },
  tokens: {
    "radius": "${radius.value}px",
    "radius-lg": "${radius.value * 3}px",
    "key-depth": "${depth.value}px",
  },
});`,
);

function apply(): void {
  if (!target.value) {
    return;
  }

  restore?.();
  restore = configure({
    target: target.value,
    theme: dark.value ? "dark" : "light",
    colors: { blue: blue.value },
    tokens: {
      "radius": `${radius.value}px`,
      "radius-lg": `${radius.value * 3}px`,
      "key-depth": `${depth.value}px`,
    },
  });
}

onMounted(apply);
watch([radius, depth, blue, dark], apply);
onBeforeUnmount(() => restore?.());
</script>

<template>
  <div class="eo-demo">
    <div ref="target" class="eo-demo__preview vp-raw">
      <div class="eo-row">
        <div class="eo-col eo-col-md-5 eo-stack">
          <label class="eo-stack eo-gap-1">
            <span>Radius — {{ radius }}px</span>
            <input v-model.number="radius" type="range" class="eo-range eo-blue" min="0" max="20">
          </label>
          <label class="eo-stack eo-gap-1">
            <span>Key depth — {{ depth }}px</span>
            <input v-model.number="depth" type="range" class="eo-range eo-blue" min="0" max="8">
          </label>
          <label class="eo-cluster">
            <input v-model="blue" type="color" aria-label="Blue">
            <span>Blue — <code class="eo-code">{{ blue }}</code></span>
          </label>
          <label class="eo-check">
            <input v-model="dark" type="checkbox" role="switch" class="eo-switch eo-blue"> Dark theme
          </label>
        </div>

        <div class="eo-col eo-col-md-7 eo-stack">
          <div class="eo-cluster">
            <button class="eo-btn eo-blue">
              Primary
            </button>
            <button class="eo-btn">
              Default
            </button>
            <button class="eo-btn eo-btn--invert eo-blue">
              Invert
            </button>
            <span class="eo-cig eo-blue">blue</span>
            <kbd class="eo-kbd">Ctrl</kbd>
          </div>
          <div class="eo-field eo-blue eo-field--block">
            <div class="eo-field__box">
              <input id="playground-field" class="eo-field__input" placeholder=" " value="Rounded by --eo-radius">
              <label class="eo-field__label" for="playground-field">Field</label>
            </div>
          </div>
          <div class="eo-alert eo-blue">
            <p class="eo-alert__title">
              Nothing was recompiled
            </p>
            These controls only change CSS custom properties.
          </div>
        </div>
      </div>
    </div>
    <div class="language-ts">
      <pre><code>{{ code }}</code></pre>
    </div>
  </div>
</template>
