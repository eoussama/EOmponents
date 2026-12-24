import type { Meta, StoryObj } from "@storybook/html-vite";
import { configure } from "@eoussama/eomponents";
import { html, uid } from "./shared";



interface ITokenArgs {
  radius: number;
  keyDepth: number;
  blue: string;
  spacing: number;
  font: string;
}

let restore: (() => void) | undefined;

const ROBOTO = "\"Roboto\", system-ui, -apple-system, \"Segoe UI\", Arial, sans-serif";

const meta: Meta<ITokenArgs> = {
  title: "Foundations/Tokens",
  // The other stories share the page, and keep the tokens as they are.
  beforeEach: () => () => {
    restore?.();
    restore = undefined;
  },
  parameters: {
    docs: {
      description: {
        component:
          "Colors, fonts, radii, spacing and the key depth are custom properties, so the library is configurable **at runtime**. The controls below call `configure()`; nothing is recompiled.",
      },
    },
  },
  argTypes: {
    radius: { control: { type: "range", min: 0, max: 24, step: 1 }, description: "`--eo-radius` (px), with `--eo-radius-lg` in proportion" },
    keyDepth: { control: { type: "range", min: 0, max: 8, step: 1 }, description: "`--eo-key-depth` (px)" },
    spacing: { control: { type: "range", min: 0.5, max: 2, step: 0.25 }, description: "`--eo-space-3` (rem)" },
    blue: { control: "color", description: "`--eo-color-blue`" },
    font: {
      control: "select",
      options: [ROBOTO, "Georgia, serif", "ui-monospace, monospace"],
      description: "`--eo-font`",
    },
  },
  args: { radius: 3, keyDepth: 3, spacing: 1, blue: "#428bca", font: ROBOTO },
};

export default meta;
type TStory = StoryObj<ITokenArgs>;

export const Playground: TStory = {
  render: ({ radius, keyDepth, spacing, blue, font }) => {
    const id = uid("token");
    const config = {
      colors: { blue },
      // In the proportion of the defaults, 3px and 10px.
      tokens: { "radius": `${radius}px`, "radius-lg": `${Math.round(radius * 10 / 3)}px`, "key-depth": `${keyDepth}px`, font },
      spacing: { 3: `${spacing}rem` },
    };

    restore?.();
    restore = configure(config);

    return html`
      <div class="eo-stack" style="font-family: var(--eo-font)">
        <div class="eo-cluster">
          <button class="eo-btn eo-blue">Primary</button>
          <button class="eo-btn">Default</button>
          <button class="eo-btn eo-btn--invert eo-blue">Invert</button>
          <span class="eo-cig eo-blue">blue</span>
          <kbd class="eo-kbd">Ctrl</kbd>
        </div>
        <div class="eo-field eo-blue">
          <div class="eo-field__box">
            <input class="eo-field__input" id="${id}" placeholder=" " value="Rounded by --eo-radius" />
            <label class="eo-field__label" for="${id}">Field</label>
          </div>
        </div>
        <div class="eo-alert eo-blue">
          <p class="eo-alert__title">Runtime configuration</p>
          <pre class="eo-code eo-code--block" tabindex="0">configure(${JSON.stringify(config, null, 2)});</pre>
        </div>
      </div>`;
  },
};

const tokens: Array<[string, string]> = [
  ["--eo-font", "Font stack for text"],
  ["--eo-font-mono", "Font stack for code"],
  ["--eo-font-size", "Base size"],
  ["--eo-line-height", "Base line height"],
  ["--eo-radius", "Corners of controls"],
  ["--eo-radius-lg", "Corners of surfaces"],
  ["--eo-radius-pill", "Fully rounded"],
  ["--eo-border-width", "Borders of controls and surfaces"],
  ["--eo-key-depth", "Height of the edge under buttons and keys"],
  ["--eo-focus-width", "Thickness of the focus ring"],
  ["--eo-focus-offset", "Gap between an element and its focus ring"],
  ["--eo-duration", "Transitions"],
  ["--eo-duration-slow", "For your own transitions"],
  ["--eo-ease", "Easing of the transitions"],
  ["--eo-container", "Width of .eo-container"],
  ["--eo-space-0 … --eo-space-6", "Spacing scale"],
  ["--eo-color-<name>", "Palette colors and their aliases"],
  ["--eo-on-<name>", "Text that is readable on that color"],
  ["--eo-surface", "Page background"],
  ["--eo-surface-2", "Raised or muted areas"],
  ["--eo-surface-3", "Tracks and wells"],
  ["--eo-text", "Text"],
  ["--eo-text-muted", "Secondary text"],
  ["--eo-border", "Borders and dividers"],
  ["--eo-neutral", "Face of uncolored buttons and cigs"],
  ["--eo-on-neutral", "Text on that face"],
  ["--eo-key-light", "Highlight along the top of buttons and keys"],
  ["--eo-ink-l", "Lightness of colored text on surfaces"],
  ["--eo-edge-l", "Lightness of borders that must stand out"],
  ["--eo-focus", "Color of the focus ring"],
  ["--eo-link, --eo-link-visited, --eo-link-hover", "Links"],
  ["--eo-shadow", "Shadow color"],
  ["--eo-backdrop", "Dialog backdrop"],
];

export const Reference: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-table-wrap" tabindex="0" role="region" aria-label="Design tokens">
      <table class="eo-table eo-table--striped">
        <thead><tr><th>Custom property</th><th>Purpose</th></tr></thead>
        <tbody>
          ${tokens.map(([name, purpose]) => `<tr><td><code class="eo-code">${name.replaceAll("<", "&lt;")}</code></td><td>${purpose}</td></tr>`).join("\n")}
        </tbody>
      </table>
    </div>`,
};
