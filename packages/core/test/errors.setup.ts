import { afterEach, expect } from "vitest";



// What a listener throws never reaches the test that triggers it, so it is kept
// to fail that test. Shared with the suites of the framework packages.
const errors: unknown[] = [];

globalThis.window?.addEventListener("error", (event) => {
  event.preventDefault();
  errors.push(event.error);
});

afterEach(() => {
  expect(errors.splice(0)).toEqual([]);
});
