import { describe, expect, it, vi } from "vitest";

import { accentCss, accentStyle, contrast, CONTRAST_THRESHOLD, isPaletteName, luminance, onColor, parseColor, setPrefix, toOklch } from "../../src";



const HALF = 127.5;

/**
 * @description
 * Compares channel by channel, to a hundredth of a step.
 *
 * @param color - The color to parse.
 * @param expected - Its channels.
 */
function expectRgb(color: string, expected: readonly number[]): void {
  const rgb = parseColor(color);

  expect(rgb).toHaveLength(3);
  rgb!.forEach((channel, index) => expect(channel, color).toBeCloseTo(expected[index]!, 2));
}

describe("parseColor", () => {
  it.each([
    ["#428bca", [66, 139, 202]],
    ["#428BCA", [66, 139, 202]],
    ["#428bcaff", [66, 139, 202]],
    ["#fff", [255, 255, 255]],
    ["#f0a8", [255, 0, 170]],
    ["  #f0a  ", [255, 0, 170]],
  ])("reads the hex color %s", (color, expected) => {
    expect(parseColor(color)).toEqual(expected);
  });

  it.each([
    ["rgb(66, 139, 202)", [66, 139, 202]],
    ["RGB(66 139 202 / 50%)", [66, 139, 202]],
    ["rgba(66,139,202,0.5)", [66, 139, 202]],
    ["rgb( 66  139  202 )", [66, 139, 202]],
    ["rgb(100% 50% 0%)", [255, HALF, 0]],
    ["rgb(+66 1.5 .5)", [66, 1.5, 0.5]],
    ["rgb(1. 12.75 1e2)", [1, 12.75, 100]],
    ["rgb(1e+2 1500e-1 2.5E1)", [100, 150, 25]],
    ["rgb(300 -20 none)", [255, 0, 0]],
  ])("reads %s", expectRgb);

  // Every sixth of the color wheel, and the middles in between.
  it.each([
    ["hsl(0 100% 50%)", [255, 0, 0]],
    ["hsl(30 100% 50%)", [255, HALF, 0]],
    ["hsl(60 100% 50%)", [255, 255, 0]],
    ["hsl(90 100% 50%)", [HALF, 255, 0]],
    ["hsl(120 100% 50%)", [0, 255, 0]],
    ["hsl(150 100% 50%)", [0, 255, HALF]],
    ["hsl(180 100% 50%)", [0, 255, 255]],
    ["hsl(210 100% 50%)", [0, HALF, 255]],
    ["hsl(240 100% 50%)", [0, 0, 255]],
    ["hsl(270 100% 50%)", [HALF, 0, 255]],
    ["hsl(300 100% 50%)", [255, 0, 255]],
    ["hsl(330 100% 50%)", [255, 0, HALF]],
    ["hsl(120 100% 75%)", [HALF, 255, HALF]],
    ["hsl(120 50% 25%)", [31.875, 95.625, 31.875]],
    ["hsl(220, 80%, 20%)", [10.2, 37.4, 91.8]],
    ["hsla(-140deg 80 20 / 0.5)", [10.2, 37.4, 91.8]],
    ["hsl(940 80% 20%)", [10.2, 37.4, 91.8]],
    ["hsl(0.5turn 100% 50%)", [0, 255, 255]],
    ["hsl(200GRAD 100% 50%)", [0, 255, 255]],
    ["hsl(3.14159265rad 100% 50%)", [0, 255, 255]],
  ])("reads %s", expectRgb);

  it.each([
    ["hwb(240 0% 50%)", [0, 0, HALF]],
    ["hwb(200 20% 20% / 0.5)", [51, 153, 204]],
    ["hwb(200 80% 80%)", [HALF, HALF, HALF]],
    ["hwb(200 60% 20%)", [153, 187, 204]],
    ["hwb(200 90% 30%)", [191.25, 191.25, 191.25]],
  ])("reads %s", expectRgb);

  // The sRGB primaries, as the CSS Color specification writes them in OKLCH.
  it.each([
    ["oklch(0.627955 0.257683 29.2339)", [255, 0, 0]],
    ["oklch(86.6440% 0.294827 142.4953deg / 1)", [0, 255, 0]],
    ["oklch(0.452014 0.313214 264.0520)", [0, 0, 255]],
    ["oklch(0.627955 64.42% 29.2339)", [255, 0, 0]],
    ["oklch(1 none none)", [255, 255, 255]],
    // Dark enough for the straight part of the sRGB curve.
    ["oklch(0.1 0 0)", [3.29, 3.29, 3.29]],
  ])("reads %s", (color, expected) => {
    parseColor(color)!.forEach((channel, index) => expect(channel, color).toBeCloseTo(expected[index]!, 1));
  });

  it.each([
    ["color(srgb 1 0.5 0)", [255, HALF, 0]],
    ["color(SRGB 100% 50% 0%)", [255, HALF, 0]],
    ["color(srgb 0.2 0.4 0.6 / 0.5)", [51, 102, 153]],
  ])("reads %s", expectRgb);

  it("reads all of these without asking the browser", () => {
    const create = vi.spyOn(document, "createElement");

    for (const color of ["#f0a", "rgb(1 2 3)", "rgb(+1 .25 -3.5)", "rgb(1e+2 1e-01 1e02)", "rgb( 1  2  3 )", "rgb(1, 2, 3)", "hsl(1 2% 3%)", "hwb(1 2% 3%)", "oklch(0.5 0.1 20)", "color(srgb 1 0 0)"]) {
      expect(parseColor(color), color).not.toBeNull();
    }

    expect(create).not.toHaveBeenCalled();
  });

  it.each([
    "",
    "#",
    "#ff",
    "#fffff",
    "#fffffff",
    "#fffffffff",
    "#ggg",
    "x#fff",
    "#fff;",
    "rgb(1 2)",
    "rgb(1 2 3x)",
    "rgb(1 2 x3)",
    "rgb 1 2 3",
    "xrgb(1 2 3)",
    "nonsense",
  ])("cannot read \"%s\"", (color) => {
    expect(parseColor(color)).toBeNull();
  });

  it("leaves the rest to the browser, in sRGB", () => {
    expectRgb("rebeccapurple", [102, 51, 153]);
    expectRgb("color-mix(in srgb, red, blue)", [HALF, 0, HALF]);
    // Reported in its own color space unless sRGB is asked for.
    parseColor("lab(100 0 0)")!.forEach(channel => expect(channel).toBeCloseTo(255, 0));
  });

  it("asks the browser with an element nobody sees", () => {
    const compute = globalThis.getComputedStyle;
    const read = vi.spyOn(globalThis, "getComputedStyle").mockImplementation((element) => {
      expect(element.isConnected).toBe(true);
      expect((element as HTMLElement).style.display).toBe("none");

      return compute(element);
    });

    expectRgb("teal", [0, 128, 128]);
    expect(read).toHaveBeenCalledOnce();
    expect(document.body.childElementCount).toBe(0);
  });

  it("does not take the color a variable inherits for its value", () => {
    const create = vi.spyOn(document, "createElement");

    expect(parseColor("var(--nope)")).toBeNull();
    expect(create).not.toHaveBeenCalled();
  });

  it("cannot name colors without a document, or before it has a body", () => {
    const { body } = document;

    body.remove();
    expect(parseColor("teal")).toBeNull();
    document.documentElement.append(body);
    expect(parseColor("teal")).not.toBeNull();

    vi.stubGlobal("document", undefined);
    expect(parseColor("teal")).toBeNull();
    expect(parseColor("#f0a")).toEqual([255, 0, 170]);
  });
});

