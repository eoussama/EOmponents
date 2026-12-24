import { describe, expect, it } from "vitest";

import { accentClass, block, classes, cx, element, setPrefix } from "../../src";



type TBuilder = keyof typeof classes;

function build(name: TBuilder, options?: object): string {
  return (classes[name] as (options?: object) => string)(options);
}

describe("cx", () => {
  it("joins class values", () => {
    expect(cx("a", false, null, ["b", { c: true, d: 0 }], undefined, "e")).toBe("a b c e");
    expect(cx("a", 1, 0, "")).toBe("a 1");
  });

  it("leaves no gap for lists and maps with nothing in them", () => {
    expect(cx("a", [], [null, [false]], {}, { b: false }, "c")).toBe("a c");
    expect(cx()).toBe("");
  });
});

describe("class names", () => {
  it("names a component, its modifiers and its color", () => {
    expect(block("btn")).toBe("eo-btn");
    expect(block("btn", { lg: true, sm: false }, "blue")).toBe("eo-btn eo-btn--lg eo-blue");
    expect(block("btn", undefined, "#f0a")).toBe("eo-btn");
  });

  it("names the part of a component", () => {
    expect(element("field", "input")).toBe("eo-field__input");
  });

  it("has a class for palette names only", () => {
    expect(accentClass("blue")).toBe("eo-blue");
    expect(accentClass("#f0a")).toBe("");
    expect(accentClass(undefined)).toBe("");
    expect(accentClass(null)).toBe("");
  });

  it("follows a custom prefix", () => {
    setPrefix("ui");
    expect(classes.btn({ color: "blue", size: "sm" })).toBe("ui-btn ui-btn--sm ui-blue");
    expect(classes.fieldInput()).toBe("ui-field__input");
    expect(classes.accordion()).toBe("ui-accordion");
  });
});

describe("class builders", () => {
  const parts: Partial<Record<TBuilder, string>> = {
    fieldBox: "eo-field__box",
    fieldInput: "eo-field__input",
    fieldLabel: "eo-field__label",
    fieldHint: "eo-field__hint",
    fieldError: "eo-field__error",
    alertTitle: "eo-alert__title",
    cardMedia: "eo-card__media",
    cardHeader: "eo-card__header",
    cardBody: "eo-card__body",
    cardFooter: "eo-card__footer",
    landlegTitle: "eo-landleg__title",
    landlegSubtitle: "eo-landleg__subtitle",
    landlegActions: "eo-landleg__actions",
    dialogHeader: "eo-dialog__header",
    dialogTitle: "eo-dialog__title",
    dialogClose: "eo-dialog__close",
    dialogBody: "eo-dialog__body",
    dialogFooter: "eo-dialog__footer",
    disclosureBody: "eo-disclosure__body",
    tabsList: "eo-tabs__list",
    tabsTab: "eo-tabs__tab",
    tabsPanel: "eo-tabs__panel",
  };

  // Every option of every component, with the modifier it stands for.
  const modifiers: Partial<Record<TBuilder, [options: object, modifier: string][]>> = {
    btn: [
      [{ variant: "invert" }, "invert"],
      [{ variant: "ghost" }, "ghost"],
      [{ variant: "flat" }, "flat"],
      [{ size: "sm" }, "sm"],
      [{ size: "lg" }, "lg"],
      [{ block: true }, "block"],
      [{ icon: true }, "icon"],
    ],
    piano: [[{ vertical: true }, "vertical"], [{ block: true }, "block"]],
    cig: [[{ variant: "invert" }, "invert"], [{ round: true }, "round"], [{ size: "sm" }, "sm"], [{ size: "lg" }, "lg"]],
    field: [[{ block: true }, "block"], [{ invalid: true }, "invalid"]],
    check: [[{ size: "sm" }, "sm"], [{ size: "lg" }, "lg"]],
    checkbox: [],
    radio: [],
    switch: [],
    range: [],
    select: [[{ size: "sm" }, "sm"], [{ size: "lg" }, "lg"], [{ block: true }, "block"]],
    file: [],
    alert: [[{ variant: "solid" }, "solid"]],
    card: [],
    landleg: [
      [{ size: "sm" }, "sm"],
      [{ size: "lg" }, "lg"],
      [{ size: "full" }, "full"],
      [{ gradient: "linear" }, "linear"],
      [{ gradient: "radial" }, "radial"],
      [{ align: "start" }, "start"],
    ],
    dialog: [[{ size: "sm" }, "sm"], [{ size: "lg" }, "lg"]],
    disclosure: [],
    accordion: [],
    tabs: [[{ vertical: true }, "vertical"], [{ fill: true }, "fill"]],
    progress: [],
    spinner: [[{ size: "sm" }, "sm"], [{ size: "lg" }, "lg"]],
  };

  const components = Object.keys(modifiers) as TBuilder[];
  const colored = components.filter(name => name !== "check" && name !== "accordion");

  it("covers every builder", () => {
    expect([...Object.keys(parts), ...components].sort()).toEqual(Object.keys(classes).sort());
  });

  it.each(Object.entries(parts))("%s() is %s", (name, expected) => {
    expect(build(name as TBuilder)).toBe(expected);
  });

  it.each(components)("%s() is the bare component", (name) => {
    expect(build(name)).toBe(`eo-${name}`);
    expect(build(name, { size: "md", variant: "none", align: "center" })).toBe(`eo-${name}`);
  });

  it.each(colored)("%s() takes a palette color", (name) => {
    expect(build(name, { color: "blue" })).toBe(`eo-${name} eo-blue`);
  });

  it.each(components.flatMap(name => modifiers[name]!.map(([options, modifier]) => ({ name, options, modifier }))))(
    "$name($options) adds only --$modifier",
    ({ name, options, modifier }) => {
      expect(build(name, options)).toBe(`eo-${name} eo-${name}--${modifier}`);
    },
  );
});
