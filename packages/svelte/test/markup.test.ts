import type { TMarkup } from "../../core/test/markup.fixture";
import { cleanup, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import { describeMarkup, MARKUP } from "../../core/test/markup.fixture";
import {
  Accordion,
  Alert,
  Button,
  Card,
  Checkbox,
  Cig,
  Dialog,
  Disclosure,
  Field,
  FileInput,
  Landleg,
  Piano,
  Progress,
  Radio,
  Range,
  Select,
  Spinner,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
} from "../src/lib/index.js";
import { actions, footer, option, tabs, text, title } from "./fixtures/Snippets.svelte";



// Each component has props of its own, and the tables below hold them all.
type TAny = Parameters<typeof render>[0];

const children = text;

const views: Record<TMarkup, [component: TAny, props: object]> = {
  "accordion": [Accordion, { children }],

  "alert": [Alert, { children }],
  "alert, in full": [Alert, { color: "danger", variant: "solid", title: "Title", children }],

  "button": [Button, { children }],
  "button, in full": [Button, { color: "blue", variant: "invert", size: "lg", block: true, icon: true, type: "submit", children }],
  "button, loading": [Button, { loading: true, children }],

  "card": [Card, { children }],
  "card, titled": [Card, { title: "Title", children }],
  "card, in full": [Card, { color: "blue", title: "Title", level: 4, footer, children }],

  "checkbox": [Checkbox, { children }],
  "checkbox, in full": [Checkbox, { color: "blue", size: "lg", children }],

  "cig": [Cig, { children }],
  "cig, in full": [Cig, { color: "green", variant: "invert", size: "sm", round: true, children }],

  "dialog": [Dialog, { children }],
  "dialog, in full": [Dialog, { color: "red", size: "lg", title: "Title", closeLabel: "Dismiss", footer, children }],
  "dialog, without a close button": [Dialog, { title: "Title", closeLabel: null, children }],
  "dialog, without a header": [Dialog, { closeLabel: "", children }],

  "disclosure": [Disclosure, { summary: "Title", children }],
  "disclosure, in full": [Disclosure, { summary: "Title", color: "violet", name: "group", open: true, children }],

  "field": [Field, { label: "Label" }],
  "field, with a hint": [Field, { label: "Label", hint: "Hint", color: "blue", block: true, id: "mine", placeholder: "Placeholder" }],
  "field, with an error": [Field, { label: "Label", hint: "Hint", error: "Error" }],
  "field, as a textarea": [Field, { label: "Label", as: "textarea", rows: 4 }],
  "field, as a select": [Field, { label: "Label", as: "select", children: option }],

  "file input": [FileInput, {}],
  "file input, in full": [FileInput, { color: "violet" }],

  "landleg": [Landleg, { children }],
  "landleg, titled": [Landleg, { title: "Title", children }],
  "landleg, in full": [
    Landleg,
    { color: "dark", size: "full", gradient: "radial", align: "start", level: 2, title: "Title", subtitle: "Subtitle", actions, children },
  ],

  "piano": [Piano, { children }],
  "piano, in full": [Piano, { color: "blue", vertical: true, block: true, children }],

  "progress": [Progress, {}],
  "progress, in full": [Progress, { color: "green", value: 3, max: 10 }],

  "radio": [Radio, { value: "pro", children }],
  "radio, in full": [Radio, { value: "pro", color: "blue", size: "lg", children }],

  "range": [Range, {}],
  "range, in full": [Range, { color: "orange", min: 0, max: 200 }],

  "select": [Select, { children: option }],
  "select, in full": [Select, { color: "blue", size: "sm", block: true, children: option }],

  "spinner": [Spinner, {}],
  "spinner, in full": [Spinner, { color: "blue", size: "lg", label: "Saving" }],

  "switch": [Switch, { children }],
  "switch, in full": [Switch, { color: "green", size: "lg", children }],

  "tabs": [Tabs, { children: tabs }],
  "tabs, in full": [Tabs, { color: "blue", vertical: true, fill: true, children: tabs }],
};

afterEach(cleanup);

describe("markup", () => {
  it.each(Object.keys(MARKUP) as TMarkup[])("is the shared one: %s", (name) => {
    expect(describeMarkup(render(...views[name]).container)).toBe(describeMarkup(MARKUP[name]));
  });

  it.each<[TMarkup, TAny, object]>([
    ["card, in full", Card, { color: "blue", level: 4, header: title, footer, children }],
    ["disclosure", Disclosure, { summary: title, children }],
  ])("is the same with snippets for text: %s", (name, component, props) => {
    expect(describeMarkup(render(component, props).container)).toBe(describeMarkup(MARKUP[name]));
  });
});

describe("attributes", () => {
  const attributes = { "class": "mine", "style": "margin: 4px", "data-test": "x" };
  const components: Record<string, [component: TAny, name: string, props?: object]> = {
    Accordion: [Accordion, "accordion"],
    Alert: [Alert, "alert"],
    Button: [Button, "btn"],
    Card: [Card, "card"],
    Cig: [Cig, "cig"],
    Dialog: [Dialog, "dialog"],
    Disclosure: [Disclosure, "disclosure", { summary: "Title" }],
    FileInput: [FileInput, "file"],
    Landleg: [Landleg, "landleg"],
    Piano: [Piano, "piano"],
    Progress: [Progress, "progress"],
    Range: [Range, "range"],
    Select: [Select, "select"],
    Spinner: [Spinner, "spinner"],
    Tab: [Tab, "tabs__tab"],
    TabList: [TabList, "tabs__list"],
    TabPanel: [TabPanel, "tabs__panel"],
    Tabs: [Tabs, "tabs"],
  };
  const choices: Record<string, [component: TAny, name: string]> = {
    Checkbox: [Checkbox, "checkbox"],
    Radio: [Radio, "radio"],
    Switch: [Switch, "switch"],
  };
  const colored = Object.keys(components).filter(name => !/^(?:Accordion|Tab(?!s))/.test(name));

  it.each(Object.keys(components))("of %s go to its element, next to its own", (name) => {
    const [component, block, props] = components[name]!;
    const element = render(component, { ...props, ...attributes }).container.firstElementChild as HTMLElement;

    expect(element.className).toBe(`eo-${block} mine`);
    expect(element.style.margin).toBe("4px");
    expect(element.dataset.test).toBe("x");
  });

  it.each(colored)("of %s come with an accent for any CSS color", (name) => {
    const [component, block, props] = components[name]!;
    const { container } = render(component, { ...props, color: "#0d9488", style: "margin: 4px" });
    const { className, style } = container.firstElementChild as HTMLElement;

    expect(className).toBe(`eo-${block}`);
    expect(style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(style.getPropertyValue("--eo-on-accent")).toMatch(/^oklch\(0\.14 /);
    expect(style.margin).toBe("4px");
  });

  it.each(Object.keys(choices))("of %s go to the control, the class and the style around it", (name) => {
    const [component, block] = choices[name]!;
    const { container } = render(component, { value: "pro", color: "#0d9488", ...attributes });
    const label = container.firstElementChild as HTMLElement;
    const input = label.querySelector("input")!;

    expect(label.className).toBe("eo-check mine");
    expect(label.style.margin).toBe("4px");
    expect(label.dataset.test).toBeUndefined();
    expect(input.className).toBe(`eo-${block}`);
    expect(input.style.margin).toBe("");
    expect(input.style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(input.dataset.test).toBe("x");
  });

  it("of a field go to the control, the class and the style around it", () => {
    const { container } = render(Field, { "label": "Label", "color": "#0d9488", ...attributes, "aria-describedby": "note", "aria-invalid": "true" } as object as { label: string });
    const field = container.firstElementChild as HTMLElement;
    const input = field.querySelector("input")!;

    expect(field.className).toBe("eo-field mine");
    expect(field.style.margin).toBe("4px");
    expect(field.style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(input.className).toBe("eo-field__input");
    expect(input.dataset.test).toBe("x");
    expect(input.getAttribute("aria-describedby")).toBe("note");
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });
});
