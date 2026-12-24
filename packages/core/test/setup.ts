import { afterEach, beforeEach, vi } from "vitest";

import { setPrefix } from "../src";



// Every test starts from a blank page. The Sass tests run without one.
beforeEach(() => {
  setPrefix("eo");

  if (typeof document !== "undefined") {
    document.body.innerHTML = "";
    vi.spyOn(document, "addEventListener");
  }
});

// The library listens to the page for good, which is longer than a test.
afterEach(() => {
  vi.unstubAllGlobals();

  if (typeof document !== "undefined") {
    vi.mocked(document.addEventListener).mock.calls.forEach(listener => document.removeEventListener(...listener));
  }
});
