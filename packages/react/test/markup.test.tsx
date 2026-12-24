import type { ComponentType, ReactElement, ReactNode } from "react";
import type { TMarkup } from "../../core/test/markup.fixture";
import { cleanup, render } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { describeMarkup, MARKUP } from "../../core/test/markup.fixture";
import {
  Accordion,
  Alert,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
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
} from "../src";



function ignore(): void {}

const views: Record<TMarkup, ReactElement> = {
  "accordion": <Accordion>Text</Accordion>,

  "alert": <Alert>Text</Alert>,
  "alert, in full": <Alert color="danger" variant="solid" title="Title">Text</Alert>,

  "button": <Button>Text</Button>,
  "button, in full": <Button color="blue" variant="invert" size="lg" block icon type="submit">Text</Button>,
  "button, loading": <Button loading>Text</Button>,

  "card": <Card><CardBody>Text</CardBody></Card>,
  "card, titled": (
    <Card>
      <CardHeader>Title</CardHeader>
      <CardBody>Text</CardBody>
    </Card>
  ),
  "card, in full": (
    <Card color="blue">
      <CardHeader level={4}>Title</CardHeader>
      <CardBody>Text</CardBody>
      <CardFooter>Footer</CardFooter>
    </Card>
  ),

  "checkbox": <Checkbox>Text</Checkbox>,
  "checkbox, in full": <Checkbox color="blue" size="lg">Text</Checkbox>,

  "cig": <Cig>Text</Cig>,
  "cig, in full": <Cig color="green" variant="invert" size="sm" round>Text</Cig>,

  "dialog": <Dialog open={false} onClose={ignore}>Text</Dialog>,
  "dialog, in full": <Dialog open={false} onClose={ignore} color="red" size="lg" title="Title" closeLabel="Dismiss" footer="Footer">Text</Dialog>,
  "dialog, without a close button": <Dialog open={false} onClose={ignore} title="Title" closeLabel={null}>Text</Dialog>,
  "dialog, without a header": <Dialog open={false} onClose={ignore} closeLabel="">Text</Dialog>,

  "disclosure": <Disclosure summary="Title">Text</Disclosure>,
  "disclosure, in full": <Disclosure summary="Title" color="violet" name="group" open>Text</Disclosure>,

  "field": <Field label="Label" />,
  "field, with a hint": <Field label="Label" hint="Hint" color="blue" block id="mine" placeholder="Placeholder" />,
  "field, with an error": <Field label="Label" hint="Hint" error="Error" />,
  "field, as a textarea": <Field label="Label" as="textarea" rows={4} />,
  "field, as a select": <Field label="Label" as="select"><option>Text</option></Field>,

  "file input": <FileInput />,
  "file input, in full": <FileInput color="violet" />,

  "landleg": <Landleg>Text</Landleg>,
  "landleg, titled": <Landleg title="Title">Text</Landleg>,
  "landleg, in full": <Landleg color="dark" size="full" gradient="radial" align="start" level={2} title="Title" subtitle="Subtitle" actions="Actions">Text</Landleg>,

  "piano": <Piano>Text</Piano>,
  "piano, in full": <Piano color="blue" vertical block>Text</Piano>,

  "progress": <Progress />,
  "progress, in full": <Progress color="green" value={3} max={10} />,

  "radio": <Radio value="pro">Text</Radio>,
  "radio, in full": <Radio value="pro" color="blue" size="lg">Text</Radio>,

  "range": <Range />,
  "range, in full": <Range color="orange" min={0} max={200} />,

  "select": <Select><option>Text</option></Select>,
  "select, in full": <Select color="blue" size="sm" block><option>Text</option></Select>,

  "spinner": <Spinner />,
  "spinner, in full": <Spinner color="blue" size="lg" label="Saving" />,

  "switch": <Switch>Text</Switch>,
  "switch, in full": <Switch color="green" size="lg">Text</Switch>,

  "tabs": (
    <Tabs>
      <TabList><Tab>Text</Tab></TabList>
      <TabPanel>Text</TabPanel>
    </Tabs>
  ),
  "tabs, in full": (
    <Tabs color="blue" vertical fill>
      <TabList><Tab>Text</Tab></TabList>
      <TabPanel>Text</TabPanel>
    </Tabs>
  ),
};

