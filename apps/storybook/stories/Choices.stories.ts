import type { IColorOnly, ISizeOnly } from "@eoussama/eomponents";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { classes } from "@eoussama/eomponents";
import { accent, attr, colorArg, html, sizeArg, sizes } from "./shared";



interface IChoiceArgs extends IColorOnly, ISizeOnly {
  kind: "checkbox" | "radio" | "switch";
  label: string;
  checked: boolean;
  disabled: boolean;
}

function choice({ kind = "checkbox", label = "Label", checked, disabled, color, size }: Partial<IChoiceArgs>, extra = ""): string {
  return `<label class="${classes.check({ size })}"><input type="${kind === "radio" ? "radio" : "checkbox"}"${kind === "switch" ? " role=\"switch\"" : ""} class="${classes[kind]({ color })}"${accent(color)}${attr("checked", checked)}${attr("disabled", disabled)}${extra} /> ${label}</label>`;
}

const meta: Meta<IChoiceArgs> = {
  title: "Components/Checkbox, radio & switch",
  parameters: {
    docs: {
      description: {
        component:
          "Real `<input>` elements, restyled. Keyboard, forms and screen readers work untouched, without any JavaScript.",
      },
    },
  },
  argTypes: {
    ...colorArg,
    ...sizeArg,
    kind: { control: "inline-radio", options: ["checkbox", "radio", "switch"] },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: { kind: "checkbox", label: "Remember me", color: "blue", size: "md", checked: true, disabled: false },
  render: args => choice(args),
};

export default meta;
type TStory = StoryObj<IChoiceArgs>;

export const Playground: TStory = {};

export const Checkboxes: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster eo-gap-4">
      ${choice({ label: "Default", checked: true })}
      ${choice({ label: "Blue", color: "blue", checked: true })}
      ${choice({ label: "Unchecked", color: "red" })}
      ${choice({ label: "Disabled", color: "blue", checked: true, disabled: true })}
    </div>`,
};

export const Mixed: TStory = {
  parameters: {
    controls: { disable: true },
    docs: { description: { story: "The mixed state is the `indeterminate` property of the input. It has no HTML attribute, so a script sets it." } },
  },
  render: () => {
    const root = document.createElement("div");

    root.innerHTML = choice({ label: "Select all", color: "blue" });
    root.querySelector("input")!.indeterminate = true;

    return root;
  },
};

export const Sizes: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster eo-gap-4">
      ${(["checkbox", "radio", "switch"] as const).flatMap(kind =>
        sizes.map(size => choice({ kind, size, label: `${kind} ${size}`, color: "pink", checked: true }))).join("\n      ")}
    </div>`,
};

export const Radios: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <fieldset class="eo-cluster eo-gap-4" style="border: 0; padding: 0; margin: 0">
      <legend class="eo-sr-only">Plan</legend>
      ${choice({ kind: "radio", label: "Free", color: "orange", checked: true }, " name=\"plan\"")}
      ${choice({ kind: "radio", label: "Pro", color: "orange" }, " name=\"plan\"")}
      ${choice({ kind: "radio", label: "Team", color: "orange", disabled: true }, " name=\"plan\"")}
    </fieldset>`,
};

export const Switches: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster eo-gap-4">
      ${choice({ kind: "switch", label: "Wi-Fi", color: "green", checked: true })}
      ${choice({ kind: "switch", label: "Bluetooth" })}
      ${choice({ kind: "switch", label: "Airplane mode", color: "orange", disabled: true })}
    </div>`,
};
