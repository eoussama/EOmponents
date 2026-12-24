import type { ITabsChangeDetail, ITabsController } from "../../src";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { autoInit, setPrefix, tabs, TABS_EVENT } from "../../src";
import { record, settle } from "../page.fixture";



let root: HTMLElement;

const all = (role: string): HTMLElement[] => Array.from(root.querySelectorAll<HTMLElement>(`[role="${role}"]`));
const tab = (index: number): HTMLElement => all("tab")[index]!;
const panel = (index: number): HTMLElement => all("tabpanel")[index]!;
const shown = (): number[] => all("tabpanel").flatMap((element, index) => element.hidden ? [] : index);
const stops = (): number[] => all("tab").map(element => element.tabIndex);
const list = (): HTMLElement => root.querySelector<HTMLElement>("[role=\"tablist\"]")!;
const byId = (id: string): HTMLElement => document.getElementById(id)!;
const add = (parent: Element, html: string): void => parent.insertAdjacentHTML("beforeend", html);

/**
 * @description
 * Presses a key on a tab.
 *
 * @param index - The tab.
 * @param key - The key.
 * @returns False when the page was kept from acting on the key itself.
 */
function press(index: number, key: string): boolean {
  return tab(index).dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
}

/**
 * @description
 * Puts a tab set on the page.
 *
 * @param attributes - The attributes of its tabs, a tab for each.
 * @param container - The attributes of the set.
 */
function render(attributes: string[], container = "class=\"eo-tabs\""): void {
  document.body.innerHTML = `
    <div ${container}>
      <div role="tablist">${attributes.map((extra, index) => `<button role="tab" ${extra}>Tab ${index}</button>`).join("")}</div>
      ${attributes.map((_, index) => `<div role="tabpanel">Panel ${index}</div>`).join("")}
    </div>`;
  root = document.body.querySelector("div")!;
}

beforeEach(() => {
  render(["", "disabled", ""]);
});


describe("tabs", () => {
  it("wires ids, ARIA and visibility", () => {
    const controller = tabs(root);

    expect(controller.selected).toBe(0);
    expect(all("tab").map(element => element.getAttribute("aria-selected"))).toEqual(["true", "false", "false"]);
    expect(stops()).toEqual([0, -1, -1]);
    expect(all("tab").map(element => element.getAttribute("aria-controls"))).toEqual(all("tabpanel").map(element => element.id));
    expect(all("tabpanel").map(element => element.getAttribute("aria-labelledby"))).toEqual(all("tab").map(element => element.id));
    expect(all("tabpanel").map(element => element.getAttribute("tabindex"))).toEqual(["0", "0", "0"]);
    expect(shown()).toEqual([0]);
    expect(tabs(root)).toBe(controller);
  });

  it("makes up ids that are not used yet", () => {
    tabs(root);

    const [, first] = /^eo-tabs-(\d+)-tab-0$/.exec(tab(0).id)!;

    expect(tab(2).id).toBe(`eo-tabs-${first}-tab-2`);
    expect(panel(2).id).toBe(`eo-tabs-${first}-panel-2`);

    render([""]);
    tabs(root);
    expect(tab(0).id).toBe(`eo-tabs-${Number(first) + 1}-tab-0`);
  });

  it("starts the ids with the id of the set, and keeps the ones there are", () => {
    render(["id=\"mine\"", ""], "class=\"eo-tabs\" id=\"set\"");
    panel(1).id = "own";
    panel(1).tabIndex = -1;
    tabs(root);

    expect(all("tab").map(element => element.id)).toEqual(["mine", "set-tab-1"]);
    expect(all("tabpanel").map(element => element.id)).toEqual(["set-panel-0", "own"]);
    expect(panel(0).getAttribute("aria-labelledby")).toBe("mine");
    expect(tab(1).getAttribute("aria-controls")).toBe("own");
    expect(panel(1).tabIndex).toBe(-1);
  });

  it("works with a tab that has no panel", () => {
    render(["", ""]);
    panel(1).remove();

    const onChange = vi.fn();
    const controller = tabs(root, { onChange });

    tab(1).click();
    expect(controller.selected).toBe(1);
    expect(tab(1).hasAttribute("aria-controls")).toBe(false);
    expect(shown()).toEqual([]);
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ index: 1, tab: tab(1), panel: null });
  });

  it("has nothing selected without a tab to select", () => {
    render(["disabled", "aria-disabled=\"true\""]);

    const controller = tabs(root);

    expect(controller.selected).toBe(-1);
    expect(shown()).toEqual([]);
    expect(press(1, "ArrowRight")).toBe(true);
    expect(controller.selected).toBe(-1);
  });
});

