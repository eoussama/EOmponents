import type { ComponentRef, Type } from "@angular/core";
import { ApplicationRef, createComponent, EnvironmentInjector, isSignal, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it, vi } from "vitest";
import * as library from "../dist";
import { EoAlert, EoButton, EoField, EOMPONENTS, EoTabs, EoThemeService, provideEOmponents, setTheme } from "../dist";
import { render, settle, visible } from "./render.fixture";



const page = document.documentElement;

/**
 * @description
 * Puts a directive on an element without rendering it, as on a server.
 *
 * @param directive - The directive.
 * @param hostElement - The element.
 * @returns What it is on.
 */
function attach(directive: Type<unknown>, hostElement: Element): ComponentRef<unknown> {
  return createComponent(EoAlert, { hostElement, directives: [directive], environmentInjector: TestBed.inject(EnvironmentInjector) });
}

afterEach(() => localStorage.clear());

describe("the list of everything", () => {
  it("holds every component and directive of the package", () => {
    // What the compiler leaves on a class. The two that others extend have no selector.
    const usable = Object.values<object>(library).filter((value) => {
      const { ɵcmp, ɵdir } = value as Partial<Record<"ɵcmp" | "ɵdir", { selectors: unknown[] }>>;

      return (ɵcmp ?? ɵdir)?.selectors.length;
    });

    expect(new Set(EOMPONENTS)).toEqual(new Set(usable));
    expect(EOMPONENTS).toHaveLength(29);
  });
});

describe("button", () => {
  it("drops what a loading server left, once it does not load anymore", () => {
    const hostElement = document.createElement("button");

    hostElement.setAttribute("aria-disabled", "true");
    attach(EoButton, hostElement);
    expect(hostElement.hasAttribute("aria-disabled")).toBe(false);
  });

  it("keeps a click from what is in it while loading", async () => {
    const loading = signal(true);
    const clicked = vi.fn();
    const { fixture, root } = await render("<button eoButton [loading]=\"loading()\"><i (click)=\"clicked()\">Save</i></button>", { loading, clicked });

    root.querySelector("i")!.click();
    expect(clicked).not.toHaveBeenCalled();
    loading.set(false);
    await fixture.whenStable();
    root.querySelector("i")!.click();
    expect(clicked).toHaveBeenCalledOnce();
  });
});

describe("checkbox", () => {
  it("is not mixed unless told to be", async () => {
    const { root } = await render("<input type=\"checkbox\" eoCheckbox />");

    expect(root.querySelector("input")!.indeterminate).toBe(false);
  });
});

describe("field", () => {
  it("has controls that also work outside of it", async () => {
    const { root } = await render("<input eoInput aria-describedby=\"note\" aria-invalid=\"true\" /><input eoInput />");
    const [first, second] = root.querySelectorAll("input");

    expect(first!.id).toMatch(/^eo-field-\d+$/);
    expect(first!.id).not.toBe(second!.id);
    expect(first!.getAttribute("placeholder")).toBe(" ");
    expect(first!.getAttribute("aria-describedby")).toBe("note");
    expect(first!.getAttribute("aria-invalid")).toBe("true");
    expect(second!.hasAttribute("aria-describedby")).toBe(false);
    expect(second!.hasAttribute("aria-invalid")).toBe(false);
  });

  it("adds its message to the elements that describe the control", async () => {
    const error = signal("Required");
    const { fixture, root } = await render(
      "<eo-field label=\"Name\" [error]=\"error()\"><input eoInput id=\"name\" aria-describedby=\"note\" aria-invalid=\"false\" /></eo-field>",
      { error },
    );
    const input = root.querySelector("input")!;

    expect(input.getAttribute("aria-describedby")).toBe("note name-message");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(root.querySelector("#name-message")!.textContent).toBe("Required");

    error.set("");
    await fixture.whenStable();
    expect(input.getAttribute("aria-describedby")).toBe("note");
    expect(input.getAttribute("aria-invalid")).toBe("false");
    expect(root.querySelector("p")).toBeNull();
  });

  it("can have its template replaced in the tests of an application", async () => {
    TestBed.overrideComponent(EoField, { set: { template: "<ng-content />{{ message() }} {{ messageId() }}" } });

    const { root } = await render("<eo-field label=\"Name\" hint=\"Hint\"><input eoInput id=\"name\" /></eo-field>");

    expect(root.textContent).toBe("Hint name-message");
  });

  it("has a message of its own without a control", async () => {
    const { root } = await render("<eo-field label=\"Name\" hint=\"Hint\"></eo-field>");

    expect(root.querySelector("label")!.hasAttribute("for")).toBe(false);
    expect(root.querySelector("p")!.id).toMatch(/^eo-field-\d+-message$/);
  });
});