afterEach(cleanup);

describe("markup", () => {
  it.each(Object.keys(MARKUP) as TMarkup[])("is the shared one: %s", (name) => {
    expect(describeMarkup(render(views[name]).container)).toBe(describeMarkup(MARKUP[name]));
  });
});

describe("attributes", () => {
  type TAny = ComponentType<Record<string, unknown> & { children?: ReactNode }>;

  const dialog = { open: false, onClose: ignore };
  const components: Record<string, [component: unknown, name: string, props?: object]> = {
    Accordion: [Accordion, "accordion"],
    Alert: [Alert, "alert"],
    Button: [Button, "btn"],
    Card: [Card, "card"],
    CardBody: [CardBody, "card__body"],
    CardFooter: [CardFooter, "card__footer"],
    CardHeader: [CardHeader, "card__header"],
    Checkbox: [Checkbox, "checkbox"],
    Cig: [Cig, "cig"],
    Dialog: [Dialog, "dialog", dialog],
    Disclosure: [Disclosure, "disclosure", { summary: "Title" }],
    FileInput: [FileInput, "file"],
    Landleg: [Landleg, "landleg"],
    Piano: [Piano, "piano"],
    Progress: [Progress, "progress"],
    Radio: [Radio, "radio"],
    Range: [Range, "range"],
    Select: [Select, "select"],
    Spinner: [Spinner, "spinner"],
    Switch: [Switch, "switch"],
    Tab: [Tab, "tabs__tab"],
    TabList: [TabList, "tabs__list"],
    TabPanel: [TabPanel, "tabs__panel"],
    Tabs: [Tabs, "tabs"],
  };
  const colored = Object.keys(components).filter(name => !/^(?:Accordion|Card.|Tab(?!s))/.test(name));

  it.each(Object.keys(components))("of %s go to its element, next to its own, and so does the ref", (name) => {
    const [component, block, props] = components[name]!;
    const Component = component as TAny;
    const ref = createRef<HTMLElement>();
    const { container } = render(<Component {...props} ref={ref} className="mine" style={{ margin: 4 }} data-test="x" />);
    const element = container.firstElementChild as HTMLElement;

    expect(ref.current).toBe(element);
    expect(element.className).toBe(`eo-${block} mine`);
    expect(element.style.margin).toBe("4px");
    expect(element.dataset.test).toBe("x");
  });

  it.each(colored)("of %s come with an accent for any CSS color", (name) => {
    const [component, block, props] = components[name]!;
    const Component = component as TAny;
    const { container } = render(<Component {...props} color="#0d9488" style={{ margin: 4 }} />);
    const { className, style } = container.firstElementChild as HTMLElement;

    expect(className).toBe(`eo-${block}`);
    expect(style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(style.getPropertyValue("--eo-on-accent")).toMatch(/^oklch\(0\.14 /);
    expect(style.margin).toBe("4px");
  });

  it.each([Checkbox, Radio, Switch])("of a labeled choice go to the control, the class and the style around it", (Choice) => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(<Choice ref={ref} color="#0d9488" className="mine" style={{ margin: 4 }} data-test="x">Text</Choice>);
    const label = container.firstElementChild as HTMLElement;
    const input = label.firstElementChild as HTMLInputElement;

    expect(ref.current).toBe(input);
    expect(label.className).toBe("eo-check mine");
    expect(label.style.margin).toBe("4px");
    expect(label.dataset.test).toBeUndefined();
    expect(input.className).not.toContain("mine");
    expect(input.style.margin).toBe("");
    expect(input.style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(input.dataset.test).toBe("x");
  });

  it("of a field go to the control, the class and the style around it", () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(<Field label="Label" ref={ref} color="#0d9488" className="mine" style={{ margin: 4 }} data-test="x" />);
    const field = container.firstElementChild as HTMLElement;
    const input = field.querySelector("input")!;

    expect(ref.current).toBe(input);
    expect(field.className).toBe("eo-field mine");
    expect(field.style.margin).toBe("4px");
    expect(field.style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(input.className).toBe("eo-field__input");
    expect(input.dataset.test).toBe("x");
  });
});