describe("the tab selected first", () => {
  it("is the one marked in the markup", () => {
    render(["", "", "aria-selected=\"true\"", "aria-selected=\"true\""]);
    expect(tabs(root).selected).toBe(2);
    expect(shown()).toEqual([2]);
  });

  it("is the first one that is not disabled", () => {
    render(["disabled aria-selected=\"true\"", "aria-disabled=\"true\"", "aria-selected=\"false\"", ""]);
    expect(tabs(root).selected).toBe(2);
  });

  it("is the one asked for, without reporting it as a change", () => {
    const onChange = vi.fn();
    const heard = vi.fn();

    root.addEventListener(TABS_EVENT, heard);
    expect(tabs(root, { selected: 2, onChange }).selected).toBe(2);
    expect(shown()).toEqual([2]);
    expect(onChange).not.toHaveBeenCalled();
    expect(heard).not.toHaveBeenCalled();
  });

  it("is not a disabled or a missing one", () => {
    expect(tabs(root, { selected: 1 }).selected).toBe(0);
    render(["", ""]);
    expect(tabs(root, { selected: 9 }).selected).toBe(0);
    render(["", ""]);
    expect(tabs(root).selected).toBe(0);
  });
});

describe("selecting", () => {
  it("happens on click, and is reported once", () => {
    const heard = record<ITabsChangeDetail>("eo:change");
    const onChange = vi.fn();

    tab(2).innerHTML = "<b>Three</b>";
    tabs(root, { onChange });

    tab(2).querySelector("b")!.click();
    expect(shown()).toEqual([2]);
    expect(all("tab").map(element => element.getAttribute("aria-selected"))).toEqual(["false", "false", "true"]);
    expect(stops()).toEqual([-1, -1, 0]);
    tab(2).click();
    panel(2).click();

    const detail = { index: 2, tab: tab(2), panel: panel(2) };

    expect(onChange).toHaveBeenCalledExactlyOnceWith(detail);
    expect(heard).toEqual([[root, detail]]);
  });

  it("works without anyone listening, and can be silent", () => {
    const controller = tabs(root);
    const heard = vi.fn();

    controller.select(2);
    expect(controller.selected).toBe(2);
    root.addEventListener(TABS_EVENT, heard);
    controller.select(0, { silent: true });
    expect(controller.selected).toBe(0);
    expect(heard).not.toHaveBeenCalled();
    controller.select(2);
    expect(heard).toHaveBeenCalledOnce();
  });

  it("leaves the page alone when the tab is selected already", () => {
    const controller = tabs(root);
    const observer = new MutationObserver(() => {});

    observer.observe(root, { attributes: true, subtree: true });
    controller.select(0);
    controller.select();
    expect(observer.takeRecords()).toEqual([]);
    expect(controller.selected).toBe(0);
  });

  it("takes the focus only when asked to", () => {
    const controller = tabs(root);

    controller.select(2);
    expect(document.activeElement).toBe(document.body);
    controller.select(0, { focus: true });
    expect(document.activeElement).toBe(tab(0));
  });

  it("passes over disabled tabs", () => {
    const controller = tabs(root);

    tab(1).click();
    controller.select(1);
    expect(controller.selected).toBe(0);

    tab(2).setAttribute("aria-disabled", "true");
    tab(2).click();
    expect(controller.selected).toBe(0);
    tab(2).setAttribute("aria-disabled", "false");
    tab(2).click();
    expect(controller.selected).toBe(2);
  });
});

