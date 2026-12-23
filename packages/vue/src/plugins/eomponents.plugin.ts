import type { App, Plugin } from "vue";

import * as components from "../components";



/**
 * @description
 * Registers every component globally: `app.use(EOmponents)`.
 * Importing components individually works too and tree-shakes better.
 */
export const EOmponents: Plugin = {
  install(app: App) {
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component);
    }
  },
};
