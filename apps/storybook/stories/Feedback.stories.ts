import type { IColorOnly, ISpinnerOptions } from "@eoussama/eomponents";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { classes } from "@eoussama/eomponents";
import { accent, attr, colorArg, html, sizeArg } from "./shared";



const meta: Meta = {
  title: "Components/Progress & spinner",
};

export default meta;
type TStory = StoryObj;

export const Progress: StoryObj<IColorOnly & { value: number }> = {
  parameters: { docs: { description: { story: "The native `<progress>` element. Omit `value` for the indeterminate animation." } } },
  argTypes: { ...colorArg, value: { control: { type: "range", min: 0, max: 100 } } },
  args: { color: "green", value: 64 },
  render: ({ color, value }) =>
    `<progress class="${classes.progress({ color })}"${accent(color)}${attr("value", value)} max="100" aria-label="Upload"></progress>`,
};

export const ProgressBars: TStory = {
  name: "Progress bars",
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-stack" style="max-width: 28rem">
      <progress class="eo-progress eo-green" value="64" max="100" aria-label="Upload"></progress>
      <progress class="eo-progress eo-blue" value="20" max="100" aria-label="Download"></progress>
      <progress class="eo-progress" value="85" max="100" aria-label="Storage"></progress>
      <progress class="eo-progress eo-orange" aria-label="Working"></progress>
    </div>`,
};

export const Spinner: StoryObj<ISpinnerOptions> = {
  parameters: { docs: { description: { story: "Sizes with `font-size`; takes the accent or, without one, the surrounding text color." } } },
  argTypes: { ...colorArg, ...sizeArg },
  args: { color: "blue", size: "lg" },
  render: ({ color, size }) =>
    `<span class="${classes.spinner({ color, size })}"${accent(color)} role="status" aria-label="Loading"></span>`,
};

export const Spinners: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster eo-gap-4">
      <span class="eo-spinner eo-spinner--sm" role="status" aria-label="Loading"></span>
      <span class="eo-spinner" role="status" aria-label="Loading"></span>
      <span class="eo-spinner eo-spinner--lg eo-blue" role="status" aria-label="Loading"></span>
      <span class="eo-txt-red"><span class="eo-spinner" role="status" aria-label="Loading"></span> Inherits the text color</span>
      <button class="eo-btn eo-blue" aria-busy="true" aria-disabled="true">Saving</button>
    </div>`,
};
