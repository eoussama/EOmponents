import type { Meta, StoryObj } from "@storybook/html-vite";
import { configure } from "@eoussama/eomponents";
import { html } from "./shared";



interface ITokenArgs {
  radius: number;
  keyDepth: number;
  blue: string;
  spacing: number;
  font: string;
}

let restore: (() => void) | undefined;

const meta: Meta<ITokenArgs> = {
  title: "Foundations/Tokens",
  parameters: {
    docs: {
      description: {
        component:
          "Every design decision is a custom property, so the library is configurable **at runtime**. The controls below call `configure()` — nothing is recompiled.",
      },
    },
  },
  argTypes: {
    radius: { control: { type: "range", min: 0, max: 24, step: 1 }, description: "`--eo-radius` (px)" },
    keyDepth: { control: { type: "range", min: 0, max: 8, step: 1 }, description: "`--eo-key-depth` (px)" },
    spacing: { control: { type: "range", min: 0.5, max: 2, step: 0.25 }, description: "`--eo-space-3` (rem)" },
    blue: { control: "color", description: "`--eo-color-blue`" },
    font: {
      control: "select",
      options: ["\"Roboto\", system-ui, sans-serif", "Georgia, serif", "ui-monospace, monospace"],
      description: "`--eo-font`",
    },
  },
  args: { radius: 3, keyDepth: 3, spacing: 1, blue: "#428bca", font: "\"Roboto\", system-ui, sans-serif" },
};

export default meta;
type TStory = StoryObj<ITokenArgs>;

export const Playground: TStory = {
  render: ({ radius, keyDepth, spacing, blue, font }) => {
    restore?.();
    restore = configure({
      colors: { blue },
      tokens: { "radius": `${radius}px`, "radius-lg": `${radius * 3}px`, "key-depth": `${keyDepth}px`, font },
      spacing: { 3: `${spacing}rem` },
    });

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
            <input class="eo-field__input" id="token-field" placeholder=" " value="Rounded by --eo-radius" />
            <label class="eo-field__label" for="token-field">Field</label>
          </div>
        </div>
        <div class="eo-alert eo-blue">
          <p class="eo-alert__title">Runtime configuration</p>
          configure({ colors: { blue: '${blue}' }, tokens: { radius: '${radius}px', 'key-depth': '${keyDepth}px' } })
        </div>
      </div>`;
  },
};

const tokens: Array<[string, string]> = [
  ["--eo-font", "Font stack for text"],
  ["--eo-font-mono", "Font stack for code"],
  ["--eo-radius", "Corner radius of controls"],
  ["--eo-radius-lg", "Corner radius of surfaces"],
  ["--eo-key-depth", "Height of the edge under buttons and keys"],
  ["--eo-duration", "Transition duration"],
  ["--eo-focus", "Color of the focus ring"],
  ["--eo-surface", "Page background"],
  ["--eo-surface-2", "Raised / muted background"],
  ["--eo-surface-3", "Tracks and wells"],
  ["--eo-text", "Text color"],
  ["--eo-text-muted", "Secondary text color"],
  ["--eo-border", "Border color"],
  ["--eo-neutral", "Face of uncolored buttons"],
  ["--eo-space-1 … --eo-space-6", "Spacing scale"],
];

export const Reference: TStory = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-table-wrap">
      <table class="eo-table eo-table--striped">
        <thead><tr><th>Custom property</th><th>Purpose</th></tr></thead>
        <tbody>
          ${tokens.map(([name, purpose]) => `<tr><td><code class="eo-code">${name}</code></td><td>${purpose}</td></tr>`).join("\n")}
        </tbody>
      </table>
    </div>`,
};
