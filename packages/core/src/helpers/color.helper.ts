import type { TNullable, TUnsafe } from "@eoussama/core";
import type { TRgb } from "../types";
import { CONTRAST_THRESHOLD } from "../constants";
import { prop } from "./prefix.helper";



// OKLCH lightness of the two inks text can take on a color.
const INK_DARK = 0.14;
const INK_LIGHT = 0.98;

const HEX = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;

const COLOR_FN = /^(rgb|hsl|hwb|oklch|color)a?\(([^/()]+)/i;

const COMPONENT = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(%|deg|grad|rad|turn)?$/i;

const UNITS: Record<string, number> = { deg: 1, grad: 0.9, rad: 180 / Math.PI, turn: 360 };

// One component of a color function as a number. `whole` is what `100%` stands for.
function component(token: TUnsafe<string>, whole: number): number {
  const match = COMPONENT.exec(String(token));

  if (!match) {
    return token === "none" ? 0 : Number.NaN;
  }

  const [, value, unit = "deg"] = match;

  return Number(value) * (unit === "%" ? whole / 100 : UNITS[unit.toLowerCase()]!);
}

function fromHsl(hue: number, saturation: number, lightness: number): TRgb {
  const turn = ((hue % 360) + 360) % 360;
  const reach = saturation * Math.min(lightness, 1 - lightness);

  return [0, 8, 4].map((offset) => {
    const k = (offset + turn / 30) % 12;

    return (lightness - reach * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255;
  }) as [number, number, number];
}

function fromHwb(hue: number, whiteness: number, blackness: number): TRgb {
  // Past 100% the two only keep their proportions, which leaves a gray.
  const total = Math.max(1, whiteness + blackness);
  const white = whiteness / total;
  const pure = 1 - white - blackness / total;

  return fromHsl(hue, 1, 0.5).map(value => value * pure + white * 255) as [number, number, number];
}

function gamma(value: number): number {
  const v = Math.abs(value);

  // Stryker disable next-line EqualityOperator: no color lands on the very value where the two halves meet.
  return Math.sign(value) * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055) * 255;
}

function fromOklch(lightness: number, chroma: number, hue: number): TRgb {
  const a = chroma * Math.cos((hue * Math.PI) / 180);
  const b = chroma * Math.sin((hue * Math.PI) / 180);

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [
    gamma(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    gamma(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    gamma(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

function parseFunction(input: string): TNullable<TRgb> {
  const match = COLOR_FN.exec(input);

  if (!match) {
    return null;
  }

  const args = match[2]!.trim().split(/[\s,]+/);

  switch (match[1]!.toLowerCase()) {
    case "rgb":
      return [component(args[0], 255), component(args[1], 255), component(args[2], 255)];

    case "hsl":
      return fromHsl(component(args[0], 360), component(args[1], 100) / 100, component(args[2], 100) / 100);

    case "hwb":
      return fromHwb(component(args[0], 360), component(args[1], 100) / 100, component(args[2], 100) / 100);

    case "oklch":
      return fromOklch(component(args[0], 1), component(args[1], 0.4), component(args[2], 360));

    // `color()`, which is only read in sRGB.
    default:
      return args[0]!.toLowerCase() === "srgb"
        ? [component(args[1], 1) * 255, component(args[2], 1) * 255, component(args[3], 1) * 255]
        : null;
  }
}

// Colors outside sRGB keep channels below 0 or above 255, as in the browser.
function parseStatic(value: string): TNullable<TRgb> {
  const input = value.trim();
  const hex = HEX.exec(input)?.[1];

  if (hex) {
    const full = hex.length <= 4 ? [...hex].map(c => c + c).join("") : hex;

    return [0, 2, 4].map(i => Number.parseInt(full.slice(i, i + 2), 16)) as [number, number, number];
  }

  const rgb = parseFunction(input);

  // A `calc()`, a `var()` or a relative color leaves a component unread.
  return rgb && !rgb.some(Number.isNaN) ? rgb : null;
}

function resolveColor(value: string): TNullable<TRgb> {
  const direct = parseStatic(value);

  if (direct) {
    return direct;
  }
  // A `var()` only means something in context; resolving it on a probe element
  // would silently yield the inherited color.
  if (value.includes("var(") || typeof document === "undefined" || !document.body) {
    return null;
  }

  const probe = document.createElement("span");

  probe.style.color = value;
  if (!probe.style.color) {
    return null;
  }

  // Browsers keep `lab()` or `color-mix()` in their own color space, so ask for
  // sRGB. Those without relative colors ignore this line.
  probe.style.color = `color(from ${value} srgb r g b)`;

  probe.style.display = "none";
  document.body.appendChild(probe);
  const resolved = getComputedStyle(probe).color;

  probe.remove();

  return parseStatic(resolved);
}

/**
 * @description
 * Parses a CSS color into sRGB channels (0–255), clipping what sRGB cannot show.
 *
 * Hex, `rgb()`, `hsl()`, `hwb()`, `oklch()` and `color(srgb …)` are parsed directly.
 * Anything else, such as a named color, is resolved by the browser when a DOM is
 * available.
 *
 * @param value - Any CSS color.
 * @returns The channels, or `null` when the color cannot be resolved (for example a `var()`).
 */
export function parseColor(value: string): TNullable<TRgb> {
  const rgb = resolveColor(value);

  return rgb && rgb.map(channel => Math.min(255, Math.max(0, channel))) as [number, number, number];
}

function linear(value: number): number {
  const v = Math.abs(value) / 255;

  return Math.sign(value) * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
}

/**
 * @description
 * Converts sRGB channels (0–255) to OKLCH. Hue is in degrees.
 *
 * @param rgb - The sRGB channels.
 * @returns The lightness (0-1), chroma and hue.
 */
export function toOklch(rgb: TRgb): { l: number; c: number; h: number } {
  const [r, g, b] = rgb.map(linear) as [number, number, number];

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const hue = (Math.atan2(bb, a) * 180) / Math.PI;

  return { l: lightness, c: Math.hypot(a, bb), h: hue < 0 ? hue + 360 : hue };
}

/**
 * @description
 * WCAG relative luminance of sRGB channels (0–255).
 *
 * @param rgb - The sRGB channels.
 * @returns The luminance, from 0 (black) to 1 (white).
 */
export function luminance(rgb: TRgb): number {
  const [r, g, b] = rgb.map(linear) as [number, number, number];

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * @description
 * WCAG contrast ratio between two colors.
 *
 * @param a - One color.
 * @param b - The other color.
 * @returns The ratio, from 1 to 21, or `null` if either color cannot be parsed.
 */
export function contrast(a: string, b: string): TNullable<number> {
  const first = parseColor(a);
  const second = parseColor(b);

  if (!first || !second) {
    return null;
  }

  const [hi, lo] = [luminance(first), luminance(second)].sort((x, y) => y - x) as [number, number];

  return (hi + 0.05) / (lo + 0.05);
}

const round = (value: number, digits = 4): number => Number(value.toFixed(digits));

function inkOn(rgb: TRgb): string {
  const { l, c, h } = toOklch(rgb);
  const dark = l < CONTRAST_THRESHOLD;

  return `oklch(${dark ? INK_LIGHT : INK_DARK} ${round(c * (dark ? 0.1 : 0.4))} ${round(h, 2)})`;
}

/**
 * @description
 * The text color to place on `color`: a deep, slightly tinted ink on light
 * colors and an almost-white one on dark colors. Same formula as the
 * stylesheet, so JavaScript and CSS never disagree.
 *
 * @param color - The color the text is placed on.
 * @returns The text color, or `null` when `color` cannot be parsed.
 */
export function onColor(color: string): TNullable<string> {
  const rgb = resolveColor(color);

  return rgb && inkOn(rgb);
}

/**
 * @description
 * Whether a `color` value names a palette entry (`blue`, `primary`, `brand`…)
 * rather than a CSS color (`#f0a`, `rgb(…)`, `var(--x)`).
 *
 * @param color - The value to check.
 * @returns True for a palette name, false for a CSS color.
 */
export function isPaletteName(color: string): boolean {
  return /^[a-z][a-z\d-]*$/i.test(color);
}

/**
 * @description
 * Inline style for an arbitrary accent color, or `undefined` when `color` is a
 * palette name (those are applied with a class, see `accentClass`).
 *
 * @param color - A palette name or any CSS color.
 * @returns The custom properties to set, or `undefined` for a palette name.
 */
export function accentStyle(color: TUnsafe<string>): Record<string, string> | undefined {
  if (!color || isPaletteName(color)) {
    return undefined;
  }

  const style: Record<string, string> = { [prop("accent")]: color };
  // Components call this while rendering, so it only reads the formats that need
  // no DOM. The stylesheet derives the text color for the others.
  const rgb = parseStatic(color);

  if (rgb) {
    style[prop("on-accent")] = inkOn(rgb);
  }

  return style;
}

/**
 * @description
 * Same as `accentStyle()`, as a CSS declaration string, for templates that
 * take `style` as text (Svelte, Angular, plain HTML).
 *
 * @param color - A palette name or any CSS color.
 * @returns The declarations, or `undefined` for a palette name.
 */
export function accentCss(color: TUnsafe<string>): string | undefined {
  const style = accentStyle(color);

  if (!style) {
    return undefined;
  }

  return Object.entries(style)
    .map(([property, value]) => `${property}: ${value}`)
    .join("; ");
}
