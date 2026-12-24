import { describe, expect, it, vi } from "vitest";

import { dialog, isBackdropClick, syncDialog } from "../../src";



const root = document.documentElement;
const view = document.defaultView!;

function create(): HTMLDialogElement {
  document.body.innerHTML = "<dialog></dialog>";

  return document.querySelector("dialog")!;
}


describe("isBackdropClick", () => {
  const clicked = (element: HTMLDialogElement, target: Element, init: MouseEventInit): boolean | undefined => {
    let result: boolean | undefined;

    element.addEventListener("click", event => void (result = isBackdropClick(element, event)));
    target.dispatchEvent(new MouseEvent("click", { bubbles: true, ...init }));

    return result;
  };

  // The box goes from 100 to 200, from left to right and from top to bottom.
  it.each([
    [99, 150, true],
    [100, 150, false],
    [150, 150, false],
    [200, 150, false],
    [201, 150, true],
    [150, 99, true],
    [150, 100, false],
    [150, 200, false],
    [150, 201, true],
  ])("at %i, %i is %s", (clientX, clientY, expected) => {
    const element = create();

    vi.spyOn(element, "getBoundingClientRect").mockReturnValue({ left: 100, right: 200, top: 100, bottom: 200 } as DOMRect);
    expect(clicked(element, element, { clientX, clientY })).toBe(expected);
  });

  it("is false for anything in the dialog, wherever that is", () => {
    const element = create();

    element.innerHTML = "<p></p>";
    expect(clicked(element, element.querySelector("p")!, { clientX: 999 })).toBe(false);
  });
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

  it("leaves a dialog alone that already is in that state", () => {
    const element = create();
    const show = vi.spyOn(element, "showModal");
    const close = vi.spyOn(element, "close");

    syncDialog(element, false);
    expect(show).not.toHaveBeenCalled();
    expect(close).not.toHaveBeenCalled();

    syncDialog(element, true);
    syncDialog(element, true);
    expect(show).toHaveBeenCalledOnce();
    expect(close).not.toHaveBeenCalled();
  });

  it("hands the width of the scrollbar to the stylesheet", () => {
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth - 15);
    syncDialog(create(), true);
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe("15px");
  });

  it("does not take a page wider than the window for a scrollbar", () => {
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth - 240);
    const media = vi.spyOn(view, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);

    syncDialog(create(), true);
    expect(media).toHaveBeenCalledExactlyOnceWith(`(max-width: ${window.innerWidth - 1}px)`);
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe("0px");
  });

  it("measures without media queries too", () => {
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth - 15);
    vi.stubGlobal("matchMedia", undefined);
    syncDialog(create(), true);
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe("15px");
  });

  it.each([
    ["stable", "0px"],
    ["stable both-edges", "0px"],
    ["auto", "15px"],
    // Older browsers do not know the property.
    [undefined, "15px"],
  ])("knows a gutter for the scrollbar when it is %s", (scrollbarGutter, expected) => {
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth - 15);
    vi.spyOn(view, "getComputedStyle").mockReturnValue({ overflowY: "visible", scrollbarGutter } as CSSStyleDeclaration);
    syncDialog(create(), true);
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe(expected);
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

  it("keeps room for the scrollbar of the page next to one of the body", () => {
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth - 15);
    const element = create();

    root.style.overflowY = "auto";
    document.body.style.overflowY = "scroll";
    syncDialog(element, true);
    document.body.removeAttribute("style");
    expect(root.style.getPropertyValue("--eo-scrollbar")).toBe("15px");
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

  it("measures again next to a dialog that leaves the page its scrollbar", () => {
    const first = create();
    const second = document.createElement("dialog");
    const width = vi.spyOn(root, "clientWidth", "get").mockReturnValue(window.innerWidth);

    document.body.append(second);
    first.setAttribute("open", "");
    width.mockReturnValue(window.innerWidth - 15);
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
  const clickBackdrop = (element: Element): boolean => element.dispatchEvent(new MouseEvent("click", { clientX: 1 }));

  it("closes on a click on the backdrop when asked to, until it is destroyed", () => {
    const element = create();
    const controller = dialog(element, { dismissOnBackdrop: true });

    controller.open();
    element.click();
    expect(element.open).toBe(true);
    clickBackdrop(element);
    expect(element.open).toBe(false);

    controller.open();
    controller.destroy();
    clickBackdrop(element);
    expect(element.open).toBe(true);
  });

  it("stays open on a click on the backdrop otherwise", () => {
    const element = create();
    const controller = dialog(element);

    controller.open();
    clickBackdrop(element);
    expect(element.open).toBe(true);
    // Nobody has to listen for it to close.
    controller.close();
    expect(element.open).toBe(false);
  });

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
