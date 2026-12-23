import { describe, expect, it, vi } from "vitest";

import { autoInit, getTheme, rangePercent } from "../../src";



describe("autoInit", () => {
  it("initializes tabs and ranges found in the page", () => {
    document.body.innerHTML = `
      <div data-eo-tabs><div role="tablist"><button role="tab">A</button></div><div role="tabpanel">a</div></div>
      <input type="range" class="eo-range" min="0" max="200" value="50" />`;
    autoInit();

    const range = document.querySelector<HTMLInputElement>(".eo-range")!;

    expect(document.querySelector("[role=\"tab\"]")!.getAttribute("aria-selected")).toBe("true");
    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("25%");

    range.value = "150";
    range.dispatchEvent(new Event("input", { bubbles: true }));
    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("75%");
    expect(rangePercent(range)).toBe(75);
  });

  it("opens and closes dialogs from data attributes", () => {
    document.body.innerHTML = `
      <button data-eo-open="d">Open</button>
      <dialog id="d"><button data-eo-close="saved">Close</button></dialog>`;
    const dialog = document.querySelector("dialog")!;


    autoInit();

    const listen = vi.spyOn(dialog, "addEventListener");

    document.querySelector<HTMLElement>("[data-eo-open]")!.click();
    expect(dialog.open).toBe(true);
    expect(listen).not.toHaveBeenCalled();

    document.querySelector<HTMLElement>("[data-eo-close]")!.click();
    expect(dialog.open).toBe(false);
    expect(dialog.returnValue).toBe("saved");
  });

  it("ignores clicks on a loading button", () => {
    document.body.innerHTML = "<form><button class=\"eo-btn\" aria-busy=\"true\"><b>Save</b></button></form>";
    autoInit();

    const button = document.querySelector("button")!;
    const onClick = vi.fn();
    const onSubmit = vi.fn((event: Event) => event.preventDefault());

    button.addEventListener("click", onClick);
    document.querySelector("form")!.addEventListener("submit", onSubmit);

    document.querySelector("b")!.click();
    expect(onClick).not.toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();

    button.removeAttribute("aria-busy");
    button.click();
    expect(onClick).toHaveBeenCalledOnce();
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("toggles the theme from a data attribute", () => {
    document.body.innerHTML = "<button data-eo-theme-toggle>Theme</button>";
    autoInit();
    document.querySelector("button")!.click();
    expect(getTheme()).toBe("dark");
  });
});
