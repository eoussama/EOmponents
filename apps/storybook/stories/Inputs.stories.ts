import type { IColorOnly, ISelectOptions } from "@eoussama/eomponents";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { classes } from "@eoussama/eomponents";
import { accent, colorArg, html, sizeArg } from "./shared";



const meta: Meta = {
  title: "Components/Range, select & file",
};

export default meta;
type TStory = StoryObj;

export const Range: StoryObj<IColorOnly> = {
  parameters: {
    docs: {
      description: {
        story:
          "The filled part of the track follows `--eo-range-fill`. The runtime updates it as the thumb moves; without JavaScript the slider still works, just without the fill.",
      },
    },
  },
  argTypes: colorArg,
  args: { color: "blue" },
  render: ({ color }) =>
    `<input type="range" class="${classes.range({ color })}"${accent(color)} value="40" aria-label="Volume" />`,
};

export const Ranges: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-stack" style="max-width: 24rem">
      <input type="range" class="eo-range eo-blue" value="40" aria-label="Volume" />
      <input type="range" class="eo-range eo-green" value="75" aria-label="Brightness" />
      <input type="range" class="eo-range" value="20" aria-label="Contrast" />
      <input type="range" class="eo-range eo-red" value="60" aria-label="Disabled" disabled />
    </div>`,
};

export const Select: StoryObj<ISelectOptions> = {
  parameters: {
    docs: { description: { story: "A native `<select>` dressed as a key. The picker itself stays the one of the operating system." } },
  },
  argTypes: { ...colorArg, ...sizeArg, block: { control: "boolean", description: "Stretch to the container width." } },
  args: { color: "blue", size: "md", block: false },
  render: ({ color, size, block }) => html`
    <select class="${classes.select({ color, size, block })}"${accent(color)} aria-label="Fruit">
      <option>Banana</option>
      <option>Fig</option>
      <option>Mango</option>
    </select>`,
};

export const Selects: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster">
      <select class="eo-select" aria-label="Fruit"><option>Banana</option><option>Fig</option><option>Mango</option></select>
      <select class="eo-select eo-blue" aria-label="Color"><option>Blue</option><option>Aqua</option></select>
      <select class="eo-select eo-select--sm" aria-label="Small"><option>Small</option></select>
      <select class="eo-select eo-select--lg" aria-label="Large"><option>Large</option></select>
      <select class="eo-select" aria-label="Disabled" disabled><option>Disabled</option></select>
    </div>`,
};

export const File: StoryObj<IColorOnly> = {
  argTypes: colorArg,
  args: { color: "violet" },
  render: ({ color }) =>
    `<input type="file" class="${classes.file({ color })}"${accent(color)} aria-label="Attachment" />`,
};

export const Files: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-stack">
      <input type="file" class="eo-file" aria-label="Attachment" />
      <input type="file" class="eo-file eo-violet" aria-label="Photos" multiple />
      <input type="file" class="eo-file eo-blue" aria-label="Disabled" disabled />
    </div>`,
};
