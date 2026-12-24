import { describe, expect, it } from "vitest";

import { cls, data, getPrefix, prop, setPrefix } from "../../src";



describe("prefix", () => {
  it("starts every name with the prefix", () => {
    expect(getPrefix()).toBe("eo");
    expect(prop("radius")).toBe("--eo-radius");
    expect(cls("btn")).toBe("eo-btn");
    expect(data("theme")).toBe("data-eo-theme");
  });

  it.each(["ui", "UI", "my-app", "a1", "x_y"])("accepts %s", (prefix) => {
    setPrefix(prefix);
    expect(getPrefix()).toBe(prefix);
    expect(cls("btn")).toBe(`${prefix}-btn`);
  });

  it.each(["", "9lives", "-eo", "e o", " eo", "eo ", "eo.btn"])("refuses \"%s\" and keeps the one it had", (prefix) => {
    expect(() => setPrefix(prefix)).toThrow(new TypeError(`EOmponents: invalid prefix "${prefix}".`));
    expect(getPrefix()).toBe("eo");
  });
});
