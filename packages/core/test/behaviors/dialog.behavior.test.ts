import { afterEach, describe, expect, it, vi } from "vitest";

import { dialog, syncDialog } from "../../src";



const root = document.documentElement;
const view = document.defaultView!;

function create(): HTMLDialogElement {
  document.body.innerHTML = "<dialog></dialog>";

  return document.querySelector("dialog")!;
}

afterEach(() => {
  root.removeAttribute("style");
  vi.restoreAllMocks();
});

describe("syncDialog", () => {
  it("opens and closes, with a return value", () => {
    const element = create();

    syncDialog(element, true);
    expect(element.open).toBe(true);
    syncDialog(element, false, "saved");
    expect(element.open).toBe(false);
    expect(element.returnValue).toBe("saved");
  });

  it("hands the width of the scrollbar to the stylesheet", () => {
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth - 15);
    syncDialog(create(), true);
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe("15px");
  });

  it("does not take a page wider than the window for a scrollbar", () => {
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth - 240);
    vi.spyOn(view, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    syncDialog(create(), true);
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe("0px");
  });

  it("keeps no room on a page with a gutter for the scrollbar", () => {
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth - 15);
    vi.spyOn(view, "getComputedStyle").mockReturnValue({ overflowY: "visible", scrollbarGutter: "stable" } as CSSStyleDeclaration);
    syncDialog(create(), true);
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe("0px");
  });

  it("keeps no room for a scrollbar that moves to the body", () => {
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth - 15);
    const element = create();

    root.style.overflowY = "visible";
    document.body.style.overflowY = "scroll";
    syncDialog(element, true);
    document.body.removeAttribute("style");
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe("0px");
  });

  it("measures the window the dialog is in", () => {
    const { contentDocument: page, contentWindow: frame } = document.body.appendChild(document.createElement("iframe"));
    const element = page!.body.appendChild(page!.createElement("dialog"));

    Object.assign(frame!, { innerWidth: 500 });
    element.showModal = vi.fn();
    vi.spyOn(frame!, "matchMedia").mockReturnValue({ matches: false } as MediaQueryList);
    vi.spyOn(page!.documentElement, "clientWidth", "get").mockReturnValue(485);
    syncDialog(element, true);
    expect(page!.documentElement.style.getPropertyValue("--eo-scrollbar")).toBe("15px");
  });

  it("keeps the last measure while another dialog is open", () => {
    const first = create();
    const second = document.createElement("dialog");
    const width = vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth - 15);

    document.body.append(second);
    syncDialog(first, true);
    // What the stylesheet does while a dialog is open.
    root.style.overflowY = "hidden";
    width.mockReturnValue(window.innerWidth);
    syncDialog(second, true);
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe("15px");
  });

  it("measures again on a page that does not scroll by itself", () => {
    root.style.setProperty("--eo-scrollbar", "15px");
    root.style.overflowY = "hidden";
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth);
    syncDialog(create(), true);
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe("0px");
  });
});

describe("dialog", () => {
  it("reports closing until it is destroyed", () => {
    const onClose = vi.fn();
    const controller = dialog(create(), { onClose });

    controller.open();
    controller.close("done");
    expect(onClose).toHaveBeenCalledExactlyOnceWith("done");

    controller.destroy();
    controller.open();
    controller.close();
    expect(onClose).toHaveBeenCalledOnce();
  });
});
