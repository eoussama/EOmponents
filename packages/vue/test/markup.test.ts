import type { Component, VNode } from "vue";
import type { TMarkup } from "../../core/test/markup.fixture";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import { describeMarkup, MARKUP } from "../../core/test/markup.fixture";
import {
  EoAccordion,
  EoAlert,
  EoButton,
  EoCard,
  EoCheckbox,
  EoCig,
  EoDialog,
  EoDisclosure,
  EoField,
  EoFileInput,
  EoLandleg,
  EoPiano,
  EoProgress,
  EoRadio,
  EoRange,
  EoSelect,
  EoSpinner,
  EoSwitch,
  EoTab,
  EoTabList,
  EoTabPanel,
  EoTabs,
} from "../src";



const text = (): string => "Text";
const option = (): VNode => h("option", "Text");
const tabs = (): VNode[] => [h(EoTabList, () => h(EoTab, text)), h(EoTabPanel, text)];

const views: Record<TMarkup, () => VNode> = {
  "accordion": () => h(EoAccordion, text),

  "alert": () => h(EoAlert, text),
  "alert, in full": () => h(EoAlert, { color: "danger", variant: "solid", title: "Title" }, text),

  "button": () => h(EoButton, text),
  "button, in full": () => h(EoButton, { color: "blue", variant: "invert", size: "lg", block: true, icon: true, type: "submit" }, text),
  "button, loading": () => h(EoButton, { loading: true }, text),

  "card": () => h(EoCard, text),
  "card, titled": () => h(EoCard, { title: "Title" }, text),
  "card, in full": () => h(EoCard, { color: "blue", title: "Title", level: 4 }, { default: text, footer: () => "Footer" }),

  "checkbox": () => h(EoCheckbox, text),
  "checkbox, in full": () => h(EoCheckbox, { color: "blue", size: "lg" }, text),

  "cig": () => h(EoCig, text),
  "cig, in full": () => h(EoCig, { color: "green", variant: "invert", size: "sm", round: true }, text),

  "dialog": () => h(EoDialog, text),
  "dialog, in full": () => h(EoDialog, { color: "red", size: "lg", title: "Title", closeLabel: "Dismiss" }, { default: text, footer: () => "Footer" }),
  "dialog, without a close button": () => h(EoDialog, { title: "Title", closeLabel: "" }, text),
  "dialog, without a header": () => h(EoDialog, { closeLabel: "" }, text),

  "disclosure": () => h(EoDisclosure, { summary: "Title" }, text),
  "disclosure, in full": () => h(EoDisclosure, { summary: "Title", color: "violet", name: "group", open: true }, text),

  "field": () => h(EoField, { label: "Label" }),
  "field, with a hint": () => h(EoField, { label: "Label", hint: "Hint", color: "blue", block: true, id: "mine", placeholder: "Placeholder" }),
  "field, with an error": () => h(EoField, { label: "Label", hint: "Hint", error: "Error" }),
  "field, as a textarea": () => h(EoField, { label: "Label", as: "textarea", rows: 4 }),
  "field, as a select": () => h(EoField, { label: "Label", as: "select" }, option),

  "file input": () => h(EoFileInput),
  "file input, in full": () => h(EoFileInput, { color: "violet" }),

  "landleg": () => h(EoLandleg, text),
  "landleg, titled": () => h(EoLandleg, { title: "Title" }, text),
  "landleg, in full": () => h(
    EoLandleg,
    { color: "dark", size: "full", gradient: "radial", align: "start", level: 2, title: "Title", subtitle: "Subtitle" },
    { default: text, actions: () => "Actions" },
  ),

  "piano": () => h(EoPiano, text),
  "piano, in full": () => h(EoPiano, { color: "blue", vertical: true, block: true }, text),

  "progress": () => h(EoProgress),
  "progress, in full": () => h(EoProgress, { color: "green", value: 3, max: 10 }),

  "radio": () => h(EoRadio, { value: "pro" }, text),
  "radio, in full": () => h(EoRadio, { value: "pro", color: "blue", size: "lg" }, text),

  "range": () => h(EoRange),
  "range, in full": () => h(EoRange, { color: "orange", min: 0, max: 200 }),

  "select": () => h(EoSelect, option),
  "select, in full": () => h(EoSelect, { color: "blue", size: "sm", block: true }, option),

  "spinner": () => h(EoSpinner),
  "spinner, in full": () => h(EoSpinner, { color: "blue", size: "lg", label: "Saving" }),

  "switch": () => h(EoSwitch, text),
  "switch, in full": () => h(EoSwitch, { color: "green", size: "lg" }, text),

  "tabs": () => h(EoTabs, tabs),
  "tabs, in full": () => h(EoTabs, { color: "blue", vertical: true, fill: true }, tabs),
};

