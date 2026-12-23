import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";



export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es", "cjs"],
      fileName: format => (format === "es" ? "index.js" : "index.cjs"),
    },
    sourcemap: true,
    rollupOptions: {
      external: ["vue", "@eoussama/eomponents"],
    },
  },
  test: {
    environment: "jsdom",
    include: ["test/**/*.test.ts"],
    setupFiles: ["../core/test/dialog.setup.ts"],
  },
});
