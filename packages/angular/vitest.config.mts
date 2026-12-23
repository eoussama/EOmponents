import { defineConfig } from "vitest/config";



// The tests run against the *built* package (dist), linked at runtime by the
// JIT compiler — the same artifact an application consumes.
export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["test/**/*.test.ts"],
    setupFiles: ["test/setup.ts", "../core/test/dialog.setup.ts"],
  },
});
