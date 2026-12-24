// @vitest-environment node
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as sass from "sass";
import * as sassLegacy from "sass-1";
import { describe, expect, it } from "vitest";
import { contrast } from "../src/helpers";

const scss = join(dirname(fileURLToPath(import.meta.url)), "..", "scss");

// Structural, so both Sass 1.x and 2.x satisfy it.
interface ICompiler {
  compileString: (source: string, options: { loadPaths: string[]; style: "expanded" }) => { css: string };
}

function compile(source: string, compiler: ICompiler = sass): string {
  return compiler.compileString(source, { loadPaths: [scss], style: "expanded" }).css;
}

const withConfig = (config: string): string => compile(`@use "index" with (${config});`);
const block = (css: string, selector: string): string => css.slice(css.indexOf(selector)).split("}", 1)[0]!;
const css = compile("@use \"index\";");

describe("default build", () => {
  it("emits every component into cascade layers", () => {
    expect(css).toContain("@layer eo.tokens, eo.base, eo.layout, eo.components, eo.helpers;");
    for (const name of [
      "btn",
      "piano",
      "cig",
      "field",
      "checkbox",
      "radio",
      "switch",
      "range",
      "select",
      "file",
      "alert",
      "card",
      "landleg",
      "dialog",
      "disclosure",
      "tabs",
      "progress",
      "spinner",
      "link",
      "hr",
      "kbd",
      "quote",
      "code",
      "mark",
      "list",
      "table",
      "prose",
      "container",
      "row",
      "col",
      "stack",
      "cluster",
      "sr-only",
    ]) {
      expect(css, name).toMatch(new RegExp(`\\.eo-${name}[\\s,:{>.]`));
    }
  });

  it("exposes tokens as custom properties", () => {
    expect(css).toContain("--eo-color-blue: #428bca;");
    expect(css).toContain("--eo-radius: 3px;");
    expect(css).toContain("--eo-space-3: 1rem;");
    expect(css).toContain("[data-eo-theme=dark]");
    expect(css).toContain("@property --eo-accent");
  });

  it("lets the size of a switch come from its label", () => {
    expect(css).toContain("width: var(--eo-switch-w, 2.4em);");
    expect(css).not.toMatch(/--eo-switch-[wh]:/);
  });

  it("never leaks Sass into the output", () => {
    expect(css).not.toMatch(/\$[a-z-]+|#\{|@include|@use|eo\.[a-z-]+\(/);
    expect(css).not.toContain("null");
  });

  it("gives every palette color a text color passing WCAG AA", () => {
    const colors = [...css.matchAll(/--eo-color-([\w-]+): (#[\da-f]{6});/g)];

    expect(colors.length).toBe(12);

    for (const [, name, value] of colors) {
      const ink = new RegExp(`--eo-on-${name}: (rgb\\([^)]+\\));`).exec(css)?.[1];

      expect(ink, name).toBeTruthy();
      expect(contrast(value!, ink!), `${name}: ${ink} on ${value}`).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe("themes", () => {
  it.each(["light", "dark"])("keeps the text and focus colors of %s readable on every surface", (theme) => {
    const tokens = block(css, `[data-eo-theme=${theme}]`).matchAll(/--eo-([\w-]+): ([^;]+);/g);
    const values: Record<string, string> = Object.fromEntries([...tokens].map(match => match.slice(1)));

    for (const surface of ["surface", "surface-2", "surface-3"]) {
      for (const text of ["text", "text-muted", "link", "link-hover", "link-visited"]) {
        expect(contrast(values[text]!, values[surface]!), `${text} on ${surface}`).toBeGreaterThanOrEqual(4.5);
      }

      expect(contrast(values.focus!, values[surface]!), `focus on ${surface}`).toBeGreaterThanOrEqual(3);
    }
  });

  it("does not draw a radio as chosen while none of its group is", () => {
    expect(css).toContain(".eo-checkbox:indeterminate");
    expect(css).not.toContain(".eo-radio:indeterminate");
  });
});

describe("configuration", () => {
  it("changes the prefix everywhere", () => {
    const css = withConfig("$prefix: \"ui\"");

    expect(css).toContain(".ui-btn");
    expect(css).toContain("--ui-radius");
    expect(css).toContain("[data-ui-theme=dark]");
    expect(css).not.toMatch(/[.\-]eo-/);
  });

  it("can drop cascade layers", () => {
    const css = withConfig("$layer: false");

    expect(css).not.toContain("@layer");
    expect(css).toContain(".eo-btn");
  });

  it("can rename the cascade layer", () => {
    expect(withConfig("$layer: \"vendor\"")).toContain("@layer vendor.components");
  });

  it("merges palette, semantic and token overrides", () => {
    const css = withConfig(
      "$colors: (brand: #6b21a8, brown: null), $semantic: (primary: brand), $tokens: (radius: 8px), $spacing: (7: 6rem)",
    );

    expect(css).toContain("--eo-color-brand: #6b21a8;");
    expect(css).toContain(".eo-brand");
    expect(css).not.toContain("eo-brown");
    expect(css).toContain("--eo-color-primary: var(--eo-color-brand);");
    expect(css).toContain("--eo-radius: 8px;");
    expect(css).toContain(".eo-mt-7");
    expect(css).toContain("--eo-color-blue: #428bca;");
  });

  it("only emits the requested modules", () => {
    const css = withConfig("$include: (root, btn)");

    expect(css).toContain(".eo-btn");
    expect(css).not.toContain(".eo-card");
    expect(css).not.toContain(".eo-mt-1");
  });

  it("takes breakpoints away, and in any unit", () => {
    const css = withConfig("$breakpoints: (sm: null, md: 48em)");

    expect(css).toContain("@media (min-width: 48em)");
    expect(css).not.toContain("(min-width: 480px)");
    expect(compile("@use \"api\" as eo; a { @include eo.down(48em) { color: red; } }")).toContain("@media (width < 48em)");
  });

  it("can exclude modules", () => {
    const css = withConfig("$exclude: (landleg, table)");

    expect(css).not.toContain(".eo-landleg");
    expect(css).not.toContain(".eo-table");
    expect(css).toContain(".eo-btn");
  });

  it("adds custom themes and can default to the system theme", () => {
    const css = withConfig("$theme: \"auto\", $themes: (ocean: (scheme: dark, surface: #02202b, text: #e0fbff))");

    expect(css).toContain("[data-eo-theme=ocean]");
    expect(css).toContain("--eo-surface: #02202b;");
    expect(css).toContain(":root:not([data-eo-theme])");
  });

  it("completes a custom theme from the built-in one with the same scheme", () => {
    const css = withConfig("$theme: \"ocean\", $themes: (ocean: (scheme: dark, surface: #02202b), paper: (surface: #fdf6e3))");

    expect(block(css, "[data-eo-theme=ocean]")).toContain("--eo-border: #364552;");
    expect(block(css, "[data-eo-theme=paper]")).toContain("--eo-border: #d5d9dc;");
    expect(block(css, ":root")).toContain("--eo-surface: #02202b;");
    expect(block(css, ":root")).toContain("--eo-border: #364552;");
  });

  it("rejects invalid configuration with a clear message", () => {
    expect(() => withConfig("$theme: \"neon\"")).toThrow(/\$theme "neon"/);
    expect(() => withConfig("$themes: (dark: null)")).toThrow(/cannot be removed/);
  });
});

describe("sass API", () => {
  it("emits nothing on its own", () => {
    expect(compile("@use \"api\";").trim()).toBe("");
  });

  it("lets you build components with the same vocabulary", () => {
    const css = compile(`
      @use "api" as eo;
      @include eo.component(chip) {
        @include eo.accent;
        padding: eo.space(1) eo.space(2);
        color: eo.token(on-a);
        background: eo.palette(blue);
        border-radius: eo.token(radius-pill);
        @include eo.key(eo.token(a));
        @include eo.up(md) { padding: eo.space(2); }
      }
    `);

    expect(css).toContain("@layer eo.components");
    expect(css).toContain(".eo-chip");
    expect(css).toContain("padding: var(--eo-space-1) var(--eo-space-2);");
    expect(css).toContain("background: var(--eo-color-blue);");
    expect(css).toContain("@media (min-width: 768px)");
  });

  it("reports unknown names", () => {
    expect(() => compile("@use \"api\" as eo; a { color: eo.palette(nope); }")).toThrow(/unknown color "nope"/);
    expect(() => compile("@use \"api\" as eo; a { margin: eo.space(99); }")).toThrow(/unknown spacing step/);
  });

  it("computes build-time contrast colors", () => {
    const css = compile("@use \"api\" as eo; a { color: eo.on-color(#ffffff); b: eo.contrast(#000, #fff); }");

    expect(css).toMatch(/color: rgb\(\d+, \d+, \d+\)/);
    expect(css).toContain("b: 21");
  });
});

describe("compatibility", () => {
  it("compiles identically with Sass 1.x", () => {
    const source = "@use \"index\";";

    expect(compile(source, sassLegacy)).toBe(compile(source));
  });
});
