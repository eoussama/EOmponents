import { describe, expect, it } from "vitest";

import { accentStyle, contrast, CONTRAST_THRESHOLD, onColor, parseColor, toOklch } from "../../src";



describe("color", () => {
  it("parses the common notations", () => {
    expect(parseColor("#428bca")).toEqual([66, 139, 202]);
    expect(parseColor("#fff")).toEqual([255, 255, 255]);
    expect(parseColor("#428bcaff")).toEqual([66, 139, 202]);
    expect(parseColor("rgb(66, 139, 202)")).toEqual([66, 139, 202]);
    expect(parseColor("rgb(66 139 202 / 50%)")).toEqual([66, 139, 202]);
    expect(parseColor("var(--nope)")).toBeNull();
  });

  it.each([
    ["hsl(220 80% 20%)", [10, 37, 92]],
    ["hsl(220, 80%, 20%)", [10, 37, 92]],
    ["hsla(-140deg 80 20 / 0.5)", [10, 37, 92]],
    ["hsl(0.5turn 100% 50%)", [0, 255, 255]],
    ["hwb(240 0% 50%)", [0, 0, 128]],
    ["hwb(200 20% 20% / 0.5)", [51, 153, 204]],
    ["hwb(200 80% 80%)", [128, 128, 128]],
    ["oklch(62.796% 0.25768 29.234)", [255, 0, 0]],
    ["oklch(0.86644 0.29483 142.495deg / 1)", [0, 255, 0]],
    ["oklch(1 none none)", [255, 255, 255]],
    ["color(srgb 1 0.5 0)", [255, 128, 0]],
    ["color(srgb 100% 50% 0%)", [255, 128, 0]],
    ["rgb(300 -20 0)", [255, 0, 0]],
  ])("parses %s without a DOM", (color, expected) => {
    expect(parseColor(color)?.map(Math.round)).toEqual(expected);
  });

  it.each([
    "rgb(var(--r) 0 0)",
    "rgb(calc(1 + 2) 0 0)",
    "oklch(from red l c h)",
    "color(display-p3 1 0 0)",
    "rgb(1 2)",
  ])("leaves %s to the stylesheet", (color) => {
    expect(accentStyle(color)).toEqual({ "--eo-accent": color });
  });

  it("sets the ink next to an accent it can read", () => {
    expect(accentStyle("hsl(220 80% 20%)")?.["--eo-on-accent"]).toMatch(/^oklch\(0\.98 /);
    expect(accentStyle("oklch(0.85 0.18 95)")?.["--eo-on-accent"]).toMatch(/^oklch\(0\.14 /);
    expect(accentStyle("blue")).toBeUndefined();
  });

  it("converts to OKLCH", () => {
    const blue = toOklch([66, 139, 202]);

    expect(blue.l).toBeCloseTo(0.62, 1);
    expect(blue.h).toBeGreaterThan(240);
    expect(blue.h).toBeLessThan(260);
    expect(toOklch([255, 255, 255]).l).toBeCloseTo(1, 3);
    expect(toOklch([0, 0, 0]).l).toBeCloseTo(0, 3);
  });

  it("measures contrast", () => {
    expect(contrast("#000", "#fff")).toBeCloseTo(21, 5);
    expect(contrast("#fff", "#fff")).toBeCloseTo(1, 5);
    expect(contrast("var(--x)", "#fff")).toBeNull();
  });

  it("picks light ink on dark colors and dark ink on light ones", () => {
    expect(onColor("#1f2931")).toMatch(/^oklch\(0\.98 /);
    expect(onColor("#773aac")).toMatch(/^oklch\(0\.98 /);
    expect(onColor("#f8b806")).toMatch(/^oklch\(0\.14 /);
    expect(onColor("#f5f5f5")).toMatch(/^oklch\(0\.14 /);
    // Outside sRGB: clipping it first would lift it over the threshold.
    expect(onColor("oklch(0.57 0.25 150)")).toBe("oklch(0.98 0.025 150)");
    expect(onColor("var(--x)")).toBeNull();
    expect(CONTRAST_THRESHOLD).toBe(0.58);
  });
});
