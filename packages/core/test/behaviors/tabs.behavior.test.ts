import { beforeEach, describe, expect, it, vi } from "vitest";

import { tabs } from "../../src";



describe("tabs", () => {
  let root: HTMLElement;

  const tab = (index: number): HTMLElement => root.querySelectorAll<HTMLElement>("[role=\"tab\"]")[index]!;
  const panel = (index: number): HTMLElement => root.querySelectorAll<HTMLElement>("[role=\"tabpanel\"]")[index]!;
  const press = (index: number, key: string): void => {
    tab(index).dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
  };

  beforeEach(() => {
    document.body.innerHTML = `
      <div class="eo-tabs" data-eo-tabs>
        <div role="tablist">
          <button role="tab">One</button>
          <button role="tab" disabled>Two</button>
          <button role="tab">Three</button>
        </div>
        <div role="tabpanel">1</div>
        <div role="tabpanel">2</div>
        <div role="tabpanel">3</div>
      </div>`;
    root = document.querySelector<HTMLElement>(".eo-tabs")!;
  });

  it("wires ids, ARIA and visibility", () => {
    const controller = tabs(root);

    expect(controller.selected).toBe(0);
    expect(tab(0).getAttribute("aria-selected")).toBe("true");
    expect(tab(0).tabIndex).toBe(0);
    expect(tab(2).tabIndex).toBe(-1);
    expect(tab(0).getAttribute("aria-controls")).toBe(panel(0).id);
    expect(panel(0).getAttribute("aria-labelledby")).toBe(tab(0).id);
    expect(panel(0).hidden).toBe(false);
    expect(panel(2).hidden).toBe(true);
    expect(tabs(root)).toBe(controller);
  });

  it("selects on click and reports the change", () => {
    const onChange = vi.fn();
    const heard = vi.fn();

    root.addEventListener("eo:change", heard);
    tabs(root, { onChange });

    tab(2).click();
    expect(panel(2).hidden).toBe(false);
    expect(panel(0).hidden).toBe(true);
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ index: 2 }));
    expect(heard).toHaveBeenCalledTimes(1);

    tab(2).click();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("moves with the keyboard, skipping disabled tabs and wrapping", () => {
    const controller = tabs(root);

    press(0, "ArrowRight");
    expect(controller.selected).toBe(2);
    expect(document.activeElement).toBe(tab(2));

    press(2, "ArrowRight");
    expect(controller.selected).toBe(0);

    press(0, "ArrowLeft");
    expect(controller.selected).toBe(2);

    press(2, "Home");
    expect(controller.selected).toBe(0);

    press(0, "End");
    expect(controller.selected).toBe(2);
  });

  it("ignores disabled tabs", () => {
    const controller = tabs(root);

    tab(1).click();
    controller.select(1);
    expect(controller.selected).toBe(0);
  });

  it("only moves focus in manual activation", () => {
    const controller = tabs(root, { activation: "manual" });

    press(0, "ArrowRight");
    expect(document.activeElement).toBe(tab(2));
    expect(controller.selected).toBe(0);
  });

  it("honors an initial selection and picks up new tabs on refresh", () => {
    const controller = tabs(root, { selected: 2 });

    expect(controller.selected).toBe(2);

    root.querySelector("[role=\"tablist\"]")!.insertAdjacentHTML("beforeend", "<button role=\"tab\">Four</button>");
    root.insertAdjacentHTML("beforeend", "<div role=\"tabpanel\">4</div>");
    controller.refresh();
    controller.select(3);

    expect(panel(3).hidden).toBe(false);
    expect(tab(3).getAttribute("aria-controls")).toBe(panel(3).id);
  });

  it("notices tabs added later on its own", async () => {
    const controller = tabs(root);

    root.querySelector("[role=\"tablist\"]")!.insertAdjacentHTML("beforeend", "<button role=\"tab\">Four</button>");
    root.insertAdjacentHTML("beforeend", "<div role=\"tabpanel\">4</div>");
    await new Promise(resolve => setTimeout(resolve));

    expect(tab(3).getAttribute("aria-selected")).toBe("false");
    expect(panel(3).hidden).toBe(true);
    controller.select(3);
    expect(panel(3).hidden).toBe(false);
  });

  it("keeps nested tab sets independent", () => {
    panel(0).innerHTML = `
      <div class="eo-tabs" id="inner">
        <div role="tablist"><button role="tab">A</button><button role="tab">B</button></div>
        <div role="tabpanel">a</div><div role="tabpanel">b</div>
      </div>`;
    const outer = tabs(root);
    const inner = tabs(document.getElementById("inner")!);

    inner.select(1);
    expect(outer.selected).toBe(0);
    expect(document.querySelectorAll("#inner [role=\"tabpanel\"]")[0]!.hasAttribute("hidden")).toBe(true);
    expect(panel(0).hidden).toBe(false);
  });

  it("stops reacting once destroyed", () => {
    const controller = tabs(root);

    controller.destroy();
    tab(2).click();
    expect(panel(2).hidden).toBe(true);
  });
});
