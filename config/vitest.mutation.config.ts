import { defineConfig } from "vitest/config";



// Every test suite for Stryker, but not the tests of the stylesheet: no mutant of the
// sources can fail those.
export default defineConfig({
  test: {
    projects: [
      "packages/{react,vue,svelte,angular}",
      { extends: "packages/core/vitest.config.ts", root: "packages/core", test: { name: "core", exclude: ["test/scss.test.ts"] } },
    ],
  },
});
