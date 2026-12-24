/** @type {import("@stryker-mutator/api/core").PartialStrykerOptions} */
export default {
  testRunner: "vitest",
  // pnpm does not hoist the plugins next to @stryker-mutator/core, so they are named explicitly.
  plugins: ["@stryker-mutator/vitest-runner", "./config/stryker.ignorer.js"],
  // Not every test reaches the sources through an import: Angular has a build in between.
  vitest: { configFile: "config/vitest.mutation.config.ts", related: false },
  mutate: ["packages/*/src/**/*.{ts,tsx,vue,svelte}"],
  // The packages are tested against the built core, so its build has to be there.
  ignorePatterns: ["apps", "assets", "reports", "packages/blazor", "packages/!(core)/dist", "packages/angular/.angular"],
  // The tests of the Angular package run against what it ships.
  buildCommand: "node config/stryker.build.js",
  ignorers: ["angular", "react", "vue"],
  incremental: true,
  reporters: ["html", "json", "clear-text", "progress"],
  clearTextReporter: { allowColor: false, logTests: false },
  thresholds: { high: 100, low: 100, break: 100 },
  concurrency: "60%",
  // The first mutants wait for the workers to start, and a timeout counts as killed.
  timeoutMS: 30_000,
};
