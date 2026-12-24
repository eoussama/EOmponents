import { beforeEach, describe, expect, it, vi } from "vitest";



let library: typeof import("../../src");

const find = <T extends HTMLElement = HTMLElement>(selector: string): T => document.querySelector<T>(selector)!;
const fill = (element: HTMLElement): string => element.style.getPropertyValue("--eo-range-fill");
const input = (element: Element): boolean => element.dispatchEvent(new Event("input", { bubbles: true }));

/**
 * @description
 * Puts markup on the page and wires it up.
 *
 * @param html - The markup.
 */
function render(html: string): void {
  document.body.innerHTML = html;
  library.autoInit();
}

// The library listens to the page once for good, so every test loads it anew.
beforeEach(async () => {
  vi.resetModules();
  library = await import("../../src");
});

describe("autoInit", () => {
  it("initializes tabs and ranges found in the page", () => {
    render(`
      <div data-eo-tabs><div role="tablist"><button role="tab">A</button></div><div role="tabpanel">a</div></div>
      <input type="range" class="eo-range" max="200" value="50" />
      <input type="range" id="plain" />
      <div class="eo-range"></div>`);

    expect(find("[role=\"tab\"]").getAttribute("aria-selected")).toBe("true");
    expect(fill(find("input.eo-range"))).toBe("25%");
    expect(fill(find("#plain"))).toBe("");
    expect(fill(find("div.eo-range"))).toBe("");
  });

  it("looks no further than the element it is given, itself included", () => {
    document.body.innerHTML = `
      <input type="range" class="eo-range" id="outside" />
      <p><input type="range" class="eo-range" id="inside" /></p>`;

    library.autoInit(find("p"));
    expect(fill(find("#inside"))).toBe("50%");
    expect(fill(find("#outside"))).toBe("");

    library.autoInit(find("#outside"));
    expect(fill(find("#outside"))).toBe("50%");
  });

  it("takes a fragment that is not on the page yet", () => {
    const template = document.createElement("template");

    template.innerHTML = "<input type=\"range\" class=\"eo-range\" />";
    library.autoInit(template.content);
    expect(fill(template.content.querySelector("input")!)).toBe("50%");
  });

  it("does nothing on a server", () => {
    const listen = vi.mocked(document.addEventListener);

    vi.stubGlobal("document", undefined);
    expect(() => library.autoInit()).not.toThrow();
    expect(listen).not.toHaveBeenCalled();
  });
});

describe("ranges", () => {
  it("fill up as they move", () => {
    render("<input type=\"range\" class=\"eo-range\" />");

    const range = find<HTMLInputElement>("input");

    range.value = "75";
    input(range);
    expect(fill(range)).toBe("75%");
  });

  it("are the only inputs that do", () => {
    render("<input type=\"range\" /><div class=\"eo-range\" contenteditable></div>");
    input(find("input"));
    input(find("div"));
    expect(find("input").hasAttribute("style")).toBe(false);
    expect(find("div").hasAttribute("style")).toBe(false);
  });
});

describe("dialogs", () => {
  it("open and close from data attributes", () => {
    render(`
      <button data-eo-open="d"><b>Open</b></button>
      <dialog id="d"><button data-eo-close="saved"><b>Close</b></button></dialog>`);

    const dialog = find<HTMLDialogElement>("dialog");
    const listen = vi.spyOn(dialog, "addEventListener");

    find("[data-eo-open] b").click();
    expect(dialog.open).toBe(true);
    // Clicks are heard once, on the document.
    expect(listen).not.toHaveBeenCalled();

    find("[data-eo-close] b").click();
    expect(dialog.open).toBe(false);
    expect(dialog.returnValue).toBe("saved");
  });

  it("return the value of the button that closes them, if it has one", () => {
    render(`
      <dialog>
        <button data-eo-close value="agreed" id="value">Agree</button>
        <button data-eo-close="first" value="second" id="both">Both</button>
        <button data-eo-close id="none">Close</button>
      </dialog>`);

    const dialog = find<HTMLDialogElement>("dialog");
    const close = (id: string): string => {
      dialog.showModal();
      find(`#${id}`).click();
      expect(dialog.open).toBe(false);

      return dialog.returnValue;
    };

    expect(close("value")).toBe("agreed");
    expect(close("both")).toBe("first");
    // Closing without a value keeps the last one, as the platform does.
    expect(close("none")).toBe("first");
  });

  it("are left alone by attributes that lead nowhere", () => {
    render(`
      <button data-eo-open="missing">Missing</button>
      <button data-eo-open="note">Not a dialog</button>
      <button data-eo-close>Not in a dialog</button>
      <p id="note"></p>`);

    document.querySelectorAll("button").forEach(button => button.click());
    expect(find("#note").hasAttribute("open")).toBe(false);
  });

  it("close on a click on the backdrop when they are dismissible", () => {
    render("<dialog data-eo-dismissible><p>Text</p></dialog><dialog id=\"fixed\"></dialog><p data-eo-dismissible id=\"not\"></p>");

    const [dialog, fixed] = Array.from(document.querySelectorAll("dialog"));
    const clickBackdrop = (element: Element): boolean =>
      element.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 1 }));

    dialog!.showModal();
    fixed!.showModal();

    dialog!.click();
    clickBackdrop(find("dialog p"));
    clickBackdrop(find("#not"));
    expect(dialog!.open).toBe(true);
    clickBackdrop(dialog!);
    expect(dialog!.open).toBe(false);
    clickBackdrop(fixed!);
    expect(fixed!.open).toBe(true);
  });
});

describe("loading buttons", () => {
  it("ignore clicks", () => {
    render("<form><button class=\"eo-btn\" aria-busy=\"true\"><b>Save</b></button></form>");

    const button = find("button");
    const onClick = vi.fn();
    const onSubmit = vi.fn((event: Event) => event.preventDefault());

    button.addEventListener("click", onClick);
    find("form").addEventListener("submit", onSubmit);

    find("b").click();
    expect(onClick).not.toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();

    button.removeAttribute("aria-busy");
    button.click();
    expect(onClick).toHaveBeenCalledOnce();
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});

describe("the theme", () => {
  it("is toggled by a button with the attribute, once", () => {
    render("<button data-eo-theme-toggle><b>Theme</b></button><p>Text</p>");
    // Setting the page up again does not add another listener.
    library.autoInit();

    find("p").click();
    expect(library.getTheme()).toBeNull();
    find("b").click();
    expect(library.getTheme()).toBe("dark");
    find("b").click();
    expect(library.getTheme()).toBe("light");
  });

  it("is not toggled by a button that opens or closes a dialog", () => {
    render(`
      <button data-eo-open="d" data-eo-theme-toggle></button>
      <dialog id="d"><button data-eo-close data-eo-theme-toggle></button></dialog>`);

    find("[data-eo-open]").click();
    find("[data-eo-close]").click();
    expect(library.getTheme()).toBeNull();
  });
});

it("ignores a click on the document itself", () => {
  render("");
  document.dispatchEvent(new MouseEvent("click"));
  expect(library.getTheme()).toBeNull();
});

it("follows a custom prefix", () => {
  library.setPrefix("ui");
  render("<button data-ui-theme-toggle>Theme</button><input type=\"range\" class=\"ui-range\" />");
  expect(find("input").style.getPropertyValue("--ui-range-fill")).toBe("50%");
  find("button").click();
  expect(document.documentElement.getAttribute("data-ui-theme")).toBe("dark");
  document.documentElement.removeAttribute("data-ui-theme");
});