describe("the keyboard", () => {
  it.each([
    ["ArrowRight", [2, 0]],
    ["ArrowLeft", [2, 0]],
    ["Home", [0, 0]],
    ["End", [2, 2]],
  ])("goes from tab to tab with %s, skipping disabled ones and wrapping", (key, [fromFirst, fromLast]) => {
    const controller = tabs(root);

    expect(press(0, key)).toBe(false);
    expect(controller.selected).toBe(fromFirst);
    expect(document.activeElement).toBe(tab(fromFirst!));

    controller.select(2);
    expect(press(2, key)).toBe(false);
    expect(controller.selected).toBe(fromLast);
    expect(document.activeElement).toBe(tab(fromLast!));
  });

  it("wraps from one end to the other", () => {
    render(["", "", "", ""]);

    const controller = tabs(root);

    press(0, "ArrowLeft");
    expect(controller.selected).toBe(3);
    press(3, "ArrowRight");
    expect(controller.selected).toBe(0);
    press(0, "End");
    expect(controller.selected).toBe(3);
  });

  it("goes to the closest tab first", () => {
    render(["", "", "", "", ""]);

    const controller = tabs(root, { selected: 2 });

    press(2, "ArrowRight");
    expect(controller.selected).toBe(3);
    press(3, "ArrowLeft");
    press(2, "ArrowLeft");
    expect(controller.selected).toBe(1);
  });

  it("goes on from a disabled tab that has the focus", () => {
    render(["", "aria-disabled=\"true\"", ""]);

    const controller = tabs(root);

    press(1, "ArrowRight");
    expect(controller.selected).toBe(2);
    press(1, "ArrowLeft");
    expect(controller.selected).toBe(0);
  });

  it("reports the change", () => {
    const onChange = vi.fn();

    tabs(root, { onChange });
    press(0, "End");
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ index: 2, tab: tab(2), panel: panel(2) });
  });

  it("leaves every other key to the page", () => {
    const controller = tabs(root);

    for (const key of ["ArrowDown", "ArrowUp", "Enter", " ", "a", ""]) {
      expect(press(0, key), key).toBe(true);
    }

    expect(controller.selected).toBe(0);
    expect(document.activeElement).toBe(document.body);
  });

  it("does not answer to keys pressed in a panel", () => {
    const controller = tabs(root);

    expect(panel(0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }))).toBe(true);
    expect(controller.selected).toBe(0);
  });

  it.each([
    ["the class", () => root.classList.add("eo-tabs--vertical")],
    ["the orientation of the list", () => list().setAttribute("aria-orientation", "vertical")],
  ])("goes up and down in a vertical set, told by %s", (_, turn) => {
    render(["", "", ""]);
    turn();

    const controller = tabs(root);

    press(0, "ArrowDown");
    expect(controller.selected).toBe(1);
    press(1, "ArrowUp");
    expect(controller.selected).toBe(0);
    expect(press(0, "ArrowRight")).toBe(true);
    expect(press(0, "ArrowLeft")).toBe(true);
    expect(controller.selected).toBe(0);
  });

  it("stays horizontal with any other orientation, or no list at all", () => {
    render(["", "", ""]);
    list().setAttribute("aria-orientation", "horizontal");

    const controller = tabs(root);

    press(0, "ArrowRight");
    expect(controller.selected).toBe(1);
    list().removeAttribute("role");
    press(1, "ArrowRight");
    expect(controller.selected).toBe(2);
  });

  it("goes the other way from right to left", () => {
    render(["", "", ""]);
    root.style.direction = "rtl";

    const controller = tabs(root);

    press(0, "ArrowLeft");
    expect(controller.selected).toBe(1);
    press(1, "ArrowRight");
    expect(controller.selected).toBe(0);
  });

  it("only moves the focus in manual activation", () => {
    const controller = tabs(root, { activation: "manual" });

    expect(press(0, "ArrowRight")).toBe(false);
    expect(document.activeElement).toBe(tab(2));
    expect(controller.selected).toBe(0);
    tab(2).click();
    expect(controller.selected).toBe(2);
  });
});

