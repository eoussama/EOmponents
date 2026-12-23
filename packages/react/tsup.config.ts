import { defineConfig } from "tsup";



export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  target: "es2022",
  external: ["react", "react-dom", "react/jsx-runtime", "@eoussama/eomponents"],
  // Every component is interactive or cheap enough to ship to the client; the
  // directive lets them be imported straight into React Server Components.
  banner: { js: "'use client';" },
});
