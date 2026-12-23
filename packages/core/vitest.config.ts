import { defineConfig } from "vitest/config";



export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["test/**/*.test.ts"],
    // The Sass tests compile the whole library, twice in places.
    testTimeout: 30_000,
    setupFiles: ["test/setup.ts", "test/dialog.setup.ts"],
  },
});
