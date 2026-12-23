// The default theme comes first so the stylesheets below can override it.
import DefaultTheme from 'vitepress/theme';

import './generated/eomponents.css';
import './custom.css';

import { autoInit } from '@eomponents/core';
import type { Theme } from 'vitepress';
import { useData, useRoute } from 'vitepress';
import { nextTick, onMounted, watch } from 'vue';
import TokenPlayground from './TokenPlayground.vue';

export default {
  extends: DefaultTheme,

  enhanceApp({ app }) {
    app.component('TokenPlayground', TokenPlayground);
  },

  setup() {
    const { isDark } = useData();
    const route = useRoute();

    // The previews follow the site's light / dark switch.
    const syncTheme = (): void => {
      document.documentElement.setAttribute('data-eo-theme', isDark.value ? 'dark' : 'light');
    };

    // Tabs, range fills and dialog triggers in the previews are wired from markup.
    const init = (): void => void nextTick(() => autoInit());

    onMounted(() => {
      syncTheme();
      init();
    });
    watch(isDark, syncTheme);
    watch(() => route.path, init);
  },
} satisfies Theme;
