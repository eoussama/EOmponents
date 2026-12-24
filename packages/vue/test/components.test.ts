import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createApp, createSSRApp, defineComponent, effectScope, h, nextTick, ref, Suspense } from "vue";
import * as library from "../src";
import {
  EoAlert,
  EoButton,
  EoCard,
  EoCheckbox,
  EoCig,
  EoDialog,
  EoDisclosure,
  EoField,
  EoLandleg,
  EOmponents,
  EoPiano,
  EoRadio,
  EoRange,
  EoSelect,
  EoSpinner,
  EoSwitch,
  EoTab,
  EoTabList,
  EoTabPanel,
  EoTabs,
  setTheme,
  useTheme,
} from "../src";



afterEach(() => {
  document.body.innerHTML = "";
});

describe("eoButton", () => {
  it("renders classes, defaults to type=\"button\" and passes attributes through", async () => {
    const wrapper = mount(EoButton, {
      props: { color: "blue", size: "lg", variant: "invert" },
      attrs: { class: "mine", disabled: true },
      slots: { default: "Save" },
    });

    expect(wrapper.classes().join(" ")).toBe("eo-btn eo-btn--invert eo-btn--lg eo-blue mine");
    expect(wrapper.attributes("type")).toBe("button");
    expect(wrapper.attributes("disabled")).toBeDefined();
    expect(wrapper.text()).toBe("Save");
  });

  it("applies arbitrary colors inline and exposes the loading state", () => {
    const wrapper = mount(EoButton, { props: { color: "#0d9488", loading: true } });
    const style = (wrapper.element as HTMLElement).style;

    expect(wrapper.classes()).toEqual(["eo-btn"]);
    expect(style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(style.getPropertyValue("--eo-on-accent")).toMatch(/^oklch\(0\.14 /);
    expect(wrapper.attributes("aria-busy")).toBe("true");
  });

  it("ignores clicks while loading", async () => {
    const onClick = vi.fn();
    const wrapper = mount(EoButton, { props: { loading: true }, attrs: { onClick } });

    // Not `trigger()`, which skips disabled elements by itself.
    wrapper.element.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    expect(onClick).not.toHaveBeenCalled();
    expect(wrapper.attributes("aria-disabled")).toBe("true");

    await wrapper.setProps({ loading: false });
    wrapper.element.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(wrapper.attributes("aria-disabled")).toBeUndefined();
  });

  it("groups into a piano", () => {
    const wrapper = mount(EoPiano, {
      props: { color: "blue", vertical: true },
      attrs: { "aria-label": "Zoom" },
      slots: { default: () => [h(EoButton, () => "+"), h(EoButton, { color: "red" }, () => "−")] },
    });

    expect(wrapper.attributes("role")).toBe("group");
    expect(wrapper.classes().join(" ")).toBe("eo-piano eo-piano--vertical eo-blue");
    expect(wrapper.findAll("button")).toHaveLength(2);
  });
});

describe("eoField", () => {
  it("links label, hint and control, and supports v-model", async () => {
    const value = ref("a");
    const wrapper = mount(
      defineComponent(() => () =>
        h(EoField, {
          "label": "Email",
          "hint": "We never share it.",
          "type": "email",
          "color": "blue",
          "modelValue": value.value,
          "onUpdate:modelValue": (next: string | number | undefined) => (value.value = String(next)),
        }),
      ),
    );
    const input = wrapper.find("input");

    expect(wrapper.find("label").attributes("for")).toBe(input.attributes("id"));
    expect(input.attributes("placeholder")).toBe(" ");
    expect(input.attributes("type")).toBe("email");
    expect(input.element.value).toBe("a");
    expect(wrapper.find(`#${CSS.escape(input.attributes("aria-describedby")!)}`).text()).toBe("We never share it.");
    expect(wrapper.classes().join(" ")).toBe("eo-field eo-blue");

    await input.setValue("hello");
    expect(value.value).toBe("hello");
  });

  it("marks the control invalid when there is an error", () => {
    const wrapper = mount(EoField, { props: { label: "Name", hint: "hint", error: "Required" } });

    expect(wrapper.find("input").attributes("aria-invalid")).toBe("true");
    expect(wrapper.find(".eo-field__error").text()).toBe("Required");
    expect(wrapper.find(".eo-field__hint").exists()).toBe(false);
    expect(wrapper.classes()).toContain("eo-field--invalid");
  });

  it("renders a textarea or a select", () => {
    const textarea = mount(EoField, { props: { label: "Bio", as: "textarea" }, attrs: { rows: 4 } });

    expect(textarea.find("textarea").attributes("rows")).toBe("4");

    const select = mount(EoField, {
      props: { label: "Country", as: "select", modelValue: "jp" },
      slots: { default: () => [h("option", { value: "ma" }, "Morocco"), h("option", { value: "jp" }, "Japan")] },
    });

    expect(select.find("select").element.value).toBe("jp");
    expect(select.find("select").attributes("placeholder")).toBeUndefined();
  });

  it("keeps the messages and the state its user gives it", async () => {
    const wrapper = mount(EoField, { props: { label: "Name" }, attrs: { "id": "name", "aria-describedby": "note", "aria-invalid": "true" } });
    const input = wrapper.get("input");

    expect(input.attributes("aria-describedby")).toBe("note");
    expect(input.attributes("aria-invalid")).toBe("true");

    await wrapper.setProps({ "error": "Required", "aria-invalid": "false" } as object);
    expect(input.attributes("aria-describedby")).toBe("note name-message");
    expect(input.attributes("aria-invalid")).toBe("true");
  });

  it("leaves the value to the control without v-model", () => {
    const options = { default: () => [h("option", "Fig"), h("option", "Date")] };

    expect(mount(EoField, { props: { label: "Name" }, attrs: { value: "Ada" } }).get("input").element.value).toBe("Ada");
    expect(mount(EoField, { props: { label: "Fruit", as: "select" }, slots: options }).get("select").element.value).toBe("Fig");
    expect((mount(EoSelect, { slots: options }).element as HTMLSelectElement).value).toBe("Fig");
  });

  it("follows v-model, over the value attribute", async () => {
    const wrapper = mount(EoField, { props: { label: "Name", modelValue: "Ada" }, attrs: { value: "Bob" } });

    expect(wrapper.get("input").element.value).toBe("Ada");
    await wrapper.setProps({ modelValue: "Eve" });
    expect(wrapper.get("input").element.value).toBe("Eve");
  });

  it("renders an input for anything else", () => {
    const wrapper = mount(EoField, { props: { label: "Name", as: "img" as never } });

    expect(wrapper.find("img").exists()).toBe(false);
    expect(wrapper.find("input").exists()).toBe(true);
  });
});

describe("choices", () => {
  it("binds a checkbox with v-model and reflects indeterminate", async () => {
    const wrapper = mount(EoCheckbox, {
      props: { color: "blue", size: "lg", modelValue: true, indeterminate: true },
      attrs: { name: "remember" },
      slots: { default: "Remember me" },
    });
    const input = wrapper.find("input");

    expect(wrapper.classes().join(" ")).toBe("eo-check eo-check--lg");
    expect(input.classes().join(" ")).toBe("eo-checkbox eo-blue");
    expect(input.attributes("name")).toBe("remember");
    expect(input.element.checked).toBe(true);
    expect(input.element.indeterminate).toBe(true);

    await input.setValue(false);
    expect(wrapper.emitted("update:modelValue")![0]).toEqual([false]);
    await wrapper.setProps({ indeterminate: false });
    expect(input.element.indeterminate).toBe(false);
  });

  it("binds radios to a shared value", async () => {
    const plan = ref("free");
    const wrapper = mount(
      defineComponent(() => () =>
        ["free", "pro"].map(value =>
          h(
            EoRadio,
            { value, "name": "plan", "modelValue": plan.value, "onUpdate:modelValue": (next: unknown) => (plan.value = String(next)) },
            () => value,
          ),
        ),
      ),
    );
    const [free, pro] = wrapper.findAll("input");

    expect(free!.element.checked).toBe(true);
    await pro!.setValue(true);
    expect(plan.value).toBe("pro");
    expect(pro!.classes()).toContain("eo-radio");
  });

  it("renders a switch", async () => {
    const wrapper = mount(EoSwitch, { props: { color: "green" }, slots: { default: "Wi-Fi" } });
    const input = wrapper.find("input");

    expect(input.attributes("role")).toBe("switch");
    expect(input.classes().join(" ")).toBe("eo-switch eo-green");
    await input.setValue(true);
    expect(wrapper.emitted("update:modelValue")![0]).toEqual([true]);
  });

  it("keeps the range fill in sync", async () => {
    const wrapper = mount(EoRange, { props: { modelValue: 20 }, attrs: { "min": 0, "max": 200, "aria-label": "Volume" } });
    const input = wrapper.element as HTMLInputElement;

    expect(input.style.getPropertyValue("--eo-range-fill")).toBe("10%");
    await wrapper.setProps({ modelValue: 150 });
    expect(input.style.getPropertyValue("--eo-range-fill")).toBe("75%");

    input.value = "100";
    await wrapper.trigger("input");
    expect(wrapper.emitted("update:modelValue")!.at(-1)).toEqual([100]);
    expect(input.style.getPropertyValue("--eo-range-fill")).toBe("50%");
  });

  it("fills the range without v-model too, and when its limits change", async () => {
    const wrapper = mount(EoRange, { attrs: { max: 200, value: 20 } });
    const input = wrapper.element as HTMLInputElement;
    const fill = (): string => input.style.getPropertyValue("--eo-range-fill");

    expect(fill()).toBe("10%");
    await wrapper.setProps({ max: 40 } as object);
    expect(fill()).toBe("50%");

    input.value = "10";
    input.dispatchEvent(new Event("input"));
    expect(fill()).toBe("25%");
  });

  it("leaves a range alone that was moved before the page came alive", () => {
    document.body.innerHTML = "<div><input type=\"range\" class=\"eo-range\"></div>";

    const input = document.querySelector("input")!;

    input.value = "80";
    createSSRApp(EoRange).mount(input.parentElement!);
    expect(input.value).toBe("80");
    expect(input.style.getPropertyValue("--eo-range-fill")).toBe("80%");
  });

  it("starts unchecked, and follows the indeterminate state", async () => {
    const wrapper = mount(EoCheckbox);
    const { element } = wrapper.get("input");

    expect(element.checked).toBe(false);
    expect(element.indeterminate).toBe(false);
    expect(mount(EoSwitch).get("input").element.checked).toBe(false);
    await wrapper.setProps({ indeterminate: true });
    expect(element.indeterminate).toBe(true);
  });

  it("binds a select", async () => {
    const wrapper = mount(EoSelect, {
      props: { modelValue: "fig", size: "sm", block: true },
      slots: { default: () => [h("option", { value: "banana" }, "Banana"), h("option", { value: "fig" }, "Fig")] },
    });

    expect(wrapper.classes().join(" ")).toBe("eo-select eo-select--sm eo-select--block");
    expect((wrapper.element as HTMLSelectElement).value).toBe("fig");
    (wrapper.element as HTMLSelectElement).value = "banana";
    await wrapper.trigger("change");
    expect(wrapper.emitted("update:modelValue")![0]).toEqual(["banana"]);
  });
});

describe("surfaces", () => {
  it("renders alert, card, landleg, cig and spinner", () => {
    const alert = mount(EoAlert, { props: { color: "danger", title: "Failed" }, attrs: { role: "alert" }, slots: { default: "Try again." } });

    expect(alert.classes().join(" ")).toBe("eo-alert eo-danger");
    expect(alert.attributes("role")).toBe("alert");
    expect(alert.find(".eo-alert__title").text()).toBe("Failed");

    const card = mount(EoCard, { props: { color: "blue", title: "Title" }, slots: { default: "Body", footer: "Footer" } });

    expect(card.classes().join(" ")).toBe("eo-card eo-blue");
    expect(card.find(".eo-card__header").text()).toBe("Title");
    expect(card.find(".eo-card__footer").text()).toBe("Footer");

    const landleg = mount(EoLandleg, { props: { color: "dark", gradient: "radial", size: "sm", title: "Hello", subtitle: "World" }, slots: { actions: "Go" } });

    expect(landleg.classes().join(" ")).toBe("eo-landleg eo-landleg--sm eo-landleg--radial eo-dark");
    expect(landleg.find("h1").text()).toBe("Hello");
    expect(landleg.find(".eo-landleg__actions").text()).toBe("Go");

    expect(mount(EoCig, { props: { color: "green", round: true } }).classes().join(" ")).toBe("eo-cig eo-cig--round eo-green");

    const spinner = mount(EoSpinner, { props: { size: "lg" } });

    expect(spinner.attributes("role")).toBe("status");
    expect(spinner.attributes("aria-label")).toBe("Loading");
  });
});

describe("headings", () => {
  it("follow the outline of the page", () => {
    expect(mount(EoLandleg, { props: { title: "Banner", level: 2 } }).get("h2").text()).toBe("Banner");
    expect(mount(EoCard, { props: { title: "Card", level: 4 } }).get("h4").text()).toBe("Card");
  });
});

describe("eoDialog", () => {
  const show = (): { wrapper: ReturnType<typeof mount>; dialog: HTMLDialogElement } => {
    const wrapper = mount(EoDialog, { props: { open: true } });

    return { wrapper, dialog: wrapper.element as HTMLDialogElement };
  };

  it("follows v-model:open and reports closing", async () => {
    const wrapper = mount(EoDialog, {
      props: { "open": false, "title": "Delete?", "color": "red", "onUpdate:open": (open: boolean) => wrapper.setProps({ open }) },
      slots: { default: "Sure?", footer: "Buttons" },
      attachTo: document.body,
    });
    const dialog = wrapper.element as HTMLDialogElement;

    expect(dialog.open).toBe(false);
    await wrapper.setProps({ open: true });
    expect(dialog.open).toBe(true);
    expect(wrapper.classes().join(" ")).toBe("eo-dialog eo-red");
    expect(document.getElementById(wrapper.attributes("aria-labelledby")!)?.textContent).toBe("Delete?");

    await wrapper.find(".eo-dialog__close").trigger("click");
    await nextTick();
    expect(dialog.open).toBe(false);
    expect(wrapper.emitted("close")).toHaveLength(1);
    expect(wrapper.props("open")).toBe(false);
    wrapper.unmount();
  });

  it("is open from the start when asked to, and returns the value it is closed with", () => {
    const { wrapper, dialog } = show();

    expect(dialog.open).toBe(true);
    dialog.close("saved");
    expect(wrapper.emitted("close")).toEqual([["saved"]]);
    expect(wrapper.emitted("update:open")).toEqual([[false]]);
  });

  it("has nothing left to report once it left the page", () => {
    const { wrapper, dialog } = show();

    wrapper.unmount();
    dialog.close("late");
    expect(wrapper.emitted("close")).toBeUndefined();
  });

  it("closes on a click on the backdrop only when asked to", async () => {
    const { wrapper, dialog } = show();

    await wrapper.trigger("click", { clientX: 1 });
    expect(dialog.open).toBe(true);

    await wrapper.setProps({ dismissOnBackdrop: true });
    await wrapper.trigger("click");
    expect(dialog.open).toBe(true);
    await wrapper.trigger("click", { clientX: 1 });
    expect(dialog.open).toBe(false);
  });
});

describe("eoDisclosure", () => {
  it("renders details and syncs v-model:open", async () => {
    const wrapper = mount(EoDisclosure, { props: { summary: "More", color: "violet" }, attrs: { name: "faq" }, slots: { default: "Hidden" } });
    const details = wrapper.element as HTMLDetailsElement;

    expect(wrapper.classes().join(" ")).toBe("eo-disclosure eo-violet");
    expect(wrapper.attributes("name")).toBe("faq");
    expect(wrapper.find("summary").text()).toBe("More");

    details.open = true;
    await wrapper.trigger("toggle");
    expect(wrapper.emitted("update:open")![0]).toEqual([true]);

    details.open = false;
    await wrapper.trigger("toggle");
    expect(wrapper.emitted("update:open")![1]).toEqual([false]);
  });

  it("starts closed, and follows v-model:open", async () => {
    const wrapper = mount(EoDisclosure);
    const details = wrapper.element as HTMLDetailsElement;

    expect(details.open).toBe(false);
    await wrapper.setProps({ open: true });
    expect(details.open).toBe(true);
    await wrapper.setProps({ open: false });
    expect(details.open).toBe(false);
  });
});

describe("eoTabs", () => {
  const tree = (props: Record<string, unknown> = {}) =>
    h(EoTabs, { color: "blue", ...props }, () => [
      h(EoTabList, { "aria-label": "Sections" }, () => [
        h(EoTab, () => "One"),
        h(EoTab, { disabled: true }, () => "Two"),
        h(EoTab, () => "Three"),
      ]),
      h(EoTabPanel, () => "First"),
      h(EoTabPanel, () => "Second"),
      h(EoTabPanel, () => "Third"),
    ]);

  const visible = (wrapper: ReturnType<typeof mount>): string =>
    wrapper.findAll("[role=\"tabpanel\"]").filter(panel => !(panel.element as HTMLElement).hidden).map(panel => panel.text()).join();

  it("wires roles and shows the first panel", () => {
    const wrapper = mount(defineComponent(() => () => tree()), { attachTo: document.body });
    const tabs = wrapper.findAll("[role=\"tab\"]");

    expect(tabs[0]!.attributes("aria-selected")).toBe("true");
    expect(tabs[2]!.attributes("aria-selected")).toBe("false");
    expect(visible(wrapper)).toBe("First");
    wrapper.unmount();
  });

  it("updates v-model on click and with the keyboard", async () => {
    const index = ref(0);
    const wrapper = mount(
      defineComponent(() => () => tree({ "modelValue": index.value, "onUpdate:modelValue": (next: number) => (index.value = next) })),
      { attachTo: document.body },
    );
    const tabs = wrapper.findAll("[role=\"tab\"]");

    await tabs[2]!.trigger("click");
    expect(index.value).toBe(2);
    expect(visible(wrapper)).toBe("Third");

    await tabs[2]!.trigger("keydown", { key: "ArrowRight" });
    expect(index.value).toBe(0);
    expect(document.activeElement).toBe(tabs[0]!.element);

    index.value = 2;
    await nextTick();
    expect(visible(wrapper)).toBe("Third");
    wrapper.unmount();
  });

  it("follows a change of activation", async () => {
    const activation = ref<"auto" | "manual">("auto");
    const wrapper = mount(defineComponent(() => () => tree({ activation: activation.value })), { attachTo: document.body });
    const tabs = wrapper.findAll("[role=\"tab\"]");

    activation.value = "manual";
    await nextTick();
    await tabs[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(document.activeElement).toBe(tabs[2]!.element);
    expect(visible(wrapper)).toBe("First");
    wrapper.unmount();
  });


  it("lets go of the page when it leaves", () => {
    const wrapper = mount(EoTabs);
    const { element } = wrapper;

    expect(element.hasAttribute("data-eo-tabs-root")).toBe(true);
    wrapper.unmount();
    expect(element.hasAttribute("data-eo-tabs-root")).toBe(false);
  });

  it("can leave before it was on the page", async () => {
    const errorHandler = vi.fn();
    const Slow = defineComponent({ setup: () => new Promise<() => null>(() => {}) });
    const wrapper = mount(defineComponent({
      props: ["left"],
      setup: props => () => props.left ? null : h(Suspense, () => h("div", [h(Slow), tree()])),
    }), { global: { config: { errorHandler } } });

    await wrapper.setProps({ left: true });
    expect(errorHandler).not.toHaveBeenCalled();
  });

  it("reads its tabs again on demand", () => {
    const wrapper = mount(EoTabs);

    wrapper.element.innerHTML = "<div role=\"tablist\"><button role=\"tab\">One</button></div>";
    wrapper.vm.refresh();
    expect(wrapper.get("[role=\"tab\"]").attributes("aria-selected")).toBe("true");
  });

  it("snaps back when the parent refuses a change", async () => {
    const wrapper = mount(defineComponent(() => () => tree({ "modelValue": 2, "onUpdate:modelValue": () => {} })), { attachTo: document.body });

    const changed = vi.fn();

    expect(visible(wrapper)).toBe("Third");
    wrapper.element.addEventListener("eo:change", changed);
    await wrapper.findAll("[role=\"tab\"]")[0]!.trigger("click");
    await nextTick();
    expect(visible(wrapper)).toBe("Third");
    // Going back is not a change of its own.
    expect(changed).toHaveBeenCalledOnce();
    wrapper.unmount();
  });

  it("follows its parent without reporting it, also to a tab that is added at the same time", async () => {
    const names = ref(["One", "Two"]);
    const index = ref(0);
    const wrapper = mount(
      defineComponent(() => () =>
        h(EoTabs, { modelValue: index.value }, () => [
          h(EoTabList, () => names.value.map(name => h(EoTab, { key: name }, () => name))),
          ...names.value.map(name => h(EoTabPanel, { key: name }, () => name)),
        ])),
      { attachTo: document.body },
    );
    const changed = vi.fn();

    wrapper.element.addEventListener("eo:change", changed);
    names.value = ["One", "Two", "Three"];
    index.value = 2;
    await nextTick();
    expect(visible(wrapper)).toBe("Three");
    expect(changed).not.toHaveBeenCalled();
    wrapper.unmount();
  });
});

describe("plugin and composable", () => {
  it("registers every component globally", () => {
    const wrapper = mount(defineComponent({ template: "<EoButton color=\"red\">Hi</EoButton><EoCig>x</EoCig>" }), {
      global: { plugins: [EOmponents] },
    });

    expect(wrapper.find("button").classes().join(" ")).toBe("eo-btn eo-red");
    expect(wrapper.find("span").classes()).toContain("eo-cig");
  });

  it("registers them under the names they are exported with", () => {
    const app = createApp({});
    const names = Object.keys(library).filter(name => /^Eo[A-Z]/.test(name));

    app.use(EOmponents);
    expect(Object.keys(app._context.components).sort()).toEqual(names.sort());
    expect(names).toHaveLength(22);
  });

  it("applies a theme, or none", () => {
    const { setTheme: apply } = useTheme();

    apply("ocean");
    expect(document.documentElement.getAttribute("data-eo-theme")).toBe("ocean");
    apply(null);
    expect(document.documentElement.hasAttribute("data-eo-theme")).toBe(false);
  });

  it("stops with the scope it is used in, and needs none", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const scope = effectScope();
    const inside = scope.run(useTheme)!;
    const outside = useTheme();

    scope.stop();
    setTheme("dark");
    await nextTick();
    expect(inside.theme.value).toBeNull();
    expect(inside.resolved.value).toBe("light");
    expect(outside.theme.value).toBe("dark");
    expect(warn).not.toHaveBeenCalled();
  });

  it("follows and controls the page theme", async () => {
    const wrapper = mount(
      defineComponent(() => {
        const { theme, resolved, toggle } = useTheme();

        return () => h("button", { onClick: toggle }, `${theme.value}/${resolved.value}`);
      }),
    );

    expect(wrapper.text()).toBe("null/light");
    await wrapper.trigger("click");
    await nextTick();
    expect(wrapper.text()).toBe("dark/dark");

    setTheme("light");
    await nextTick();
    await nextTick();
    expect(wrapper.text()).toBe("light/light");
  });
});
