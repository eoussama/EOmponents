import { describe, expect, it } from "vitest";

import { accentStyle, classes, cx, setPrefix } from "../../src";



describe("class builders", () => {
  it("joins class values", () => {
    expect(cx("a", false, null, ["b", { c: true, d: 0 }], undefined, "e")).toBe("a b c e");
  });

  it("builds component classes", () => {
    expect(classes.btn()).toBe("eo-btn");
    expect(classes.btn({ color: "blue", size: "lg", variant: "invert", block: true })).toBe(
      "eo-btn eo-btn--invert eo-btn--lg eo-btn--block eo-blue",
    );
    expect(classes.btn({ size: "md", variant: "solid" })).toBe("eo-btn");
    expect(classes.cig({ round: true, variant: "invert", color: "red" })).toBe(
      "eo-cig eo-cig--invert eo-cig--round eo-red",
    );
    expect(classes.landleg({ size: "full", gradient: "radial", color: "dark" })).toBe(
      "eo-landleg eo-landleg--full eo-landleg--radial eo-dark",
    );
    expect(classes.fieldInput()).toBe("eo-field__input");
    expect(classes.tabs({ vertical: true })).toBe("eo-tabs eo-tabs--vertical");
  });

  it("applies arbitrary colors inline instead of as a class", () => {
    expect(classes.btn({ color: "#ff00aa" })).toBe("eo-btn");
    expect(accentStyle("blue")).toBeUndefined();
    expect(accentStyle(undefined)).toBeUndefined();
    expect(accentStyle("#ffffff")).toEqual({
      "--eo-accent": "#ffffff",
      "--eo-on-accent": "oklch(0.14 0 89.88)",
    });
    expect(accentStyle("var(--brand)")).toEqual({ "--eo-accent": "var(--brand)" });
  });

  it("follows a custom prefix", () => {
    setPrefix("ui");
    expect(classes.btn({ color: "blue", size: "sm" })).toBe("ui-btn ui-btn--sm ui-blue");
    expect(accentStyle("#000")).toHaveProperty("--ui-accent", "#000");
    expect(() => setPrefix("9 lives")).toThrow(TypeError);
  });
});
