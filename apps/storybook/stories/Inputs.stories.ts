import type { Meta, StoryObj } from "@storybook/html-vite";
import { html } from "./shared";



const meta: Meta = {
  title: "Components/Range, select & file",
  parameters: { controls: { disable: true } },
};

export default meta;
type TStory = StoryObj;

export const Range: TStory = {
  parameters: {
    docs: {
      description: {
        story:
          "The filled part of the track follows `--eo-range-fill`. `autoInit()` (or a framework component) keeps it in sync; without JavaScript the slider still works, just without the fill.",
      },
    },
  },
  render: () => html`
    <div class="eo-stack" style="max-width: 24rem">
      <input type="range" class="eo-range eo-blue" value="40" aria-label="Volume" />
      <input type="range" class="eo-range eo-green" value="75" aria-label="Brightness" />
      <input type="range" class="eo-range" value="20" aria-label="Contrast" />
      <input type="range" class="eo-range eo-red" value="60" aria-label="Disabled" disabled />
    </div>`,
};

export const Select: TStory = {
  render: () => html`
    <div class="eo-cluster">
      <select class="eo-select" aria-label="Fruit"><option>Banana</option><option>Fig</option><option>Mango</option></select>
      <select class="eo-select eo-blue" aria-label="Color"><option>Blue</option><option>Aqua</option></select>
      <select class="eo-select eo-select--sm" aria-label="Small"><option>Small</option></select>
      <select class="eo-select eo-select--lg" aria-label="Large"><option>Large</option></select>
      <select class="eo-select" aria-label="Disabled" disabled><option>Disabled</option></select>
    </div>`,
};

export const File: TStory = {
  render: () => html`
    <div class="eo-stack">
      <input type="file" class="eo-file" aria-label="Attachment" />
      <input type="file" class="eo-file eo-violet" aria-label="Photos" multiple />
      <input type="file" class="eo-file eo-blue" aria-label="Disabled" disabled />
    </div>`,
};
