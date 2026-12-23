import { prop } from './prefix';

/**
 * Lightness (OKLCH, 0–1) below which text on a colour turns light.
 * Must match `$contrast-threshold` in the Sass configuration.
 */
export const CONTRAST_THRESHOLD = 0.58;

const INK_DARK = 0.14;
const INK_LIGHT = 0.98;

export type Rgb = readonly [red: number, green: number, blue: number];

const HEX = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
const RGB_FN = /^rgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)/i;
const SRGB_FN = /^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i;

function channel(value: string): number {
  return value.endsWith('%') ? (parseFloat(value) / 100) * 255 : parseFloat(value);
}

function parseStatic(value: string): Rgb | null {
  const input = value.trim();

  const hex = HEX.exec(input)?.[1];
  if (hex) {
    const full = hex.length <= 4 ? [...hex].map((c) => c + c).join('') : hex;
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as unknown as Rgb;
  }

  const rgb = RGB_FN.exec(input);
  if (rgb) return [channel(rgb[1]!), channel(rgb[2]!), channel(rgb[3]!)];

  const srgb = SRGB_FN.exec(input);
  if (srgb) return [+srgb[1]! * 255, +srgb[2]! * 255, +srgb[3]! * 255];

  return null;
}

/**
 * Parses a CSS colour into sRGB channels (0–255).
 *
 * Hex and `rgb()` are parsed directly. Anything else (named colours, `hsl()`,
 * `oklch()`…) is resolved by the browser when a DOM is available. Returns
 * `null` when the colour cannot be resolved (for example a `var()`).
 */
export function parseColor(value: string): Rgb | null {
  const input = value.trim();
  const direct = parseStatic(input);
  if (direct) return direct;
  // A `var()` only means something in context; resolving it on a probe element
  // would silently yield the inherited colour.
  if (input.includes('var(') || typeof document === 'undefined' || !document.body) return null;

  const probe = document.createElement('span');
  probe.style.color = value;
  if (!probe.style.color) return null;

  probe.style.display = 'none';
  document.body.appendChild(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();

  return parseStatic(resolved);
}

const linear = (value: number): number => {
  const v = value / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

/** Converts sRGB channels (0–255) to OKLCH. Hue is in degrees. */
export function toOklch([red, green, blue]: Rgb): { l: number; c: number; h: number } {
  const r = linear(red);
  const g = linear(green);
  const b = linear(blue);

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const hue = (Math.atan2(bb, a) * 180) / Math.PI;
  return { l: lightness, c: Math.hypot(a, bb), h: hue < 0 ? hue + 360 : hue };
}

/** WCAG relative luminance of sRGB channels (0–255). */
export function luminance([red, green, blue]: Rgb): number {
  return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
}

/** WCAG contrast ratio between two colours. `null` if either cannot be parsed. */
export function contrast(a: string, b: string): number | null {
  const first = parseColor(a);
  const second = parseColor(b);
  if (!first || !second) return null;

  const [hi, lo] = [luminance(first), luminance(second)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const round = (value: number, digits = 4): number => Number(value.toFixed(digits));

/**
 * The text colour to place on `color`: a deep, slightly tinted ink on light
 * colours and an almost-white one on dark colours. Same formula as the
 * stylesheet, so JavaScript and CSS never disagree.
 *
 * Returns `null` when the colour cannot be parsed.
 */
export function onColor(color: string): string | null {
  const rgb = parseColor(color);
  if (!rgb) return null;

  const { l, c, h } = toOklch(rgb);
  const dark = l < CONTRAST_THRESHOLD;
  return `oklch(${dark ? INK_LIGHT : INK_DARK} ${round(c * (dark ? 0.1 : 0.4))} ${round(h, 2)})`;
}

/**
 * Inline style for an arbitrary accent colour, or `undefined` when `color` is a
 * palette name (those are applied with a class — see `accentClass`).
 */
export function accentStyle(color: string | null | undefined): Record<string, string> | undefined {
  if (!color || isPaletteName(color)) return undefined;

  const style: Record<string, string> = { [prop('accent')]: color };
  const ink = onColor(color);
  if (ink) style[prop('on-accent')] = ink;
  return style;
}

/**
 * Same as `accentStyle()`, as a CSS declaration string — for templates that
 * take `style` as text (Svelte, Angular, plain HTML).
 */
export function accentCss(color: string | null | undefined): string | undefined {
  const style = accentStyle(color);
  if (!style) return undefined;

  return Object.entries(style)
    .map(([property, value]) => `${property}: ${value}`)
    .join('; ');
}

/**
 * Whether a `color` value names a palette entry (`blue`, `primary`, `brand`…)
 * rather than a CSS colour (`#f0a`, `rgb(…)`, `var(--x)`).
 */
export function isPaletteName(color: string): boolean {
  return /^[a-z][a-z\d-]*$/i.test(color);
}
