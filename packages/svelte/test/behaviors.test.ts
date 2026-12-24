import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { flushSync } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import { css } from "../src/lib/helpers/index.js";
import {
  Button,
  Checkbox,
  Dialog,
  Disclosure,
  Field,
  FileInput,
  Range,
  Select,
  setTheme,
  Switch,
  Tabs,
  useTheme,
} from "../src/lib/index.js";
import Growing from "./fixtures/Growing.svelte";
import Reader from "./fixtures/Reader.svelte";
import { options, panels } from "./fixtures/Snippets.svelte";



const find = <T extends HTMLElement>(selector: string): T => document.querySelector<T>(selector)!;
const settle = (): Promise<void> => new Promise(resolve => setTimeout(resolve));

afterEach(cleanup);

describe("css", () => {
  it("puts the accent of a custom color before the style of the user", () => {
    expect(css("#0d9488", "margin: 4px")).toMatch(/^--eo-accent: #0d9488; --eo-on-accent: oklch\([^)]+\); margin: 4px$/);
    expect(css("blue", "margin: 4px")).toBe("margin: 4px");
  });

  it.each([undefined, null, ""])("leaves the attribute out when there is nothing to write (%s)", (style) => {
    expect(css(undefined, style)).toBeUndefined();
    expect(css("blue", style)).toBeUndefined();
  });
});

describe("button", () => {
  it("hands the capture phase of a click to its user, but not while loading", async () => {
    const onclickcapture = vi.fn();
    const { rerender } = render(Button, { onclickcapture });

    await fireEvent.click(find("button"));
    expect(onclickcapture).toHaveBeenCalledOnce();
    await rerender({ loading: true });
    await fireEvent.click(find("button"));
    expect(onclickcapture).toHaveBeenCalledOnce();
  });
});

describe("forms", () => {
  it("leave the value to the control until it is bound", () => {
    render(Field, { label: "Fruit", as: "select", children: options });
    expect(screen.getByLabelText<HTMLSelectElement>("Fruit").value).toBe("Fig");
    cleanup();

    render(Select, { children: options });
    expect(find<HTMLSelectElement>("select").value).toBe("Fig");
    cleanup();

    render(Field, { label: "Bio", as: "textarea", value: "Ada" });
    expect(screen.getByLabelText<HTMLTextAreaElement>("Bio").value).toBe("Ada");
  });

  it("add the message of a field to the elements that describe it", () => {
    render(Field, { "label": "Name", "id": "name", "error": "Required", "aria-describedby": "note", "aria-invalid": "false" });
    expect(screen.getByLabelText("Name").getAttribute("aria-describedby")).toBe("note name-message");
    expect(screen.getByLabelText("Name").getAttribute("aria-invalid")).toBe("true");
  });

  it("start unchecked", () => {
    render(Checkbox);
    expect(find<HTMLInputElement>("input").checked).toBe(false);
    expect(find<HTMLInputElement>("input").indeterminate).toBe(false);
    cleanup();

    render(Switch);
    expect(find<HTMLInputElement>("input").checked).toBe(false);
  });

  it("fill the range again when its limits change", async () => {
    const { rerender } = render(Range, { value: 20, max: 200 });
    const fill = (): string => find("input").style.getPropertyValue("--eo-range-fill");

    expect(fill()).toBe("10%");
    await rerender({ max: 40 });
    expect(fill()).toBe("50%");
    await rerender({ min: -40 });
    expect(fill()).toBe("75%");
  });

  it("bind the picked files", async () => {
    let files: FileList | null | undefined;

    render(FileInput, {
      get files() {
        return files;
      },
      set files(next) {
        files = next;
      },
    });
    const input = find<HTMLInputElement>("input");

    await fireEvent.change(input);
    expect(files).toBe(input.files);
  });
});

describe("dialog", () => {
  const show = (props: object = {}): HTMLDialogElement => {
    render(Dialog, { open: true, ...props });

    return find("dialog");
  };


  it("is open from the start when asked to, and returns the value it is closed with", () => {
    const onclose = vi.fn();
    const dialog = show({ onclose });

    expect(dialog.open).toBe(true);
    dialog.close("saved");
    expect(onclose).toHaveBeenCalledExactlyOnceWith("saved");
  });

  it("closes with nobody listening, also once it left the page", async () => {
    const dialog = show();

    dialog.close();
    expect(dialog.open).toBe(false);

    dialog.showModal();
    cleanup();
    await settle();
    expect(() => dialog.close("late")).not.toThrow();
  });

  it("closes on a click on the backdrop only when asked to", async () => {
    const onclick = vi.fn();
    const { rerender } = render(Dialog, { open: true, onclick });
    const dialog = find<HTMLDialogElement>("dialog");

    await fireEvent.click(dialog, { clientX: 1 });
    expect(dialog.open).toBe(true);

    await rerender({ dismissOnBackdrop: true });
    await fireEvent.click(dialog);
    expect(dialog.open).toBe(true);
    await fireEvent.click(dialog, { clientX: 1 });
    expect(dialog.open).toBe(false);
    expect(onclick).toHaveBeenCalledTimes(3);

    // Nobody has to listen.
    await rerender({ onclick: undefined });
    await fireEvent.click(dialog);
  });
});

describe("disclosure", () => {
  it("starts closed, and follows its state", async () => {
    const { rerender } = render(Disclosure, { summary: "More" });
    const details = find<HTMLDetailsElement>("details");

    expect(details.open).toBe(false);
    await rerender({ open: true });
    expect(details.open).toBe(true);
    await rerender({ open: false });
    expect(details.open).toBe(false);
  });
});

describe("tabs", () => {
  const visible = (): string => screen.getByRole("tabpanel").textContent;

  it("select by themselves when nothing is bound, and tell their user", async () => {
    const onchange = vi.fn();
    const { rerender } = render(Tabs, { onchange, children: panels });

    expect(visible()).toBe("First");
    await fireEvent.click(screen.getByRole("tab", { name: "Two" }));
    await settle();
    expect(visible()).toBe("Second");
    expect(onchange).toHaveBeenCalledExactlyOnceWith(1);

    // Nobody has to listen.
    await rerender({ onchange: undefined });
    await fireEvent.click(screen.getByRole("tab", { name: "One" }));
    expect(visible()).toBe("First");
  });

  it("start with the tab they are given, and follow it", async () => {
    const { rerender } = render(Tabs, { value: 1, children: panels });

    expect(visible()).toBe("Second");
    await rerender({ value: 0 });
    expect(visible()).toBe("First");
  });

  it("report a change once, even when the parent refuses it", async () => {
    const onchange = vi.fn();

    // Bound to a value that stays as it is.
    render(Tabs, {
      onchange,
      children: panels,
      get value() {
        return 1;
      },
      set value(_) {},
    });
    await fireEvent.click(screen.getByRole("tab", { name: "One" }));
    await settle();
    expect(visible()).toBe("Second");
    expect(onchange).toHaveBeenCalledExactlyOnceWith(0);
  });

  it("follow their parent without reporting it, also to a tab that is added at the same time", async () => {
    const onchange = vi.fn();
    const { rerender } = render(Growing, { names: ["One", "Two"], value: 0, onchange });

    await rerender({ names: ["One", "Two", "Three"], value: 2 });
    expect(visible()).toBe("Three");
    expect(onchange).not.toHaveBeenCalled();
  });

  it("follow a change of activation", async () => {
    const { rerender } = render(Tabs, { children: panels });
    const [one, two] = screen.getAllByRole("tab");

    await rerender({ activation: "manual" });
    await fireEvent.keyDown(one!, { key: "ArrowRight" });
    expect(document.activeElement).toBe(two);
    expect(visible()).toBe("First");
  });


  it("let go of the page when they leave", () => {
    const { container } = render(Tabs);
    const root = container.firstElementChild!;

    expect(root.hasAttribute("data-eo-tabs-root")).toBe(true);
    cleanup();
    expect(root.hasAttribute("data-eo-tabs-root")).toBe(false);
  });
});

describe("useTheme", () => {
  it("applies a theme, or none, and can be read anywhere", () => {
    const theme = useTheme();

    theme.setTheme("ocean");
    expect(document.documentElement.getAttribute("data-eo-theme")).toBe("ocean");
    expect([theme.theme, theme.resolved]).toEqual(["ocean", "ocean"]);
    theme.setTheme(null);
    expect(document.documentElement.hasAttribute("data-eo-theme")).toBe(false);
    setTheme("dark");
    flushSync();
    expect([theme.theme, theme.resolved]).toEqual(["dark", "dark"]);
  });

  it.each(["theme", "resolved"] as const)("updates what only reads its %s", async (name) => {
    render(Reader, { name });
    setTheme("ocean");
    await settle();
    expect(find("output").textContent).toBe("ocean");
  });
});
