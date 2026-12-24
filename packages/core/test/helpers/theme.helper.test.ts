import type { IThemeChangeDetail } from "../../src";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getTheme, onThemeChange, rememberTheme, resolveTheme, setTheme, THEME_EVENT, toggleTheme } from "../../src";
import { page, record, section, settle } from "../page.fixture";



/**
 * @description
 * An operating system with a color scheme that can be switched.
 *
 * @param dark - Whether it starts out dark.
 * @returns A function that switches it.
 */
function stubSystem(dark: boolean): (dark: boolean) => void {
  const media = Object.assign(new EventTarget(), { matches: dark });

  vi.stubGlobal("matchMedia", (query: string) => query === "(prefers-color-scheme: dark)" ? media : null);

  return (next) => {
    media.matches = next;
    media.dispatchEvent(new Event("change"));
  };
}

describe("theme", () => {
  it("sets, resolves and toggles", () => {
    expect(getTheme()).toBeNull();
    expect(resolveTheme()).toBe("light");

    setTheme("dark");
    expect(page.getAttribute("data-eo-theme")).toBe("dark");
    expect(resolveTheme()).toBe("dark");
    expect(toggleTheme()).toBe("light");
    expect(getTheme()).toBe("light");
    expect(toggleTheme()).toBe("dark");
    expect(getTheme()).toBe("dark");

    setTheme("sepia");
    expect(resolveTheme()).toBe("sepia");

    setTheme(null);
    expect(page.hasAttribute("data-eo-theme")).toBe(false);
  });

  it("does the same for one element", () => {
    const element = section();

    setTheme("dark", element);
    expect(getTheme(element)).toBe("dark");
    expect(resolveTheme(element)).toBe("dark");
    expect(toggleTheme(element)).toBe("light");
    expect(element.getAttribute("data-eo-theme")).toBe("light");
    expect(getTheme()).toBeNull();
  });

  it("resolves auto from the operating system", () => {
    const switchTo = stubSystem(true);

    setTheme("auto");
    expect(resolveTheme()).toBe("dark");

    switchTo(false);
    expect(resolveTheme()).toBe("light");

    vi.stubGlobal("matchMedia", undefined);
    expect(resolveTheme()).toBe("light");
  });

  it("asks the stylesheet when there is no theme", () => {
    const element = section();

    page.style.colorScheme = "dark";
    expect(resolveTheme()).toBe("dark");
    // The theme around an element is the one it is painted with.
    expect(resolveTheme(element)).toBe("dark");
    expect(toggleTheme()).toBe("light");
    page.style.colorScheme = "light";
    expect(resolveTheme(element)).toBe("light");

    setTheme(null);
    vi.stubGlobal("getComputedStyle", undefined);
    expect(resolveTheme()).toBe("light");
  });

  it("holds transitions back only while it switches", () => {
    const read = vi.spyOn(globalThis, "getComputedStyle").mockImplementation((element) => {
      expect(element.getAttribute("data-eo-theme")).toBe("dark");
      expect(element.getAttribute("data-eo-switching")).toBe("");

      return { color: "" } as CSSStyleDeclaration;
    });

    setTheme("dark");
    expect(read).toHaveBeenCalledOnce();
    expect(page.hasAttribute("data-eo-switching")).toBe(false);

    // Nothing to hold back when the theme stays the same.
    setTheme("dark");
    expect(read).toHaveBeenCalledOnce();
  });

  it("switches where styles are not computed", () => {
    vi.stubGlobal("getComputedStyle", undefined);
    setTheme("dark");
    expect(getTheme()).toBe("dark");
  });

  it("announces the theme from the element it is set on", () => {
    const heard = record<IThemeChangeDetail>("eo:themechange");
    const element = section();

    stubSystem(true);
    setTheme("auto", element);
    setTheme(null);

    expect(THEME_EVENT).toBe("eo:themechange");
    expect(heard).toEqual([
      [element, { theme: "auto", resolved: "dark" }],
      [page, { theme: null, resolved: "light" }],
    ]);
  });
});