describe("toOklch", () => {
  it.each([
    ["red", [255, 0, 0], [0.627955, 0.257683, 29.2339]],
    ["lime", [0, 255, 0], [0.86644, 0.294827, 142.4953]],
    ["blue", [0, 0, 255], [0.452014, 0.313214, 264.052]],
    // A hue the arc tangent gives as a negative angle.
    ["deeppink", [255, 20, 147], [0.654868, 0.26136, 356.9447]],
  ] as const)("converts %s", (_, rgb, [l, c, h]) => {
    const color = toOklch(rgb as unknown as [number, number, number]);

    expect(color.l).toBeCloseTo(l, 3);
    expect(color.c).toBeCloseTo(c, 3);
    expect(color.h).toBeCloseTo(h, 0);
  });

  it("goes from black to white", () => {
    expect(toOklch([0, 0, 0])).toEqual({ l: 0, c: 0, h: 0 });
    expect(toOklch([255, 255, 255]).l).toBeCloseTo(1, 6);
    expect(toOklch([255, 255, 255]).c).toBeCloseTo(0, 6);
  });
});

describe("contrast", () => {
  it("weighs the channels as the eye does", () => {
    expect(luminance([255, 0, 0])).toBeCloseTo(0.2126, 6);
    expect(luminance([0, 255, 0])).toBeCloseTo(0.7152, 6);
    expect(luminance([0, 0, 255])).toBeCloseTo(0.0722, 6);
    expect(luminance([255, 255, 255])).toBeCloseTo(1, 6);
    expect(luminance([128, 128, 128])).toBeCloseTo(0.215861, 6);
    // The straight part of the curve, for channels close to black.
    expect(luminance([10, 10, 10])).toBeCloseTo(10 / 255 / 12.92, 8);
    // Its end is a part of it.
    expect(luminance([10.31475, 10.31475, 10.31475])).toBeCloseTo(0.04045 / 12.92, 10);
  });

  it("does not depend on the order", () => {
    expect(contrast("#000", "#fff")).toBeCloseTo(21, 5);
    expect(contrast("#fff", "#000")).toBeCloseTo(21, 5);
    expect(contrast("#fff", "#fff")).toBeCloseTo(1, 5);
    // The lightest gray that is readable on white.
    expect(contrast("#767676", "#fff")).toBeCloseTo(4.54, 2);
  });

  it("needs both colors", () => {
    expect(contrast("var(--x)", "#fff")).toBeNull();
    expect(contrast("#fff", "var(--x)")).toBeNull();
  });
});

