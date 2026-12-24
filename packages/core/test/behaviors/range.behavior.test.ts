import { describe, expect, it } from "vitest";

import { rangePercent, syncRange } from "../../src";



function create(attributes: Record<string, string>): HTMLInputElement {
  const input = document.createElement("input");

  Object.entries({ type: "range", ...attributes }).forEach(([name, value]) => input.setAttribute(name, value));

  return input;
}

describe("range", () => {
  it.each([
    ["goes from 0 to 100 by default", { value: "25" }, 25],
    ["counts from the minimum", { min: "50", value: "75" }, 50],
    ["counts up to the maximum", { max: "50", value: "25" }, 50],
    ["counts between the two", { min: "-10", max: "30", value: "0" }, 25],
    ["is empty on a track of no length", { min: "5", max: "5", value: "5" }, 0],
    ["is empty on a track that ends before it starts", { min: "5", max: "1", value: "5" }, 0],
    // Other types do not keep the value between the two.
    ["starts at 0", { type: "number", min: "10", max: "20", value: "0" }, 0],
    ["ends at 100", { type: "number", min: "10", max: "20", value: "30" }, 100],
  ])("%s", (_, attributes, percent) => {
    expect(rangePercent(create(attributes))).toBe(percent);
  });

  it("fills the track up to the value", () => {
    const input = create({ max: "200", value: "50" });

    syncRange(input);
    expect(input.style.getPropertyValue("--eo-range-fill")).toBe("25%");
  });
});
