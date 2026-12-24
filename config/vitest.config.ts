import { defineConfig } from "vitest/config";



// Every test suite at once, to measure how much of the code they cover together.
export default defineConfig({
  test: {
    projects: ["packages/{core,react,vue,svelte,angular}"],
    coverage: {
      // The tests of the Angular package run against what it ships.
      include: ["packages/*/src/**", "packages/angular/dist/**/*.mjs"],
      reporter: ["text"],
      reportsDirectory: "reports/coverage",
      thresholds: { 100: true },
    },
  },
});
