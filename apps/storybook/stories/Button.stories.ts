import type { IBtnOptions, IPianoOptions } from "@eoussama/eomponents";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { classes } from "@eoussama/eomponents";
import { accent, attr, colorArg, html, palette, sizeArg, sizes } from "./shared";



interface IButtonArgs extends IBtnOptions {
  label: string;
  disabled: boolean;
  loading: boolean;
}

function button({ label, disabled, loading, ...options }: Partial<IButtonArgs>): string {
  return `<button class="${classes.btn(options)}"${accent(options.color)}${attr("disabled", disabled)}${attr("aria-busy", loading ? "true" : null)}${attr("aria-disabled", loading ? "true" : null)}>${label ?? "Button"}</button>`;
}

const meta: Meta<IButtonArgs> = {
  title: "Components/Button",
  parameters: {
    docs: {
      description: {
        component:
          "The signature component: a flat key sitting on a solid edge that compresses when pressed. Works on `<button>`, `<a>` and `<input type=\"button\">`, which cannot show the loading state.",
      },
    },
  },
  argTypes: {
    ...colorArg,
    ...sizeArg,
    variant: { control: "inline-radio", options: ["solid", "invert", "ghost", "flat"] },
    block: { control: "boolean", description: "Stretch to the container width." },
    icon: { control: "boolean", description: "Square, for a single icon." },
    disabled: { control: "boolean" },
    loading: { control: "boolean", description: "Sets `aria-busy=\"true\"` and `aria-disabled=\"true\"`." },
  },
  args: { label: "Button", color: "blue", variant: "solid", size: "md", block: false, icon: false, disabled: false, loading: false },
  render: button,
};

export default meta;
type TStory = StoryObj<IButtonArgs>;

export const Playground: TStory = {};

export const Colors: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster">
      ${button({ label: "default" })}
      ${palette.map(color => button({ label: color, color })).join("\n      ")}
    </div>`,
};

export const Variants: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster">
      ${(["solid", "invert", "ghost", "flat"] as const).map(variant => button({ label: variant, variant, color: "blue" })).join("\n      ")}
      ${(["solid", "invert", "ghost", "flat"] as const).map(variant => button({ label: variant, variant })).join("\n      ")}
    </div>`,
};

export const Sizes: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster">
      ${sizes.map(size => button({ label: size, size, color: "green" })).join("\n      ")}
      ${button({ label: "+", icon: true, color: "green" }).replace("<button", "<button aria-label=\"Add\"")}
      ${button({ label: "block", block: true, color: "green" })}
      <button class="eo-btn eo-green" style="--eo-btn-depth: 8px">--eo-btn-depth: 8px</button>
    </div>`,
};

export const States: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster">
      ${button({ label: "Disabled", color: "blue", disabled: true })}
      ${button({ label: "Loading", color: "blue", loading: true })}
      <button class="eo-btn eo-orange" aria-pressed="true">Pressed</button>
      <a class="eo-btn eo-violet" href="#">A link</a>
      <a class="eo-btn eo-violet" aria-disabled="true">Disabled link</a>
    </div>`,
};

export const Piano: StoryObj<IPianoOptions> = {
  argTypes: {
    ...colorArg,
    vertical: { control: "boolean" },
    block: { control: "boolean", description: "Stretch to the container width." },
  },
  args: { color: "blue", vertical: false, block: false },
  parameters: {
    // The controls of a single button do not apply.
    controls: { include: ["color", "vertical", "block"] },
    docs: { description: { story: "`.eo-piano` fuses buttons into one bar of keys. Color the piano to color every key." } },
  },
  render: ({ color, vertical, block }) => html`
    <div class="${classes.piano({ color, vertical, block })}"${accent(color)} role="group" aria-label="Alignment">
      <button class="eo-btn">Left</button>
      <button class="eo-btn" aria-pressed="true">Center</button>
      <button class="eo-btn">Right</button>
    </div>`,
};

export const Pianos: TStory = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          "A key can still pick a color of its own.",
      },
    },
  },
  render: () => html`
    <div class="eo-cluster eo-gap-4">
      <div class="eo-piano eo-blue" role="group" aria-label="Alignment">
        <button class="eo-btn">Left</button>
        <button class="eo-btn" aria-pressed="true">Center</button>
        <button class="eo-btn">Right</button>
      </div>
      <div class="eo-piano" role="group" aria-label="Document">
        <button class="eo-btn">Save</button>
        <button class="eo-btn">Duplicate</button>
        <button class="eo-btn eo-red">Delete</button>
      </div>
      <div class="eo-piano eo-piano--vertical eo-dark" role="group" aria-label="Zoom">
        <button class="eo-btn" aria-label="Zoom in">+</button>
        <button class="eo-btn" aria-label="Zoom out">−</button>
      </div>
    </div>`,
};
