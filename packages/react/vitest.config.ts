import { defineConfig } from "vitest/config";



export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["test/**/*.test.tsx"],
    setupFiles: ["../core/test/dialog.setup.ts"],
  },
});