describe("a vertical set", () => {
  const VERTICAL = "eo-tabs--vertical";

  it("tells screen readers when it turns", async () => {
    root.classList.add(VERTICAL);
    tabs(root);
    expect(list().getAttribute("aria-orientation")).toBe("vertical");

    root.classList.remove(VERTICAL);
    await settle();
    expect(list().hasAttribute("aria-orientation")).toBe(false);

    root.classList.add(VERTICAL);
    await settle();
    expect(list().getAttribute("aria-orientation")).toBe("vertical");
  });

  it("leaves the set in a panel as it is", () => {
    root.classList.add(VERTICAL);
    panel(0).innerHTML = "<div class=\"eo-tabs\"><div role=\"tablist\" id=\"inner\"></div></div>";
    tabs(root);
    expect(byId("inner").hasAttribute("aria-orientation")).toBe(false);
  });
});

describe("tabs that come and go", () => {
  const addTab = (): void => {
    add(list(), "<button role=\"tab\">New</button>");
    add(root, "<div role=\"tabpanel\">New</div>");
  };

  it("are noticed", async () => {
    const controller = tabs(root);

    addTab();
    await settle();
    expect(tab(3).getAttribute("aria-selected")).toBe("false");
    expect(tab(3).getAttribute("aria-controls")).toBe(panel(3).id);
    expect(shown()).toEqual([0]);
    controller.select(3);
    expect(shown()).toEqual([3]);
  });

  it("can be selected right away", () => {
    const controller = tabs(root);

    addTab();
    controller.select(3);
    expect(controller.selected).toBe(3);
    expect(shown()).toEqual([3]);
  });

  it("are noticed next to and inside of other changes", async () => {
    const controller = tabs(root);

    panel(0).append("Text");
    list().append("Text", Object.assign(document.createElement("span"), { innerHTML: "<button role=\"tab\">New</button>" }));
    await settle();
    controller.select(3);
    expect(controller.selected).toBe(3);
  });

  it("hand the selection to the first tab when the selected one goes", async () => {
    const controller = tabs(root, { selected: 2 });

    tab(2).remove();
    panel(2).remove();
    await settle();
    expect(controller.selected).toBe(0);
    expect(shown()).toEqual([0]);
  });

  it("leave the selection where it is, by position", () => {
    const controller = tabs(root);

    list().insertAdjacentHTML("afterbegin", "<button role=\"tab\">New</button>");
    root.insertAdjacentHTML("afterbegin", "<div role=\"tabpanel\">New</div>");
    controller.refresh();
    expect(controller.selected).toBe(0);
    expect(tab(0).textContent).toBe("New");
    expect(shown()).toEqual([0]);
  });

  it("do not leave the selection to a disabled tab that takes the place", async () => {
    const controller = tabs(root);

    tab(0).remove();
    panel(0).remove();
    await settle();
    expect(controller.selected).toBe(1);
    expect(shown()).toEqual([1]);
  });

  it.each(["disabled", "aria-disabled"])("keep the selection when they get %s, but not the focus", async (attribute) => {
    const controller = tabs(root);

    tab(0).setAttribute(attribute, "true");
    await settle();
    expect(controller.selected).toBe(0);
    expect(tab(0).getAttribute("aria-selected")).toBe("true");
    expect(shown()).toEqual([0]);
    expect(stops()).toEqual([-1, -1, 0]);

    // The others too, as a form does while it is being sent.
    tab(2).setAttribute(attribute, "true");
    await settle();
    expect(shown()).toEqual([0]);
    expect(stops()).toEqual([-1, -1, -1]);

    tab(0).removeAttribute(attribute);
    await settle();
    expect(controller.selected).toBe(0);
    expect(stops()).toEqual([0, -1, -1]);
  });

  it("stay tied to their panels when an id changes", async () => {
    tabs(root);

    tab(0).id = "tab";
    await settle();
    expect(panel(0).getAttribute("aria-labelledby")).toBe("tab");

    panel(0).id = "panel";
    await settle();
    expect(tab(0).getAttribute("aria-controls")).toBe("panel");
  });

  it("are read once", async () => {
    tabs(root);

    const read = vi.spyOn(root, "querySelectorAll");

    addTab();
    await settle();
    expect(tab(3).id).not.toBe("");
    read.mockClear();
    await settle();
    expect(read).not.toHaveBeenCalled();
  });

  it("keep the selection on a disabled tab that moves", async () => {
    render(["", "", "disabled"]);

    const controller = tabs(root, { selected: 1 });
    const chosen = tab(1);

    chosen.setAttribute("aria-disabled", "true");
    tab(0).remove();
    panel(0).remove();
    await settle();
    expect(tab(controller.selected)).toBe(chosen);
    expect(shown()).toEqual([0]);
  });

  it("can be rendered again by the click that selects one", () => {
    const controller = tabs(root);

    list().addEventListener("click", () => {
      list().innerHTML += "";
    });
    tab(2).click();
    expect(controller.selected).toBe(2);
    expect(tab(2).getAttribute("aria-selected")).toBe("true");
  });

  it("are the only changes looked at", async () => {
    tabs(root);

    const [first] = all("tabpanel");
    const read = vi.spyOn(root, "querySelectorAll");

    add(first!, "<button>More <b>text</b></button>");
    await settle();
    first!.querySelector("button")!.className = "eo-btn";
    first!.querySelector("button")!.disabled = true;
    await settle();
    first!.querySelector("button")!.remove();
    await settle();
    expect(read).not.toHaveBeenCalled();
  });

  it.each([
    ["when told not to watch", () => tabs(root, { observe: false })],
    ["where changes cannot be watched", (): ITabsController => {
      vi.stubGlobal("MutationObserver", undefined);

      return tabs(root);
    }],
  ])("wait for a refresh %s", async (_, create) => {
    const controller = create();

    addTab();
    await settle();
    controller.select(3);
    expect(controller.selected).toBe(0);

    controller.refresh();
    controller.select(3);
    expect(controller.selected).toBe(3);
    controller.destroy();
  });
});

