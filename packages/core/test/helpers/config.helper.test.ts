import { describe, expect, it } from "vitest";

import { configure, getTheme, getToken, setTheme } from "../../src";



describe("configure", () => {
  it("sets colors, tokens and spacing as custom properties", () => {
    configure({ colors: { blue: "#2563eb" }, tokens: { "radius": "8px", "key-depth": 5 }, spacing: { 3: "2rem" } });
    const style = document.documentElement.style;

    expect(style.getPropertyValue("--eo-color-blue")).toBe("#2563eb");
    expect(style.getPropertyValue("--eo-on-blue")).toMatch(/^oklch\(0\.98 /);
    expect(style.getPropertyValue("--eo-radius")).toBe("8px");
    expect(style.getPropertyValue("--eo-key-depth")).toBe("5");
    expect(style.getPropertyValue("--eo-space-3")).toBe("2rem");
    expect(getToken("radius")).toBe("8px");
  });

  it("restores exactly what it changed", () => {
    document.documentElement.style.setProperty("--eo-radius", "1px");
    document.documentElement.style.setProperty("--untouched", "yes");
    setTheme("light");

    const restore = configure({ theme: "dark", colors: { red: "#f00" }, tokens: { radius: "9px" } });

    expect(getTheme()).toBe("dark");
    restore();

    const style = document.documentElement.style;

    expect(style.getPropertyValue("--eo-radius")).toBe("1px");
    expect(style.getPropertyValue("--eo-color-red")).toBe("");
    expect(style.getPropertyValue("--eo-on-red")).toBe("");
    expect(style.getPropertyValue("--untouched")).toBe("yes");
    expect(getTheme()).toBe("light");
  });

  it("can scope changes to a subtree", () => {
    const section = document.body.appendChild(document.createElement("section"));

    configure({ target: section, theme: "dark", tokens: { radius: "0" } });

    expect(section.getAttribute("data-eo-theme")).toBe("dark");
    expect(section.style.getPropertyValue("--eo-radius")).toBe("0");
    expect(document.documentElement.style.getPropertyValue("--eo-radius")).toBe("");
    expect(getTheme()).toBeNull();
  });
});