describe("landleg", () => {
  it.each([["1", null], ["3", "3"], ["x", null]])("has a title of level \"%s\"", async (level, expected) => {
    const { root } = await render(`<eo-landleg title="Title" level="${level}" />`);

    expect(root.querySelector("h1")!.getAttribute("aria-level")).toBe(expected);
  });
});

describe("range", () => {
  it("leaves the style alone when the thumb stays where it is", async () => {
    const max = signal(100);
    const other = signal("a");
    const { fixture, root } = await render("<input type=\"range\" eoRange [max]=\"max()\" value=\"20\" /> {{ other() }}", { max, other });
    const range = root.querySelector("input")!;
    const write = vi.spyOn(range.style, "setProperty");

    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("20%");
    other.set("b");
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    expect(write).not.toHaveBeenCalled();

    max.set(40);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("50%");

    range.value = "10";
    range.dispatchEvent(new Event("input"));
    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("25%");
  });
});

describe("dialog", () => {
  const TEMPLATE = "<dialog eoDialog [(open)]=\"open\" [dismissOnBackdrop]=\"dismiss()\" (closed)=\"closed($event)\">Text</dialog>";

  it("has the name of its title, and stays open on a click on the backdrop by default", async () => {
    const { root } = await render("<dialog eoDialog [open]=\"true\" title=\"Delete?\">Text</dialog>");
    const dialog = root.querySelector("dialog")!;

    expect(root.querySelector("h2")!.id).toMatch(/^eo-dialog-title-\d+$/);
    expect(dialog.getAttribute("aria-labelledby")).toBe(root.querySelector("h2")!.id);

    dialog.dispatchEvent(new MouseEvent("click", { clientX: 1 }));
    expect(dialog.open).toBe(true);
  });

  it("is open from the start when asked to, and returns the value it is closed with", async () => {
    const open = signal(true);
    const closed = vi.fn();
    const { root } = await render(TEMPLATE, { open, dismiss: signal(false), closed });
    const dialog = root.querySelector("dialog")!;

    expect(dialog.open).toBe(true);
    dialog.close("saved");
    expect(open()).toBe(false);
    expect(closed).toHaveBeenCalledExactlyOnceWith("saved");
  });

  it("starts closed, and closes on a click on the backdrop only when asked to", async () => {
    const open = signal(false);
    const dismiss = signal(false);
    const { fixture, root } = await render(TEMPLATE, { open, dismiss, closed: () => {} });
    const dialog = root.querySelector("dialog")!;
    const clickBackdrop = (): boolean => dialog.dispatchEvent(new MouseEvent("click", { clientX: 1 }));

    expect(dialog.open).toBe(false);
    open.set(true);
    await fixture.whenStable();

    clickBackdrop();
    expect(dialog.open).toBe(true);
    dismiss.set(true);
    await fixture.whenStable();
    dialog.click();
    expect(dialog.open).toBe(true);
    clickBackdrop();
    expect(dialog.open).toBe(false);
  });
});

