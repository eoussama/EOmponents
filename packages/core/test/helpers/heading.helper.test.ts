import { describe, expect, it } from "vitest";

import { headingTag } from "../../src";



describe("headingTag", () => {
  it.each([
    [1, "h1"],
    [6, "h6"],
    ["2", "h2"],
    [0, "h1"],
    [9, "h6"],
    [2.5, "h2"],
    ["1><img src=x onerror=alert(1)", "h1"],
    [undefined, "h1"],
  ])("turns %s into %s", (level, tag) => {
    expect(headingTag(level as never)).toBe(tag);
  });
});