describe("markup", () => {
  it.each(Object.keys(MARKUP) as TMarkup[])("is the shared one: %s", (name) => {
    const { element } = mount(defineComponent(() => views[name]));

    expect(describeMarkup(element.parentNode!)).toBe(describeMarkup(MARKUP[name]));
  });

  it.each<[TMarkup, Component, object, Record<string, () => string>]>([
    ["alert, in full", EoAlert, { color: "danger", variant: "solid" }, { title: () => "Title" }],
    ["card, in full", EoCard, { color: "blue", level: 4 }, { header: () => "Title", footer: () => "Footer" }],
    ["dialog, in full", EoDialog, { color: "red", size: "lg", closeLabel: "Dismiss" }, { title: () => "Title", footer: () => "Footer" }],
    ["dialog, without a close button", EoDialog, { closeLabel: "" }, { title: () => "Title" }],
    ["disclosure", EoDisclosure, {}, { summary: () => "Title" }],
    [
      "landleg, in full",
      EoLandleg,
      { color: "dark", size: "full", gradient: "radial", align: "start", level: 2 },
      { title: () => "Title", subtitle: () => "Subtitle", actions: () => "Actions" },
    ],
  ])("is the same with slots for props: %s", (name, component, props, slots) => {
    const { element } = mount(defineComponent(() => () => h(component, props, { default: text, ...slots })));

    expect(describeMarkup(element.parentNode!)).toBe(describeMarkup(MARKUP[name]));
  });
});

describe("attributes", () => {
  const attributes = { "class": "mine", "style": "margin: 4px", "data-test": "x" };
  const components: Record<string, [component: Component, name: string]> = {
    EoAccordion: [EoAccordion, "accordion"],
    EoAlert: [EoAlert, "alert"],
    EoButton: [EoButton, "btn"],
    EoCard: [EoCard, "card"],
    EoCig: [EoCig, "cig"],
    EoDialog: [EoDialog, "dialog"],
    EoDisclosure: [EoDisclosure, "disclosure"],
    EoFileInput: [EoFileInput, "file"],
    EoLandleg: [EoLandleg, "landleg"],
    EoPiano: [EoPiano, "piano"],
    EoProgress: [EoProgress, "progress"],
    EoRange: [EoRange, "range"],
    EoSelect: [EoSelect, "select"],
    EoSpinner: [EoSpinner, "spinner"],
    EoTab: [EoTab, "tabs__tab"],
    EoTabList: [EoTabList, "tabs__list"],
    EoTabPanel: [EoTabPanel, "tabs__panel"],
    EoTabs: [EoTabs, "tabs"],
  };
  const controls: Record<string, [component: Component, name: string, props: object]> = {
    EoCheckbox: [EoCheckbox, "checkbox", {}],
    EoField: [EoField, "field__input", { label: "Label" }],
    EoRadio: [EoRadio, "radio", { value: "pro" }],
    EoSwitch: [EoSwitch, "switch", {}],
  };
  const colored = Object.keys(components).filter(name => !/^Eo(?:Accordion|Tab(?!s))/.test(name));

  it.each(Object.keys(components))("of %s go to its element, next to its own", (name) => {
    const [component, block] = components[name]!;
    const element = mount(component, { attrs: attributes }).element as HTMLElement;

    expect(element.className).toBe(`eo-${block} mine`);
    expect(element.style.margin).toBe("4px");
    expect(element.dataset.test).toBe("x");
  });

  it.each(Object.keys(controls))("of %s go to the control inside", (name) => {
    const [component, block, props] = controls[name]!;
    const root = mount(component, { props, attrs: attributes }).element as HTMLElement;
    const control = root.querySelector<HTMLElement>("input")!;

    expect(root.className).toBe(name === "EoField" ? "eo-field" : "eo-check");
    expect(root.dataset.test).toBeUndefined();
    expect(root.style.margin).toBe("");
    expect([...control.classList].sort()).toEqual([`eo-${block}`, "mine"]);
    expect(control.style.margin).toBe("4px");
    expect(control.dataset.test).toBe("x");
  });

  it.each([...colored, ...Object.keys(controls)])("of %s come with an accent for any CSS color", (name) => {
    const [component, block, props] = components[name] ?? controls[name]!;
    const root = mount(component, { props: { ...props, color: "#0d9488" } as object, attrs: { style: "margin: 4px" } }).element as HTMLElement;
    const element = name in controls && name !== "EoField" ? root.querySelector("input")! : root;

    expect(element.className).toBe(name === "EoField" ? "eo-field" : `eo-${block}`);
    expect(element.style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(element.style.getPropertyValue("--eo-on-accent")).toMatch(/^oklch\(0\.14 /);
  });
});
