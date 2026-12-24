import { describe, expect, it, vi } from "vitest";

import { configure, getPrefix, getTheme, getToken, setColor, setTheme, setToken, THEME_EVENT, unsetColor, unsetToken } from "../../src";
import { page, section } from "../page.fixture";



const valueOf = (property: string, element: HTMLElement = page): string => element.style.getPropertyValue(property);

describe("tokens", () => {
  it("sets, reads and removes a token of the page", () => {
    setToken("radius", "8px");
    setToken("key-depth", 5);
    expect(valueOf("--eo-radius")).toBe("8px");
    expect(valueOf("--eo-key-depth")).toBe("5");
    expect(getToken("radius")).toBe("8px");

    unsetToken("radius");
    expect(valueOf("--eo-radius")).toBe("");
    expect(getToken("radius")).toBe("");
    expect(valueOf("--eo-key-depth")).toBe("5");
  });

  it("does the same for one element", () => {
    const element = section();

    setToken("radius", "8px", element);
    expect(valueOf("--eo-radius", element)).toBe("8px");
    expect(getToken("radius", element)).toBe("8px");
    expect(valueOf("--eo-radius")).toBe("");

    unsetToken("radius", element);
    expect(valueOf("--eo-radius", element)).toBe("");
  });

  it("reads a value without the spaces around it", () => {
    vi.spyOn(globalThis, "getComputedStyle").mockReturnValue({ getPropertyValue: () => " 8px " } as unknown as CSSStyleDeclaration);
    expect(getToken("radius")).toBe("8px");
  });

  it("reads nothing where styles are not computed", () => {
    vi.stubGlobal("getComputedStyle", undefined);
    expect(getToken("radius")).toBe("");
  });
});

describe("palette colors", () => {
  it("sets a color with the ink on it, and restores both", () => {
    setColor("blue", "#2563eb");
    expect(valueOf("--eo-color-blue")).toBe("#2563eb");
    expect(valueOf("--eo-on-blue")).toMatch(/^oklch\(0\.98 /);

    unsetColor("blue");
    expect(valueOf("--eo-color-blue")).toBe("");
    expect(valueOf("--eo-on-blue")).toBe("");
  });

  it("drops the ink of the color before when it cannot read the new one", () => {
    setColor("blue", "#2563eb");
    setColor("blue", "var(--brand)");
    expect(valueOf("--eo-color-blue")).toBe("var(--brand)");
    expect(valueOf("--eo-on-blue")).toBe("");
  });

  it("does the same for one element", () => {
    const element = section();

    setColor("blue", "#fff", element);
    expect(valueOf("--eo-color-blue", element)).toBe("#fff");
    expect(valueOf("--eo-on-blue", element)).toMatch(/^oklch\(0\.14 /);
    expect(valueOf("--eo-color-blue")).toBe("");

    unsetColor("blue", element);
    expect(valueOf("--eo-color-blue", element)).toBe("");
    expect(valueOf("--eo-on-blue", element)).toBe("");
  });
});

describe("configure", () => {
  it("sets colors, tokens and spacing as custom properties", () => {
    configure({ colors: { blue: "#2563eb" }, tokens: { "radius": "8px", "key-depth": 5 }, spacing: { 3: "2rem" } });

    expect(valueOf("--eo-color-blue")).toBe("#2563eb");
    expect(valueOf("--eo-on-blue")).toMatch(/^oklch\(0\.98 /);
    expect(valueOf("--eo-radius")).toBe("8px");
    expect(valueOf("--eo-key-depth")).toBe("5");
    expect(valueOf("--eo-space-3")).toBe("2rem");
  });

  it("restores exactly what it changed", () => {
    page.style.setProperty("--eo-radius", "1px");
    page.style.setProperty("--eo-space-3", "3px");
    page.style.setProperty("--untouched", "yes");
    setTheme("light");

    const restore = configure({ theme: "dark", colors: { red: "#f00" }, tokens: { radius: "9px" }, spacing: { 3: "2rem", 4: "4rem" } });

    expect(getTheme()).toBe("dark");
    restore();

    expect(valueOf("--eo-radius")).toBe("1px");
    expect(valueOf("--eo-space-3")).toBe("3px");
    expect(valueOf("--eo-space-4")).toBe("");
    expect(valueOf("--eo-color-red")).toBe("");
    expect(valueOf("--eo-on-red")).toBe("");
    expect(valueOf("--untouched")).toBe("yes");
    expect(getTheme()).toBe("light");
  });

  it("goes back to the first value of a token it sets twice", () => {
    page.style.setProperty("--eo-color-red", "#a00");

    const restore = configure({ colors: { red: "#f00" }, tokens: { "color-red": "#b00" } });

    expect(valueOf("--eo-color-red")).toBe("#b00");
    restore();
    expect(valueOf("--eo-color-red")).toBe("#a00");
  });

  it("goes back to no theme at all", () => {
    const restore = configure({ theme: "dark" });

    expect(getTheme()).toBe("dark");
    restore();
    expect(page.hasAttribute("data-eo-theme")).toBe(false);
  });

  it("leaves the theme alone unless it is given one", () => {
    const heard = vi.fn();

    setTheme("dark");
    page.addEventListener(THEME_EVENT, heard);

    const restore = configure({ tokens: { radius: "8px" } });

    setTheme("light");
    heard.mockClear();
    restore();
    page.removeEventListener(THEME_EVENT, heard);

    expect(getTheme()).toBe("light");
    expect(heard).not.toHaveBeenCalled();
  });

  it("can scope changes to a subtree", () => {
    const element = section();
    const restore = configure({ target: element, theme: "dark", tokens: { radius: "0" }, colors: { red: "#f00" }, spacing: { 3: "0" } });

    expect(element.getAttribute("data-eo-theme")).toBe("dark");
    expect(valueOf("--eo-radius", element)).toBe("0");
    expect(valueOf("--eo-color-red", element)).toBe("#f00");
    expect(valueOf("--eo-space-3", element)).toBe("0");
    expect(page.getAttribute("style")).toBeNull();
    expect(getTheme()).toBeNull();

    restore();
    expect(element.style).toHaveLength(0);
    expect(element.hasAttribute("data-eo-theme")).toBe(false);
  });

  it("uses the prefix it is given from then on", () => {
    configure({ prefix: "ui", tokens: { radius: "8px" } });
    expect(getPrefix()).toBe("ui");
    expect(valueOf("--ui-radius")).toBe("8px");

    configure({ tokens: { radius: "4px" } });
    expect(getPrefix()).toBe("ui");
    expect(valueOf("--ui-radius")).toBe("4px");
  });
});

describe("on a server", () => {
  it("does nothing, quietly", () => {
    vi.stubGlobal("document", undefined);

    const restore = configure({ theme: "dark", colors: { blue: "#2563eb" }, tokens: { radius: "8px" } });

    restore();
    setToken("radius", "8px");
    unsetToken("radius");
    setColor("blue", "#2563eb");
    unsetColor("blue");
    expect(getToken("radius")).toBe("");
    expect(page.getAttribute("style")).toBeNull();
  });
});
