import { autoInit } from "./behaviors";



// Side-effect entry: importing `@eoussama/eomponents/auto` initializes the page.
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => autoInit(), { once: true });
  }
  else {
    autoInit();
  }
}

export { autoInit };
