<script setup lang="ts">
import {
  EoButton,
  EoCheckbox,
  EoDialog,
  EoField,
  EoRange,
  EoTab,
  EoTabList,
  EoTabPanel,
  EoTabs,
  useTheme,
} from "@eoussama/eomponents-vue";
import { ref } from "vue";



const name = ref("");
const agree = ref(false);
const volume = ref(40);
const tab = ref(0);
const open = ref(false);
const { theme, toggle } = useTheme();
</script>

<template>
  <main class="eo-container eo-stack eo-p-4">
    <h1>Vue</h1>

    <EoField id="name" v-model="name" label="Name" color="blue" />
    <EoCheckbox id="agree" v-model="agree" color="green">
      I agree
    </EoCheckbox>
    <EoRange id="volume" v-model="volume" color="blue" aria-label="Volume" />

    <EoTabs v-model="tab" color="violet">
      <EoTabList aria-label="Sections">
        <EoTab>One</EoTab>
        <EoTab>Two</EoTab>
        <EoTab>Three</EoTab>
      </EoTabList>
      <EoTabPanel>First</EoTabPanel>
      <EoTabPanel>Second</EoTabPanel>
      <EoTabPanel>Third</EoTabPanel>
    </EoTabs>

    <div class="eo-cluster">
      <EoButton id="open" color="red" @click="open = true">
        Open dialog
      </EoButton>
      <EoButton id="theme" @click="toggle">
        Toggle theme
      </EoButton>
    </div>

    <EoDialog v-model:open="open" title="Delete project?" color="red" dismiss-on-backdrop>
      This cannot be undone.
      <template #footer>
        <EoButton id="cancel" variant="ghost" @click="open = false">
          Cancel
        </EoButton>
      </template>
    </EoDialog>

    <output id="state">{{ JSON.stringify({ name, agree, volume, tab, open, theme }) }}</output>
  </main>
</template>
