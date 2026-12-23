import dx from "@eoussama/dx";



export default dx({
  react: true,
  svelte: true,
  vue: true,
  ignores: [
    // Markup in the docs is laid out to be read.
    "**/*.md/*.{html,svelte,vue}",
  ],
}, {
  name: "eomponents/scripts",
  files: ["**/scripts/*.mjs", "apps/examples/e2e.mjs"],
  rules: {
    // Command-line scripts report on the console and run from top to bottom.
    "antfu/no-top-level-await": "off",
    "no-console": "off",
  },
}, {
  name: "eomponents/docs-snippets",
  files: ["**/*.md/**"],
  rules: {
    // Snippets are fragments of an application, not modules.
    "jsdoc/require-jsdoc": "off",
    "no-console": "off",
  },
}, {
  name: "eomponents/built-package",
  files: ["packages/angular/test/**"],
  rules: {
    // The Angular tests run against what the package ships.
    "antfu/no-import-dist": "off",
  },
}).override("antfu/react/rules", config => ({
  ...config,
  // The composables of the other packages are not React hooks.
  files: ["packages/react/**/*.{ts,tsx}", "apps/examples/src/react.tsx", "**/*.md/*.tsx"],
  rules: {
    ...config.rules,
    // React 18 is supported, where a ref only reaches a component through forwardRef.
    "react/no-forward-ref": "off",

    // Only matters to the hot reload of an application.
    "react-refresh/only-export-components": "off",
  },
}));
