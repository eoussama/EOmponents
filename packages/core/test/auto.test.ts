import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";



const autoInit = vi.fn();
const load = (): Promise<unknown> => import("../src/auto");
const ready = (): boolean => document.dispatchEvent(new Event("DOMContentLoaded"));

beforeEach(() => {
  vi.resetModules();
  vi.doMock("../src/behaviors", () => ({ autoInit }));
});

afterEach(() => {
  vi.doUnmock("../src/behaviors");
  autoInit.mockReset();
});

describe("auto", () => {
  it("initializes a page that is already there", async () => {
    await load();
    expect(autoInit).toHaveBeenCalledExactlyOnceWith();

    ready();
    expect(autoInit).toHaveBeenCalledOnce();
  });

  it("waits for a page that is still loading, once", async () => {
    vi.spyOn(document, "readyState", "get").mockReturnValue("loading");
    await load();
    expect(autoInit).not.toHaveBeenCalled();

    ready();
    ready();
    expect(autoInit).toHaveBeenCalledExactlyOnceWith();
  });

  it("does nothing on a server", async () => {
    vi.stubGlobal("document", undefined);
    await load();
    expect(autoInit).not.toHaveBeenCalled();
  });

  it("initializes the page from a script tag too, next to the whole API", async () => {
    vi.doUnmock("../src/behaviors");



    document.body.innerHTML = "<input type=\"range\" class=\"eo-range\" value=\"25\" />";

    const script = await import("../src/global");

    expect(document.querySelector("input")!.style.getPropertyValue("--eo-range-fill")).toBe("25%");
    expect(Object.keys(script).sort()).toEqual(Object.keys(await import("../src/index")).sort());
  });
});
