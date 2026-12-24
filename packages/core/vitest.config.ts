import { defineConfig } from "vitest/config";
import { shared } from "../../config/vitest.shared";



export default defineConfig({
  test: {
    ...shared,
    include: ["test/**/*.test.ts"],
    // The Sass tests compile the whole library, twice in places.
    testTimeout: 30_000,
    setupFiles: ["test/setup.ts", ...shared.setupFiles],
  },
});