describe("onThemeChange", () => {
  it("notifies listeners, including on direct attribute changes", async () => {
    const seen: IThemeChangeDetail[] = [];
    const stop = onThemeChange(detail => seen.push(detail));

    setTheme("dark");
    await settle();
    page.setAttribute("data-eo-theme", "light");
    await settle();
    stop();
    setTheme("dark");
    await settle();

    expect(seen).toEqual([{ theme: "dark", resolved: "dark" }, { theme: "light", resolved: "light" }]);
  });

  it("stays quiet when nothing changes", async () => {
    const listener = vi.fn();
    const stop = onThemeChange(listener);

    // The same theme again, and an attribute that is none of its business.
    page.setAttribute("data-eo-theme", "light");
    await settle();
    listener.mockClear();
    page.setAttribute("data-eo-theme", "light");
    page.setAttribute("title", "Hi");
    await settle();
    stop();

    expect(listener).not.toHaveBeenCalled();
  });

  it("watches the element it is given", async () => {
    const element = section();
    const listener = vi.fn();
    const stop = onThemeChange(listener, element);

    setTheme("dark");
    await settle();
    expect(listener).not.toHaveBeenCalled();
    setTheme("dark", element);
    await settle();
    expect(listener).toHaveBeenCalledExactlyOnceWith({ theme: "dark", resolved: "dark" });
    stop();
  });

  it("follows the theme around an element that has none", async () => {
    const parent = section();
    const element = parent.appendChild(document.createElement("div"));
    const seen: IThemeChangeDetail[] = [];
    const stop = onThemeChange(detail => seen.push(detail), element);

    // What the stylesheet does.
    parent.style.colorScheme = "dark";
    setTheme("dark", parent);
    await settle();
    page.style.colorScheme = "light";
    parent.style.colorScheme = "";
    setTheme("light");
    await settle();
    // Its own theme wins.
    setTheme("dark", element);
    await settle();
    setTheme("dark");
    await settle();
    stop();

    expect(seen).toEqual([
      { theme: null, resolved: "dark" },
      { theme: null, resolved: "light" },
      { theme: "dark", resolved: "dark" },
    ]);
  });

  it("follows an element that is not on the page yet, wherever it goes", async () => {
    const element = document.createElement("div");
    const seen: IThemeChangeDetail[] = [];
    const stop = onThemeChange(detail => seen.push(detail), element);

    setTheme("dark", element);
    await settle();
    setTheme(null, element);
    await settle();
    section().append(element);
    page.style.colorScheme = "dark";
    setTheme("dark");
    await settle();
    stop();

    expect(seen).toEqual([
      { theme: "dark", resolved: "dark" },
      { theme: null, resolved: "light" },
      { theme: null, resolved: "dark" },
    ]);
  });

  it("follows the operating system while the theme is auto", async () => {
    const switchTo = stubSystem(false);
    const seen: IThemeChangeDetail[] = [];
    const stop = onThemeChange(detail => seen.push(detail));

    // Painted the same, but no longer fixed.
    setTheme("light");
    await settle();
    setTheme("auto");
    await settle();
    switchTo(true);
    stop();
    switchTo(false);

    expect(seen).toEqual([
      { theme: "light", resolved: "light" },
      { theme: "auto", resolved: "light" },
      { theme: "auto", resolved: "dark" },
    ]);
  });

  it.each([
    ["no media queries", undefined],
    ["media queries that cannot be watched", () => ({ matches: false })],
  ])("still notices the attribute with %s", async (_, matchMedia) => {
    const listener = vi.fn();

    vi.stubGlobal("matchMedia", matchMedia);

    const stop = onThemeChange(listener);

    setTheme("dark");
    await settle();
    stop();
    expect(listener).toHaveBeenCalledOnce();
  });

  it("still follows the operating system without mutation observers", () => {
    const switchTo = stubSystem(false);
    const listener = vi.fn();

    vi.stubGlobal("MutationObserver", undefined);
    setTheme("auto");

    const stop = onThemeChange(listener);

    switchTo(true);
    stop();
    expect(listener).toHaveBeenCalledExactlyOnceWith({ theme: "auto", resolved: "dark" });
  });
});

describe("rememberTheme", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("restores the saved theme and saves later changes", async () => {
    localStorage.setItem("eo-theme", "dark");

    const stop = rememberTheme();

    expect(getTheme()).toBe("dark");

    setTheme("light");
    await settle();
    expect(localStorage.getItem("eo-theme")).toBe("light");

    // Back to the one that was restored.
    setTheme("dark");
    await settle();
    expect(localStorage.getItem("eo-theme")).toBe("dark");

    setTheme(null);
    await settle();
    expect(localStorage.getItem("eo-theme")).toBeNull();

    stop();
    setTheme("dark");
    await settle();
    expect(localStorage.getItem("eo-theme")).toBeNull();
  });

  it("sets no theme when none was saved", () => {
    rememberTheme()();
    expect(page.hasAttribute("data-eo-theme")).toBe(false);
  });

  it("uses the key and the element it is given", async () => {
    localStorage.setItem("app-theme", "light");

    const element = section();
    const stop = rememberTheme("app-theme", element);

    expect(getTheme(element)).toBe("light");
    expect(getTheme()).toBeNull();

    setTheme("dark", element);
    await settle();
    stop();

    expect(localStorage.getItem("app-theme")).toBe("dark");
    expect(localStorage.getItem("eo-theme")).toBeNull();
  });

  it("leaves what is saved alone when the theme around the element changes", async () => {
    const stop = rememberTheme("app-theme", section());

    // By another tab of the browser.
    localStorage.setItem("app-theme", "dark");
    page.style.colorScheme = "dark";
    setTheme("dark");
    await settle();
    stop();

    expect(localStorage.getItem("app-theme")).toBe("dark");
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

describe("on a server", () => {
  it("has no theme, and nothing to watch or to remember", () => {
    const read = vi.spyOn(Storage.prototype, "getItem");

    vi.stubGlobal("document", undefined);

    expect(getTheme()).toBeNull();
    expect(resolveTheme()).toBe("light");
    expect(toggleTheme()).toBe("dark");
    onThemeChange(() => {})();
    rememberTheme()();
    // Node.js warns about a storage without a file.
    expect(read).not.toHaveBeenCalled();
    setTheme("dark");
    expect(page.hasAttribute("data-eo-theme")).toBe(false);
  });
});
