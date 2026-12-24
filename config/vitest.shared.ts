import type { InlineConfig } from "vitest/node";



// What the test suites of the packages have in common. The paths start from a package.
export const shared = {
  environment: "jsdom",
  // The files of a package run on one page, which saves most of the time.
  isolate: false,
  restoreMocks: true,
  setupFiles: ["../core/test/page.setup.ts", "../core/test/dialog.setup.ts", "../core/test/errors.setup.ts"],
} satisfies InlineConfig;
