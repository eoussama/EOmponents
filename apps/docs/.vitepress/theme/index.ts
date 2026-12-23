import type { Theme } from "vitepress";

import { autoInit, setTheme } from "@eoussama/eomponents";
import { useData, useRoute } from "vitepress";
import DefaultTheme from "vitepress/theme";
import { nextTick, onMounted, watch } from "vue";

import TokenPlayground from "./TokenPlayground.vue";



// After the default theme, to override it.
import "./eomponents.scss";
import "./custom.css";



export default {
  extends: DefaultTheme,

  enhanceApp({ app }) {
    app.component("TokenPlayground", TokenPlayground);
  },

  setup() {
    const { isDark } = useData();
    const route = useRoute();

    // The previews follow the site's light / dark switch.
    const syncTheme = (): void => setTheme(isDark.value ? "dark" : "light");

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