describe("nested tab sets", () => {
  beforeEach(() => {
    render(["id=\"one\"", "id=\"two\""], "class=\"eo-tabs\" id=\"outer\" data-eo-tabs");
    panel(0).innerHTML = `
      <div class="eo-tabs" id="inner" data-eo-tabs>
        <div role="tablist"><button role="tab" id="a">A</button><button role="tab" id="b">B</button></div>
        <div role="tabpanel">a</div><div role="tabpanel">b</div>
      </div>`;
  });

  it.each([
    ["from the outside in", ["outer", "inner"]],
    ["from the inside out", ["inner", "outer"]],
  ])("stay independent, set up %s", (_, order) => {
    const sets = Object.fromEntries(order.map(id => [id, tabs(byId(id))]));

    byId("b").click();
    expect([sets.outer!.selected, sets.inner!.selected]).toEqual([0, 1]);
    // In the order of the page: the outer panel, the two in it, the other outer panel.
    expect(shown()).toEqual([0, 2]);

    byId("two").click();
    expect([sets.outer!.selected, sets.inner!.selected]).toEqual([1, 1]);
    expect(shown()).toEqual([2, 3]);
    expect(byId("a").id).toBe("a");
    expect(byId("two").getAttribute("aria-controls")).toBe("outer-panel-1");
  });

  it("each answer to their own keys", () => {
    const outer = tabs(root);
    const inner = tabs(byId("inner"));

    byId("a").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect([outer.selected, inner.selected]).toEqual([0, 1]);
  });

  it("stay independent without the class too, once set up", () => {
    byId("inner").removeAttribute("class");
    root.removeAttribute("class");

    const inner = tabs(byId("inner"));
    const outer = tabs(root);

    byId("two").click();
    expect([outer.selected, inner.selected]).toEqual([1, 0]);
    expect(shown()).toEqual([1, 3]);
  });

  it("stay independent when the page sets them up", () => {
    autoInit();
    byId("two").click();
    expect(shown()).toEqual([1, 3]);
  });

  it("stay independent whatever they are marked with, and before they are set up", () => {
    root.innerHTML = `<div class="eo-tabs">${root.innerHTML}</div>`;
    root.removeAttribute("class");
    byId("inner").removeAttribute("data-eo-tabs");

    const controller = tabs(root);

    byId("two").click();
    expect(controller.selected).toBe(1);
    expect(byId("a").hasAttribute("aria-selected")).toBe(false);
    expect(shown()).toEqual([1, 2, 3]);
  });

  it.each(["data-eo-tabs", "data-eo-tabs-root"])("stay independent next to the list too, known by %s", (mark) => {
    byId("inner").removeAttribute("data-eo-tabs");
    byId("inner").setAttribute(mark, "");
    root.prepend(byId("inner"));

    const controller = tabs(root);

    expect(byId("one").getAttribute("aria-selected")).toBe("true");
    expect(byId("a").hasAttribute("aria-selected")).toBe(false);
    byId("two").click();
    expect(controller.selected).toBe(1);
  });

  it("can be the panel they are in", () => {
    const [first] = all("tabpanel");

    first!.append(...byId("inner").childNodes);

    const outer = tabs(root);
    const inner = tabs(first!);

    byId("b").click();
    expect([outer.selected, inner.selected]).toEqual([0, 1]);
    expect(shown()).toEqual([0, 2]);
  });
});

