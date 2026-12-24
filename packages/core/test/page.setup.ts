import { beforeEach } from "vitest";



// Every test starts on a page without a theme or a style. The Sass tests have no page.
// Shared with the suites of the framework packages.
beforeEach(() => {
  ["data-eo-theme", "style"].forEach(name => globalThis.document?.documentElement.removeAttribute(name));
});
