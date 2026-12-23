import { afterEach } from "vitest";

import { setPrefix } from "../src";



// Every test starts from a blank page. The Sass tests run without one.
afterEach(() => {
  setPrefix("eo");

  if (typeof document === "undefined") {
    return;
  }

  document.body.innerHTML = "";
  document.documentElement.removeAttribute("style");
  document.documentElement.removeAttribute("data-eo-theme");
});