describe("destroy", () => {
  it("stops reacting, and leaves the markup as it is", async () => {
    const controller = tabs(root);

    expect(root.getAttribute("data-eo-tabs-root")).toBe("");
    controller.destroy();
    expect(root.hasAttribute("data-eo-tabs-root")).toBe(false);

    const read = vi.spyOn(root, "querySelectorAll");

    add(list(), "<button role=\"tab\">New</button>");
    await settle();
    expect(read).not.toHaveBeenCalled();

    tab(2).click();
    expect(press(0, "End")).toBe(true);
    expect(controller.selected).toBe(0);
    expect(shown()).toEqual([0]);
  });

  it("is final: a late refresh does not mark the set again", () => {
    const controller = tabs(root);

    controller.destroy();
    controller.refresh();
    controller.select(2);
    expect(root.hasAttribute("data-eo-tabs-root")).toBe(false);
    expect(shown()).toEqual([0]);
  });

  it("makes room for another controller", () => {
    const controller = tabs(root);

    controller.destroy();

    const next = tabs(root);

    expect(next).not.toBe(controller);
    tab(2).click();
    expect(next.selected).toBe(2);
  });
});

it("follows a custom prefix", () => {
  setPrefix("ui");
  render(["", ""], "class=\"ui-tabs ui-tabs--vertical\"");

  const controller = tabs(root);

  press(0, "ArrowDown");
  expect(controller.selected).toBe(1);
  expect(tab(0).id).toMatch(/^ui-tabs-\d+-tab-0$/);
  expect(root.hasAttribute("data-ui-tabs-root")).toBe(true);
});
