import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getTheme, onThemeChange, rememberTheme, resolveTheme, setTheme, toggleTheme } from "../../src";



describe("theme", () => {
  it("sets, resolves and toggles", () => {
    expect(getTheme()).toBeNull();
    expect(resolveTheme()).toBe("light");

    setTheme("dark");
    expect(document.documentElement.getAttribute("data-eo-theme")).toBe("dark");
    expect(toggleTheme()).toBe("light");
    expect(toggleTheme()).toBe("dark");

    setTheme(null);
    expect(document.documentElement.hasAttribute("data-eo-theme")).toBe(false);
  });

  it("resolves auto from the operating system", () => {
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("dark"), addEventListener() {}, removeEventListener() {} }));
    setTheme("auto");
    expect(resolveTheme()).toBe("dark");
    vi.unstubAllGlobals();
  });

  it("holds transitions back only while it switches", () => {
    const read = vi.spyOn(globalThis, "getComputedStyle").mockImplementation((element) => {
      expect(element.getAttribute("data-eo-theme")).toBe("dark");
      expect(element.hasAttribute("data-eo-switching")).toBe(true);

      return { color: "" } as CSSStyleDeclaration;
    });

    setTheme("dark");
    expect(read).toHaveBeenCalledOnce();
    expect(document.documentElement.hasAttribute("data-eo-switching")).toBe(false);

    // Nothing to hold back when the theme stays the same.
    setTheme("dark");
    expect(read).toHaveBeenCalledOnce();
    read.mockRestore();
  });

  it("notifies listeners, including on direct attribute changes", async () => {
    const seen: string[] = [];
    const stop = onThemeChange(({ resolved }) => seen.push(resolved));

    setTheme("dark");
    await Promise.resolve();
    document.documentElement.setAttribute("data-eo-theme", "light");
    await Promise.resolve();
    stop();
    setTheme("dark");
    await Promise.resolve();

    expect(seen).toEqual(["dark", "light"]);
  });
});

describe("rememberTheme", () => {
  const settle = (): Promise<void> => Promise.resolve();

  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("restores the saved theme and saves later changes", async () => {
    localStorage.setItem("eo-theme", "dark");

    const stop = rememberTheme();

    expect(getTheme()).toBe("dark");

    setTheme("light");
    await settle();
    expect(localStorage.getItem("eo-theme")).toBe("light");

    setTheme(null);
    await settle();
    expect(localStorage.getItem("eo-theme")).toBeNull();

    stop();
    setTheme("dark");
    await settle();
    expect(localStorage.getItem("eo-theme")).toBeNull();
  });

  it("uses the key it is given", async () => {
    const stop = rememberTheme("app-theme");

    setTheme("dark");
    await settle();
    stop();

    expect(localStorage.getItem("app-theme")).toBe("dark");
    expect(localStorage.getItem("eo-theme")).toBeNull();
  });

  it("keeps working when storage is blocked", async () => {
    const denied = (): never => {
      throw new DOMException("denied", "SecurityError");
    };

    vi.spyOn(Storage.prototype, "getItem").mockImplementation(denied);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(denied);

    const stop = rememberTheme();

    setTheme("dark");
    await settle();
    stop();

    expect(getTheme()).toBe("dark");
  });
});
