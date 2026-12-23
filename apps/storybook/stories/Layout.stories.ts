import type { Meta, StoryObj } from "@storybook/html-vite";
import { html } from "./shared";



const meta: Meta = {
  title: "Layout/Grid & flow",
  parameters: { controls: { disable: true } },
};

export default meta;
type TStory = StoryObj;

function cell(text: string, extra = ""): string {
  return `<div class="eo-col ${extra} eo-bg-surface-2" style="padding: var(--eo-space-3); border-radius: var(--eo-radius)">${text}</div>`;
}

export const Grid: TStory = {
  parameters: {
    docs: {
      description: {
        story:
          "Twelve columns on CSS grid. `.eo-col` is full width, `.eo-col-<n>` spans *n* columns, `.eo-col-<breakpoint>-<n>` does so from that breakpoint up (`sm` 480, `md` 768, `lg` 1024, `xl` 1280).",
      },
    },
  },
  render: () => html`
    <div class="eo-row">
      ${cell(".eo-col-md-8", "eo-col-md-8")}
      ${cell(".eo-col-md-4", "eo-col-md-4")}
      ${cell(".eo-col-sm-6 .eo-col-lg-3", "eo-col-sm-6 eo-col-lg-3")}
      ${cell(".eo-col-sm-6 .eo-col-lg-3", "eo-col-sm-6 eo-col-lg-3")}
      ${cell(".eo-col-sm-6 .eo-col-lg-3", "eo-col-sm-6 eo-col-lg-3")}
      ${cell(".eo-col-sm-6 .eo-col-lg-3", "eo-col-sm-6 eo-col-lg-3")}
    </div>`,
};

export const AutoGrid: TStory = {
  name: "Auto grid",
  parameters: {
    docs: {
      description: {
        story: "`.eo-row--auto` needs no column classes: children share the row and wrap once narrower than `--eo-col-min` (14rem by default).",
      },
    },
  },
  render: () => html`
    <div class="eo-row eo-row--auto" style="--eo-col-min: 10rem">
      ${["One", "Two", "Three", "Four", "Five"].map(text => cell(text)).join("\n      ")}
    </div>`,
};

export const Flow: TStory = {
  parameters: {
    docs: {
      description: {
        story: "`.eo-stack` spaces children vertically, `.eo-cluster` horizontally with wrapping. Both follow `--eo-gap` or an `.eo-gap-<n>` helper.",
      },
    },
  },
  render: () => html`
    <div class="eo-stack eo-gap-4" style="max-width: 32rem">
      <div class="eo-cluster">
        <span class="eo-cig eo-blue">cluster</span><span class="eo-cig eo-green">wraps</span><span class="eo-cig eo-orange">and</span><span class="eo-cig eo-pink">aligns</span>
      </div>
      <div class="eo-cluster eo-cluster--between">
        <strong>Between</strong>
        <button class="eo-btn eo-blue">Action</button>
      </div>
      <div class="eo-cluster eo-cluster--end">
        <button class="eo-btn eo-btn--ghost">Cancel</button>
        <button class="eo-btn eo-green">Save</button>
      </div>
    </div>`,
};
