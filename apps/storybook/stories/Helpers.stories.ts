import type { Meta, StoryObj } from "@storybook/html-vite";
import { adapts, html, palette, semantic } from "./shared";



const meta: Meta = {
  title: "Layout/Helpers",
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Single-purpose classes for the last ten percent. They live in the last cascade layer and, except for the ones for screen readers, use `!important`, so they always apply.",
      },
    },
  },
};

export default meta;
type TStory = StoryObj;

export const Spacing: TStory = {
  parameters: {
    docs: {
      description: {
        story: "`.eo-<m|p><side>-<step>`: margin or padding, on all sides or on `t`, `r`, `b`, `l`, `x` or `y`, with the steps `0` to `6` of the spacing scale. `.eo-mx-auto` centers a block.",
      },
    },
  },
  render: () => html`
    <div class="eo-stack">
      ${[0, 1, 2, 3, 4, 5, 6].map(step => `<div class="eo-bg-surface-2 eo-p-${step}">.eo-p-${step}</div>`).join("\n      ")}
      <div class="eo-bg-surface-2"><button class="eo-btn eo-blue eo-ml-5">.eo-ml-5</button></div>
      <div class="eo-bg-surface-2 eo-py-3 eo-mx-auto" style="width: 12rem; text-align: center">.eo-mx-auto</div>
    </div>`,
};

export const Text: TStory = {
  render: () => html`
    <div class="eo-stack">
      ${["left", "center", "right", "justify", "start", "end"].map(name => `<div class="eo-txt-${name} eo-bg-surface-2">.eo-txt-${name}</div>`).join("\n      ")}
      <div class="eo-cluster eo-gap-4">
        ${["bold", "thin", "italic", "underline", "strikethrough", "overline", "shadow", "uppercase", "lowercase", "capitalize", "sm", "lg", "mono", "muted", "reset"]
          .map(name => `<span class="eo-txt-${name}">.eo-txt-${name}</span>`)
          .join("\n        ")}
      </div>
      <span class="eo-txt-truncate" style="max-width: 14rem">.eo-txt-truncate cuts long text with an ellipsis</span>
    </div>`,
};

export const Color: TStory = {
  parameters: {
    docs: {
      description: {
        story: "Text helpers keep the hue and adapt the lightness to the theme. `.eo-txt-light` and `.eo-txt-dark` never adapt: they are for text over a background of your own. Background helpers also set a readable text color.",
      },
    },
  },
  render: () => html`
    <div class="eo-stack">
      <div class="eo-cluster">
        ${[...palette, ...semantic]
          .filter(adapts)
          .map(name => `<span class="eo-txt-${name} eo-txt-bold">.eo-txt-${name}</span>`)
          .join("\n        ")}
      </div>
      <div class="eo-cluster">
        <span class="eo-txt-light eo-p-2" style="background: #14532d">.eo-txt-light</span>
        <span class="eo-txt-dark eo-p-2" style="background: #fde68a">.eo-txt-dark</span>
      </div>
      <div class="eo-cluster">
        ${[...palette, ...semantic, "surface", "surface-2"].map(name => `<span class="eo-bg-${name} eo-p-2">.eo-bg-${name}</span>`).join("\n        ")}
      </div>
    </div>`,
};

export const Depth: TStory = {
  parameters: { docs: { description: { story: "A soft shadow, from `1` to `5`. `0` removes it." } } },
  render: () => html`
    <div class="eo-cluster eo-gap-4">
      ${[0, 1, 2, 3, 4, 5].map(level => `<div class="eo-depth-${level} eo-p-3">.eo-depth-${level}</div>`).join("\n      ")}
    </div>`,
};

export const ScreenReaders: TStory = {
  name: "Screen readers",
  parameters: {
    docs: {
      description: {
        story: "`.eo-sr-only` is hidden visually and still read aloud. `.eo-sr-only-focusable` is too, until it gets the focus: press <kbd>Tab</kbd> for the skip link.",
      },
    },
  },
  render: () => html`
    <div>
      <a class="eo-sr-only-focusable" href="#content">Skip to content</a>
      <p id="content">Status: <span class="eo-cig eo-green" aria-hidden="true">✓</span><span class="eo-sr-only">done</span></p>
    </div>`,
};