describe("onColor", () => {
  it("picks light ink on dark colors and dark ink on light ones", () => {
    expect(onColor("#1f2931")).toMatch(/^oklch\(0\.98 /);
    expect(onColor("#773aac")).toMatch(/^oklch\(0\.98 /);
    expect(onColor("#f8b806")).toMatch(/^oklch\(0\.14 /);
    expect(onColor("#f5f5f5")).toMatch(/^oklch\(0\.14 /);
    expect(onColor("var(--x)")).toBeNull();
  });

  it("keeps a tenth of the chroma in light ink, and four tenths in dark ink", () => {
    // Outside sRGB: clipping it first would lift it over the threshold.
    expect(onColor("oklch(0.57 0.25 150)")).toBe("oklch(0.98 0.025 150)");
    expect(onColor("oklch(0.7 0.1 150)")).toBe("oklch(0.14 0.04 150)");
  });

  it("puts dark ink on a color right at the threshold", () => {
    const channel = 122.1438079466138;

    expect(CONTRAST_THRESHOLD).toBe(0.58);
    expect(toOklch([channel, channel, channel]).l).toBe(CONTRAST_THRESHOLD);
    expect(onColor(`rgb(${channel} ${channel} ${channel})`)).toMatch(/^oklch\(0\.14 /);
  });
});

describe("accent", () => {
  it.each(["blue", "Blue", "x", "brand-2"])("takes %s for a palette name", (color) => {
    expect(isPaletteName(color)).toBe(true);
    expect(accentStyle(color)).toBeUndefined();
    expect(accentCss(color)).toBeUndefined();
  });

  it.each(["#f0a", "rgb(1 2 3)", "var(--brand)", "2blue", "-blue", " blue", "blue "])("takes %s for a CSS color", (color) => {
    expect(isPaletteName(color)).toBe(false);
    expect(accentStyle(color)).toHaveProperty("--eo-accent", color);
  });

  it("applies a CSS color inline, with the ink next to it", () => {
    expect(accentStyle("#ffffff")).toEqual({
      "--eo-accent": "#ffffff",
      "--eo-on-accent": "oklch(0.14 0 89.88)",
    });
    expect(accentCss("#ffffff")).toBe("--eo-accent: #ffffff; --eo-on-accent: oklch(0.14 0 89.88)");
  });

  it("has nothing to apply without a color", () => {
    expect(accentStyle(undefined)).toBeUndefined();
    expect(accentStyle(null)).toBeUndefined();
    expect(accentStyle("")).toBeUndefined();
    expect(accentCss(undefined)).toBeUndefined();
  });

  // Reading one takes a DOM, and this runs while rendering.
  it.each([
    "var(--brand)",
    "rgb(var(--r) 0 0)",
    "rgb(calc(1 + 2) 0 0)",
    "oklch(from red l c h)",
    "color(display-p3 1 0 0)",
    "color-mix(in srgb, red, blue)",
  ])("leaves the ink on %s to the stylesheet", (color) => {
    expect(accentStyle(color)).toEqual({ "--eo-accent": color });
    expect(accentCss(color)).toBe(`--eo-accent: ${color}`);
  });

  it("follows a custom prefix", () => {
    setPrefix("ui");
    expect(Object.keys(accentStyle("#000")!)).toEqual(["--ui-accent", "--ui-on-accent"]);
  });
});
