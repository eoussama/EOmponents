import { defineConfig } from "vitest/config";
import { shared } from "../../config/vitest.shared";



// The tests run against the *built* package (dist), linked at runtime by the
// JIT compiler — the same artifact an application consumes.
export default defineConfig({
  test: {
    ...shared,
    include: ["test/**/*.test.ts"],
    setupFiles: ["test/setup.ts", ...shared.setupFiles],
    // Goes through Vite rather than Node.js, which is what maps the coverage back
    // to the sources.
    server: { deps: { inline: [/\/angular\/dist\//] } },
  },
});
