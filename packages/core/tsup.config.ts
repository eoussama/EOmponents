import { defineConfig } from "tsup";



export default defineConfig([
  {
    entry: { index: "src/index.ts", auto: "src/auto.ts" },
    format: ["esm", "cjs"],
    dts: true,
    // Both entries share one runtime, in CommonJS as well.
    splitting: true,
    sourcemap: true,
    target: "es2022",
    treeshake: true,
  },
  {
    entry: { "eomponents.global": "src/global.ts" },
    format: ["iife"],
    globalName: "EOmponents",
    outExtension: () => ({ js: ".js" }),
    // A script tag cannot resolve imports.
    noExternal: ["@eoussama/core"],
    minify: true,
    sourcemap: true,
    target: "es2020",
  },
]);
