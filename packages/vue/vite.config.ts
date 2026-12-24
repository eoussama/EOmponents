import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";
import { shared } from "../../config/vitest.shared";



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
    ...shared,
    include: ["test/**/*.test.ts"],
  },
});
