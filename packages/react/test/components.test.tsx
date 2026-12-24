import type { FormEvent } from "react";
import type { IUseTheme } from "../src";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRef, StrictMode, useState } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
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
  Landleg,
  Piano,
  Progress,
  Radio,
  Range,
  Select,
  setTheme,
  Spinner,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  useTheme,
} from "../src";



afterEach(cleanup);

describe("button", () => {
  it("renders classes, defaults to type=\"button\" and forwards props", () => {
    const onClick = vi.fn();

    render(
      <Button color="blue" size="lg" variant="invert" className="mine" onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });

    expect(button.className).toBe("eo-btn eo-btn--invert eo-btn--lg eo-blue mine");
    expect(button.getAttribute("type")).toBe("button");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("applies arbitrary colors inline and exposes the loading state", () => {
    render(
      <Button color="#0d9488" loading style={{ margin: 4 }}>
        Go
      </Button>,
    );
    const button = screen.getByRole("button");

    expect(button.className).toBe("eo-btn");
    expect(button.style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(button.style.getPropertyValue("--eo-on-accent")).toMatch(/^oklch\(0\.14 /);
    expect(button.style.margin).toBe("4px");
    expect(button.getAttribute("aria-busy")).toBe("true");
  });

  it("ignores clicks while loading, and keeps the focus", () => {
    const onClick = vi.fn();
    const onParent = vi.fn();
    const view = (loading: boolean) => <div onClick={onParent}><Button loading={loading} onClick={onClick}>Save</Button></div>;
    const { rerender } = render(view(true));
    const button = screen.getByRole("button");

    button.focus();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
    expect(onParent).not.toHaveBeenCalled();
    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect(document.activeElement).toBe(button);

    rerender(view(false));
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
    expect(button.hasAttribute("aria-disabled")).toBe(false);
  });

  it("hands the capture phase of a click to its user, but not while loading", () => {
    const onClickCapture = vi.fn();
    const { rerender } = render(<Button onClickCapture={onClickCapture}>Save</Button>);

    fireEvent.click(screen.getByRole("button"));
    expect(onClickCapture).toHaveBeenCalledOnce();
    rerender(<Button loading onClickCapture={onClickCapture}>Save</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(onClickCapture).toHaveBeenCalledOnce();
  });

  it("groups into a piano", () => {
    render(
      <Piano color="blue" vertical aria-label="Zoom">
        <Button>+</Button>
        <Button color="red">−</Button>
      </Piano>,
    );
    const group = screen.getByRole("group", { name: "Zoom" });

    expect(group.className).toBe("eo-piano eo-piano--vertical eo-blue");
    expect(group.children).toHaveLength(2);
  });
});

describe("field", () => {
  it("links the label, hint and control", () => {
    render(<Field label="Email" hint="We never share it." type="email" color="blue" />);
    const input = screen.getByLabelText("Email");

    expect(input.className).toBe("eo-field__input");
    expect(input.getAttribute("placeholder")).toBe(" ");
    expect(input.getAttribute("type")).toBe("email");
    expect(document.getElementById(input.getAttribute("aria-describedby")!)?.textContent).toBe(
      "We never share it.",
    );
    expect(input.closest(".eo-field")!.className).toBe("eo-field eo-blue");
  });

  it("marks the control invalid when there is an error", () => {
    render(<Field label="Name" hint="hint" error="Required" />);
    const input = screen.getByLabelText("Name");

    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("Required").className).toBe("eo-field__error");
    expect(screen.queryByText("hint")).toBeNull();
    expect(input.closest(".eo-field")!.classList.contains("eo-field--invalid")).toBe(true);
  });

  it("keeps the messages and the state its user gives it", () => {
    render(
      <>
        <p id="note">Note</p>
        <Field label="Alone" aria-describedby="note" aria-invalid="true" />
        <Field label="Both" aria-describedby="note" hint="Hint" />
        <Field label="Neither" aria-invalid="false" error="Error" />
      </>,
    );

    expect(screen.getByLabelText("Alone").getAttribute("aria-describedby")).toBe("note");
    expect(screen.getByLabelText("Alone").getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByLabelText("Both").getAttribute("aria-describedby")).toBe(`note ${screen.getByLabelText("Both").id}-message`);
    expect(screen.getByLabelText("Neither").getAttribute("aria-invalid")).toBe("true");
  });

  it("renders a textarea or a select", () => {
    render(
      <>
        <Field label="Bio" as="textarea" rows={4} />
        <Field label="Country" as="select" defaultValue="jp">
          <option value="ma">Morocco</option>
          <option value="jp">Japan</option>
        </Field>
      </>,
    );
    expect(screen.getByLabelText("Bio").tagName).toBe("TEXTAREA");
    const select = screen.getByLabelText<HTMLSelectElement>("Country");

    expect(select.tagName).toBe("SELECT");
    expect(select.value).toBe("jp");
    expect(select.hasAttribute("placeholder")).toBe(false);
  });

  it("has options in a select only", () => {
    render(<Field label="Name"><option>One</option></Field>);
    expect(screen.getByLabelText("Name").children).toHaveLength(0);
  });
});

describe("choices", () => {
  it("renders labeled checkbox, radio and switch", () => {
    render(
      <>
        <Checkbox color="blue" size="lg" defaultChecked>
          Remember me
        </Checkbox>
        <Radio name="plan" value="pro">
          Pro
        </Radio>
        <Switch color="green">Wi-Fi</Switch>
      </>,
    );

    const checkbox = screen.getByRole<HTMLInputElement>("checkbox", { name: "Remember me" });

    expect(checkbox.className).toBe("eo-checkbox eo-blue");
    expect(checkbox.checked).toBe(true);
    expect(checkbox.parentElement!.className).toBe("eo-check eo-check--lg");
    expect(screen.getByRole("radio", { name: "Pro" }).className).toBe("eo-radio");
    expect(screen.getByRole("switch", { name: "Wi-Fi" }).className).toBe("eo-switch eo-green");
  });

  it("reflects the indeterminate state and renders bare without children", () => {
    const { rerender } = render(<Checkbox indeterminate aria-label="All" className="x" />);
    const checkbox = screen.getByRole<HTMLInputElement>("checkbox", { name: "All" });

    expect(checkbox.indeterminate).toBe(true);
    expect(checkbox.parentElement).toBe(document.body.firstElementChild);
    expect(checkbox.className).toBe("eo-checkbox x");

    rerender(<Checkbox aria-label="All" className="x" />);
    expect(checkbox.indeterminate).toBe(false);
  });

  it("have a name in the developer tools", () => {
    expect([Checkbox, Radio, Switch].map(({ displayName }) => displayName)).toEqual(["Checkbox", "Radio", "Switch"]);
  });

  it("fills the range as the thumb moves, before its user hears about it", () => {
    const onInput = vi.fn((event: FormEvent<HTMLInputElement>) => event.currentTarget.style.getPropertyValue("--eo-range-fill"));
    const { rerender } = render(<Range defaultValue={20} onInput={onInput} />);
    const range = screen.getByRole<HTMLInputElement>("slider");

    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("20%");
    fireEvent.input(range, { target: { value: "60" } });
    expect(onInput).toHaveReturnedWith("60%");

    rerender(<Range defaultValue={20} />);
    fireEvent.input(range, { target: { value: "80" } });
    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("80%");
  });

  it("keeps the range fill in sync", () => {
    function Volume() {
      const [value, setValue] = useState(20);

      return (
        <>
          <Range aria-label="Volume" min={0} max={200} value={value} onChange={e => setValue(+e.target.value)} />
          <button onClick={() => setValue(150)}>loud</button>
        </>
      );
    }
    render(<Volume />);
    const range = screen.getByRole<HTMLInputElement>("slider");

    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("10%");
    fireEvent.click(screen.getByText("loud"));
    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("75%");
  });

  it("renders a select", () => {
    render(
      <Select aria-label="Fruit" size="sm" block>
        <option>Fig</option>
      </Select>,
    );
    expect(screen.getByRole("combobox").className).toBe("eo-select eo-select--sm eo-select--block");
  });
});

describe("surfaces", () => {
  it("renders alert, card, landleg, cig, progress and spinner", () => {
    render(
      <>
        <Alert color="danger" title="Failed" role="alert">
          Try again.
        </Alert>
        <Card color="blue" data-testid="card">
          <CardHeader>Title</CardHeader>
          <CardBody>Body</CardBody>
          <CardFooter>Footer</CardFooter>
        </Card>
        <Landleg color="dark" gradient="radial" size="sm" title="Hello" subtitle="World" actions={<Button>Go</Button>} />
        <Cig color="green" round>
          new
        </Cig>
        <Progress color="green" value={3} max={10} aria-label="Upload" />
        <Spinner size="lg" />
      </>,
    );

    const alert = screen.getByRole("alert");

    expect(alert.className).toBe("eo-alert eo-danger");
    expect(alert.querySelector(".eo-alert__title")!.textContent).toBe("Failed");
    expect(screen.getByTestId("card").className).toBe("eo-card eo-blue");
    expect(screen.getByText("Footer").className).toBe("eo-card__footer");
    expect(screen.getByRole("banner").className).toBe("eo-landleg eo-landleg--sm eo-landleg--radial eo-dark");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Hello");
    expect(screen.getByText("new").className).toBe("eo-cig eo-cig--round eo-green");
    expect(screen.getByRole("progressbar", { name: "Upload" }).className).toBe("eo-progress eo-green");
    expect(screen.getByRole("status", { name: "Loading" }).className).toBe("eo-spinner eo-spinner--lg");
  });
});

describe("headings", () => {
  it("follow the outline of the page", () => {
    render(
      <>
        <Landleg level={2} title="Banner" />
        <Card><CardHeader level={4}>Card</CardHeader></Card>
      </>,
    );
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Banner");
    expect(screen.getByRole("heading", { level: 4 }).textContent).toBe("Card");
  });
});

describe("dialog", () => {
  function Example({ onClose = () => {} }: { onClose?: (value: string) => void }) {
    const [open, setOpen] = useState(false);

    return (
      <>
        <button onClick={() => setOpen(true)}>open</button>
        <Dialog
          open={open}
          title="Delete?"
          color="red"
          footer={<Button onClick={() => setOpen(false)}>Cancel</Button>}
          onClose={(value) => {
            setOpen(false);
            onClose(value);
          }}
        >
          Sure?
        </Dialog>
      </>
    );
  }

  it("opens as a modal, names itself and closes from the outside", () => {
    render(<Example />);
    const dialog = document.querySelector("dialog")!;

    expect(dialog.open).toBe(false);
    fireEvent.click(screen.getByText("open"));
    expect(dialog.open).toBe(true);
    expect(dialog.className).toBe("eo-dialog eo-red");
    expect(document.getElementById(dialog.getAttribute("aria-labelledby")!)?.textContent).toBe("Delete?");

    fireEvent.click(screen.getByText("Cancel"));
    expect(dialog.open).toBe(false);
  });

  it("reports closing through the close button", () => {
    const onClose = vi.fn();

    render(<Example onClose={onClose} />);
    fireEvent.click(screen.getByText("open"));
    fireEvent.click(screen.getByRole("button", { name: "Close", hidden: true }));

    expect(onClose).toHaveBeenCalledOnce();
    expect(document.querySelector("dialog")!.open).toBe(false);
  });

  it("is open from the start when asked to, and returns the value it is closed with", () => {
    const onClose = vi.fn();

    render(<Dialog open onClose={onClose}>Text</Dialog>);

    const dialog = document.querySelector("dialog")!;

    expect(dialog.open).toBe(true);
    act(() => dialog.close("saved"));
    expect(onClose).toHaveBeenCalledExactlyOnceWith("saved");
  });

  it("closes on a click on the backdrop only when asked to", () => {
    const onClick = vi.fn();
    const view = (dismissOnBackdrop?: boolean) => <Dialog open onClose={() => {}} onClick={onClick} dismissOnBackdrop={dismissOnBackdrop}>Text</Dialog>;
    const { rerender } = render(view());
    const dialog = document.querySelector("dialog")!;

    fireEvent.click(dialog, { clientX: 1 });
    expect(dialog.open).toBe(true);

    rerender(view(true));
    fireEvent.click(dialog);
    expect(dialog.open).toBe(true);
    fireEvent.click(dialog, { clientX: 1 });
    expect(dialog.open).toBe(false);
    expect(onClick).toHaveBeenCalledTimes(3);

    // Nobody has to listen.
    rerender(<Dialog open={false} onClose={() => {}}>Text</Dialog>);
    fireEvent.click(dialog);
  });
});

describe("disclosure", () => {
  it("renders details and reports toggling", () => {
    const onToggle = vi.fn();
    const { rerender } = render(
      <Disclosure summary="More" color="violet" name="faq" onToggle={onToggle}>
        Hidden
      </Disclosure>,
    );
    const details = document.querySelector("details")!;

    expect(details.className).toBe("eo-disclosure eo-violet");
    expect(details.getAttribute("name")).toBe("faq");
    expect(details.querySelector("summary")!.textContent).toBe("More");

    details.open = true;
    fireEvent(details, new Event("toggle"));
    expect(onToggle).toHaveBeenLastCalledWith(true);
    details.open = false;
    fireEvent(details, new Event("toggle"));
    expect(onToggle).toHaveBeenLastCalledWith(false);

    rerender(<Disclosure summary="More">Hidden</Disclosure>);
    fireEvent(details, new Event("toggle"));
    expect(onToggle).toHaveBeenCalledTimes(2);
  });
});

describe("tabs", () => {
  const tree = (props: Parameters<typeof Tabs>[0] = {}) => (
    <Tabs color="blue" {...props}>
      <TabList aria-label="Sections">
        <Tab>One</Tab>
        <Tab disabled>Two</Tab>
        <Tab>Three</Tab>
      </TabList>
      <TabPanel>First</TabPanel>
      <TabPanel>Second</TabPanel>
      <TabPanel>Third</TabPanel>
    </Tabs>
  );

  it("wires roles and shows the first panel", () => {
    render(tree());
    const [one, , three] = screen.getAllByRole("tab");

    expect(one!.getAttribute("aria-selected")).toBe("true");
    expect(three!.getAttribute("aria-selected")).toBe("false");
    expect(screen.getByRole("tabpanel").textContent).toBe("First");
    expect(screen.getByRole("tabpanel").getAttribute("aria-labelledby")).toBe(one!.id);
  });

  it("follows a change of activation", () => {
    const { rerender } = render(tree({ activation: "auto" }));
    const [one, , three] = screen.getAllByRole("tab");

    rerender(tree({ activation: "manual" }));
    fireEvent.keyDown(one!, { key: "ArrowRight" });
    expect(document.activeElement).toBe(three);
    expect(three!.getAttribute("aria-selected")).toBe("false");
  });

  it("changes on click and with the keyboard", () => {
    const onChange = vi.fn();

    render(tree({ onChange }));
    const [one, , three] = screen.getAllByRole("tab");

    fireEvent.click(three!);
    expect(onChange).toHaveBeenLastCalledWith(2);
    expect(screen.getByRole("tabpanel").textContent).toBe("Third");

    fireEvent.keyDown(three!, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith(0);
    expect(document.activeElement).toBe(one);
  });

  it("leaves the selection to itself when it is not controlled", async () => {
    const { rerender } = render(tree());

    await act(async () => fireEvent.click(screen.getAllByRole("tab")[2]!));
    expect(screen.getByRole("tabpanel").textContent).toBe("Third");
    rerender(tree({ color: "red" }));
    expect(screen.getByRole("tabpanel").textContent).toBe("Third");
  });


  it("works in strict mode, and lets go of the page when it leaves", () => {
    const onChange = vi.fn();
    const { container, unmount } = render(<StrictMode>{tree({ onChange })}</StrictMode>);
    const root = container.firstElementChild!;

    fireEvent.click(screen.getAllByRole("tab")[2]!);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(2);
    expect(root.hasAttribute("data-eo-tabs-root")).toBe(true);
    unmount();
    expect(root.hasAttribute("data-eo-tabs-root")).toBe(false);
  });


  it("respects defaultValue", () => {
    render(tree({ defaultValue: 2 }));
    expect(screen.getByRole("tabpanel").textContent).toBe("Third");
  });

  it("can be controlled, and snaps back when the parent refuses a change", async () => {
    const changed = vi.fn();
    const onChange = vi.fn();

    function Controlled({ locked }: { locked: boolean }) {
      const [value, setValue] = useState(2);

      return tree({
        value,
        onChange: (index) => {
          onChange(index);
          if (!locked) {
            setValue(index);
          }
        },
      });
    }

    const { unmount } = render(<Controlled locked={false} />);

    expect(screen.getByRole("tabpanel").textContent).toBe("Third");
    await act(async () => fireEvent.click(screen.getAllByRole("tab")[0]!));
    expect(screen.getByRole("tabpanel").textContent).toBe("First");
    unmount();

    onChange.mockClear();

    const { container } = render(<Controlled locked />);

    container.firstElementChild!.addEventListener("eo:change", changed);
    await act(async () => fireEvent.click(screen.getAllByRole("tab")[0]!));
    expect(screen.getByRole("tabpanel").textContent).toBe("Third");
    // Going back is not a change of its own.
    expect(onChange).toHaveBeenCalledExactlyOnceWith(0);
    expect(changed).toHaveBeenCalledOnce();
  });

  it("follows its parent without reporting it", () => {
    const onChange = vi.fn();
    const { rerender } = render(tree({ value: 0, onChange }));

    rerender(tree({ value: 2, onChange }));
    expect(screen.getByRole("tabpanel").textContent).toBe("Third");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("picks up tabs added later", () => {
    function Growing() {
      const [extra, setExtra] = useState(false);

      return (
        <>
          <button onClick={() => setExtra(true)}>add</button>
          <Tabs>
            <TabList>
              <Tab>One</Tab>
              {extra ? <Tab>Extra</Tab> : null}
            </TabList>
            <TabPanel>First</TabPanel>
            {extra ? <TabPanel>Bonus</TabPanel> : null}
          </Tabs>
        </>
      );
    }
    render(<Growing />);
    fireEvent.click(screen.getByText("add"));
    fireEvent.click(screen.getByRole("tab", { name: "Extra" }));
    expect(screen.getByRole("tabpanel").textContent).toBe("Bonus");
  });
});

describe("refs", () => {
  it("attaches the ref of the user once, and runs its cleanup", () => {
    const cleanup = vi.fn();
    const ref = vi.fn(() => cleanup);
    const { rerender, unmount } = render(<Range ref={ref} />);

    rerender(<Range ref={ref} color="blue" />);
    expect(ref).toHaveBeenCalledExactlyOnceWith(screen.getByRole("slider"));
    unmount();
    expect(cleanup).toHaveBeenCalledOnce();
    expect(ref).toHaveBeenCalledOnce();
  });

  it("clears a ref without a cleanup", () => {
    const seen: unknown[] = [];
    const object = createRef<HTMLInputElement>();
    const { unmount } = render(
      <>
        <Range ref={(element) => { seen.push(element?.type ?? null); }} />
        <Range ref={object} />
      </>,
    );

    expect(object.current!.type).toBe("range");
    unmount();
    expect(seen).toEqual(["range", null]);
    expect(object.current).toBeNull();
  });

  it("follows a ref that changes", () => {
    const [first, second] = [createRef<HTMLInputElement>(), createRef<HTMLInputElement>()];
    const { rerender } = render(<Range ref={first} />);

    rerender(<Range ref={second} />);
    expect(first.current).toBeNull();
    expect(second.current).toBe(screen.getByRole("slider"));
  });
});

describe("useTheme", () => {
  it("follows and controls the page theme", async () => {
    function Toggle() {
      const { theme, resolved, toggle } = useTheme();

      return <button onClick={toggle}>{`${theme}/${resolved}`}</button>;
    }
    render(<Toggle />);
    const button = screen.getByRole("button");

    expect(button.textContent).toBe("null/light");
    await act(async () => fireEvent.click(button));
    expect(button.textContent).toBe("dark/dark");
    await act(async () => setTheme("light"));
    expect(button.textContent).toBe("light/light");
  });

  it("applies a theme, or none", async () => {
    let theme: IUseTheme;

    function Reader() {
      theme = useTheme();

      return null;
    }
    render(<Reader />);
    await act(async () => theme.setTheme("ocean"));
    expect(document.documentElement.getAttribute("data-eo-theme")).toBe("ocean");
    expect(theme!).toMatchObject({ theme: "ocean", resolved: "ocean" });
    await act(async () => theme.setTheme(null));
    expect(document.documentElement.hasAttribute("data-eo-theme")).toBe(false);
  });

  it("starts from no theme on a server, whatever the page has", () => {
    function Reader() {
      const { theme, resolved } = useTheme();

      return <p>{`${theme}/${resolved}`}</p>;
    }
    setTheme("dark");
    expect(renderToString(<Reader />)).toBe("<p>null/light</p>");
  });
});