describe("tabs", () => {
  const TABS = `
    <div eoTabList><button eoTab>One</button><button eoTab>Two</button></div>
    <div eoTabPanel>First</div>
    <div eoTabPanel>Second</div>`;

  it("starts with the tab it is given, and follows a change of activation", async () => {
    const activation = signal<string | undefined>(undefined);
    const { fixture, root } = await render(`<div eoTabs [selected]="1" [activation]="activation()">${TABS}</div>`, { activation });
    const [one, two] = root.querySelectorAll<HTMLElement>("[role=\"tab\"]");

    document.body.append(root);
    expect(visible(root)).toBe("Second");

    two!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(visible(root)).toBe("First");

    activation.set("manual");
    await fixture.whenStable();
    one!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(document.activeElement).toBe(two);
    expect(visible(root)).toBe("First");
  });

  it("follows its parent without reporting it, also to a tab that is added at the same time", async () => {
    const names = signal(["One", "Two"]);
    const index = signal(0);
    const changed = vi.fn();
    const { fixture, root } = await render(`
      <div eoTabs [selected]="index()">
        <div eoTabList>@for (name of names(); track name) { <button eoTab>{{ name }}</button> }</div>
        @for (name of names(); track name) { <div eoTabPanel>{{ name }}</div> }
      </div>`, { names, index });

    root.addEventListener("eo:change", changed);
    names.set(["One", "Two", "Three"]);
    index.set(2);
    await fixture.whenStable();
    expect(visible(root)).toBe("Three");
    expect(changed).not.toHaveBeenCalled();
  });


  it("reads its tabs again on demand, and lets go of the page when it leaves", async () => {
    const { fixture, root } = await render("<div eoTabs #tabs=\"eoTabs\"></div><button (click)=\"tabs.refresh()\">refresh</button>");
    const element = root.querySelector("div")!;

    element.innerHTML = "<div role=\"tablist\"><button role=\"tab\">One</button></div>";
    root.querySelector<HTMLElement>(":scope > button")!.click();
    expect(element.querySelector("[role=\"tab\"]")!.getAttribute("aria-selected")).toBe("true");

    expect(element.hasAttribute("data-eo-tabs-root")).toBe(true);
    fixture.destroy();
    expect(element.hasAttribute("data-eo-tabs-root")).toBe(false);
  });

  it("can be asked to before it is on the page, and can leave it before that", () => {
    const element = document.createElement("div");
    const component = attach(EoTabs, element);

    expect(() => component.injector.get(EoTabs).refresh()).not.toThrow();
    expect(element.hasAttribute("data-eo-tabs-root")).toBe(false);
    expect(() => component.destroy()).not.toThrow();
  });
});

describe("theme service", () => {
  it("applies a theme, or none", async () => {
    const theme = TestBed.inject(EoThemeService);

    theme.set("ocean");
    expect(page.getAttribute("data-eo-theme")).toBe("ocean");
    await settle();
    expect([theme.theme(), theme.resolved()]).toEqual(["ocean", "ocean"]);
    theme.set(null);
    expect(page.hasAttribute("data-eo-theme")).toBe(false);
    expect(isSignal(theme.theme)).toBe(true);
  });

  it("stops with the application", async () => {
    const theme = TestBed.inject(EoThemeService);

    TestBed.resetTestingModule();
    setTheme("dark");
    await settle();
    expect(theme.theme()).toBeNull();
    expect(theme.resolved()).toBe("light");
  });
});

describe("provideEOmponents", () => {
  const start = (...options: Parameters<typeof provideEOmponents>): void => {
    TestBed.configureTestingModule({ providers: [provideEOmponents(...options)] });
    TestBed.inject(ApplicationRef);
  };

  it("needs no options", async () => {
    localStorage.setItem("eo-theme", "dark");
    start();
    setTheme("light");
    await settle();
    expect(page.getAttribute("style")).toBeNull();
    expect(localStorage.getItem("eo-theme")).toBe("dark");
  });

  it("restores the theme and remembers later ones", async () => {
    localStorage.setItem("eo-theme", "dark");
    start({ rememberTheme: true });
    expect(page.getAttribute("data-eo-theme")).toBe("dark");
    setTheme("light");
    await settle();
    expect(localStorage.getItem("eo-theme")).toBe("light");
  });

  it("remembers under the key it is given", () => {
    localStorage.setItem("mine", "dark");
    start({ rememberTheme: "mine" });
    expect(page.getAttribute("data-eo-theme")).toBe("dark");
  });
});
