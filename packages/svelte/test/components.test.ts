import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import { setTheme } from "../src/lib/index.js";
import Basics from "./fixtures/Basics.svelte";
import Forms from "./fixtures/Forms.svelte";
import Overlays from "./fixtures/Overlays.svelte";



afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("data-eo-theme");
});

const state = (): Record<string, unknown> => JSON.parse(screen.getByTestId("state").textContent!);

async function settle(): Promise<void> {
  await tick();
  await new Promise(resolve => setTimeout(resolve));
  await tick();
}

describe("basics", () => {
  it("renders buttons with classes, inline accents and events", async () => {
    const onclick = vi.fn();

    render(Basics, { onclick });
    const save = screen.getByRole("button", { name: "Save" });
    const custom = screen.getByTestId("custom");

    expect(save.className).toBe("eo-btn eo-btn--invert eo-btn--lg eo-blue mine");
    expect(save.getAttribute("type")).toBe("button");
    await fireEvent.click(save);
    expect(onclick).toHaveBeenCalledOnce();

    expect(custom.className).toBe("eo-btn");
    expect(custom.style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(custom.style.getPropertyValue("--eo-on-accent")).toMatch(/^oklch\(0\.14 /);
    expect(custom.style.margin).toBe("4px");
    expect(custom.getAttribute("aria-busy")).toBe("true");
  });

  it("ignores clicks while loading", async () => {
    const onclick = vi.fn();
    const { rerender } = render(Basics, { onclick });
    const button = screen.getByTestId("custom");

    await fireEvent.click(button);
    expect(onclick).not.toHaveBeenCalled();
    expect(button.getAttribute("aria-disabled")).toBe("true");

    await rerender({ onclick, loading: false });
    await fireEvent.click(button);
    expect(onclick).toHaveBeenCalledOnce();
    expect(button.hasAttribute("aria-disabled")).toBe(false);
  });

  it("lets headings follow the outline of the page", () => {
    render(Basics, { level: 2 });
    expect(screen.getAllByRole("heading", { level: 2 }).map(heading => heading.textContent.trim())).toEqual(["Title", "Hello"]);
  });

  it("renders piano, alert, card, landleg, cig, progress and spinner", () => {
    render(Basics);

    const group = screen.getByRole("group", { name: "Zoom" });

    expect(group.className).toBe("eo-piano eo-piano--vertical eo-blue");
    expect(group.children).toHaveLength(2);

    const alert = screen.getByRole("alert");

    expect(alert.className).toBe("eo-alert eo-danger");
    expect(alert.querySelector(".eo-alert__title")!.textContent).toBe("Failed");

    const card = screen.getByTestId("card");

    expect(card.className).toBe("eo-card eo-blue");
    expect(card.querySelector(".eo-card__header")!.textContent!.trim()).toBe("Title");
    expect(card.querySelector(".eo-card__footer")!.textContent).toBe("Footer");

    expect(screen.getByRole("banner").className).toBe("eo-landleg eo-landleg--sm eo-landleg--radial eo-dark");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Hello");
    expect(document.querySelector(".eo-landleg__actions button")!.textContent).toBe("Start");
    expect(screen.getByText("new").className).toBe("eo-cig eo-cig--round eo-green");
    expect(screen.getByRole("progressbar", { name: "Upload" }).className).toBe("eo-progress eo-green");
    expect(screen.getByRole("status", { name: "Loading" }).className).toBe("eo-spinner eo-spinner--lg");
  });
});

describe("forms", () => {
  it("links label, hint and control, and binds the value", async () => {
    render(Forms);
    const email = screen.getByLabelText<HTMLInputElement>("Email");

    expect(email.className).toBe("eo-field__input");
    expect(email.getAttribute("placeholder")).toBe(" ");
    expect(email.value).toBe("a");
    expect(document.getElementById(email.getAttribute("aria-describedby")!)?.textContent).toBe("We never share it.");
    expect(email.closest(".eo-field")!.className).toBe("eo-field eo-blue");

    await fireEvent.input(email, { target: { value: "hello" } });
    expect(state().email).toBe("hello");
  });

  it("marks invalid fields and renders textarea / select", async () => {
    render(Forms);
    const name = screen.getByLabelText("Name");

    expect(name.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("Required").className).toBe("eo-field__error");
    expect(screen.queryByText("hint")).toBeNull();
    expect(screen.getByLabelText("Bio").tagName).toBe("TEXTAREA");

    const country = screen.getByLabelText<HTMLSelectElement>("Country");

    expect(country.value).toBe("jp");
    await fireEvent.change(country, { target: { value: "ma" } });
    expect(state().country).toBe("ma");
  });

  it("binds checkbox, radio, switch and select", async () => {
    render(Forms);
    const checkbox = screen.getByRole<HTMLInputElement>("checkbox", { name: "Remember me" });

    expect(checkbox.className).toBe("eo-checkbox eo-blue");
    expect(checkbox.parentElement!.className).toBe("eo-check eo-check--lg");
    expect(checkbox.checked).toBe(true);
    expect(checkbox.indeterminate).toBe(true);
    await fireEvent.click(screen.getByText("settle"));
    expect(checkbox.indeterminate).toBe(false);
    await fireEvent.click(checkbox);
    expect(state().remember).toBe(false);

    const pro = screen.getByRole<HTMLInputElement>("radio", { name: "Pro" });

    expect(pro.className).toBe("eo-radio eo-orange");
    await fireEvent.click(pro);
    expect(state().plan).toBe("pro");

    const wifi = screen.getByRole("switch", { name: "Wi-Fi" });

    expect(wifi.className).toBe("eo-switch eo-green");
    await fireEvent.click(wifi);
    expect(state().wifi).toBe(true);

    const fruit = screen.getByRole<HTMLSelectElement>("combobox", { name: "Fruit" });

    expect(fruit.className).toBe("eo-select eo-select--sm eo-select--block");
    expect(fruit.value).toBe("fig");
  });

  it("keeps the range fill in sync", async () => {
    render(Forms);
    const range = screen.getByRole<HTMLInputElement>("slider");

    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("10%");
    await fireEvent.click(screen.getByText("loud"));
    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("75%");

    await fireEvent.input(range, { target: { value: "100" } });
    expect(state().volume).toBe(100);
    await tick();
    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("50%");
  });
});

describe("overlays", () => {
  it("opens and closes the dialog through bind:open", async () => {
    const onclose = vi.fn();

    render(Overlays, { onclose });
    const dialog = document.querySelector("dialog")!;

    expect(dialog.open).toBe(false);
    await fireEvent.click(screen.getByText("open"));
    expect(dialog.open).toBe(true);
    expect(dialog.className).toBe("eo-dialog eo-red");
    expect(document.getElementById(dialog.getAttribute("aria-labelledby")!)?.textContent).toBe("Delete?");

    await fireEvent.click(screen.getByText("Cancel"));
    await settle();
    expect(dialog.open).toBe(false);

    await fireEvent.click(screen.getByText("open"));
    await fireEvent.click(dialog.querySelector(".eo-dialog__close")!);
    await settle();
    expect(state().open).toBe(false);
    expect(onclose).toHaveBeenCalledTimes(2);
  });

  it("binds the disclosure", async () => {
    render(Overlays);
    const details = document.querySelector("details")!;

    expect(details.className).toBe("eo-disclosure eo-violet");
    expect(details.getAttribute("name")).toBe("faq");
    details.open = true;
    await fireEvent(details, new Event("toggle"));
    expect(state().expanded).toBe(true);
  });

  it("runs tabs: click, keyboard, binding and late additions", async () => {
    render(Overlays);
    const tabs = (): HTMLElement[] => screen.getAllByRole("tab");

    expect(tabs()[0]!.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("First");

    await fireEvent.click(tabs()[2]!);
    expect(state().index).toBe(2);
    expect(screen.getByRole("tabpanel").textContent).toBe("Third");

    await fireEvent.keyDown(tabs()[2]!, { key: "ArrowRight" });
    expect(state().index).toBe(0);
    expect(document.activeElement).toBe(tabs()[0]);

    await fireEvent.click(screen.getByText("jump"));
    expect(screen.getByRole("tabpanel").textContent).toBe("Third");

    await fireEvent.click(screen.getByText("add"));
    await settle();
    await fireEvent.click(screen.getByRole("tab", { name: "Extra" }));
    expect(screen.getByRole("tabpanel").textContent).toBe("Bonus");
  });

  it("snaps tabs back when the parent refuses a change", async () => {
    render(Overlays, { locked: true });

    await fireEvent.click(screen.getAllByRole("tab")[2]!);
    await settle();
    expect(state().index).toBe(0);
    expect(screen.getByRole("tabpanel").textContent).toBe("First");
  });

  it("follows and controls the page theme", async () => {
    render(Overlays);

    expect(state()).toMatchObject({ theme: null, resolved: "light" });
    await fireEvent.click(screen.getByText("theme"));
    await settle();
    expect(state()).toMatchObject({ theme: "dark", resolved: "dark" });

    setTheme("light");
    await settle();
    expect(state()).toMatchObject({ theme: "light", resolved: "light" });
  });
});
