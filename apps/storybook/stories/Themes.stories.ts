import type { Meta, StoryObj } from "@storybook/html-vite";
import { html } from "./shared";



const meta: Meta = {
  title: "Foundations/Themes",
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Themes are sets of surface, text and border tokens selected with `data-eo-theme`. Use it on `<html>` for the whole page or on any element for a themed island. `auto` follows the operating system.",
      },
    },
  },
};

export default meta;
type TStory = StoryObj;

function sample(theme: string): string {
  return html`
  <section data-eo-theme="${theme}" style="padding: var(--eo-space-4); background: var(--eo-surface); border: 1px solid var(--eo-border); border-radius: var(--eo-radius-lg)">
    <p class="eo-txt-muted eo-txt-sm" style="margin-top: 0">data-eo-theme="${theme}"</p>
    <div class="eo-cluster">
      <button class="eo-btn">Default</button>
      <button class="eo-btn eo-blue">Blue</button>
      <button class="eo-btn eo-btn--invert eo-red">Invert</button>
      <span class="eo-cig eo-cig--invert eo-green">soft</span>
      <label class="eo-check"><input type="checkbox" role="switch" class="eo-switch eo-green" checked /> Switch</label>
    </div>
    <div class="eo-alert eo-info eo-mt-3">Surfaces, text and borders all follow the theme.</div>
  </section>`;
}

export const SideBySide: TStory = {
  name: "Side by side",
  render: () => html`
    <div class="eo-row eo-row--auto" style="--eo-col-min: min(20rem, 100%)">
      ${sample("light")}
      ${sample("dark")}
      ${sample("auto")}
    </div>`,
};

export const YourOwn: TStory = {
  name: "Your own",
  parameters: {
    docs: { description: { story: "A theme is one rule that sets every theme token. This one is called `ocean`." } },
  },
  render: () => html`
    <style>
      [data-eo-theme="ocean"] {
        color-scheme: dark;
        --eo-surface: #02202b;
        --eo-surface-2: #063242;
        --eo-surface-3: #0b4257;
        --eo-text: #e0fbff;
        --eo-text-muted: #8fc4d0;
        --eo-border: #135468;
        --eo-neutral: #135468;
        --eo-key-light: rgb(255 255 255 / 0.16);
        --eo-ink-l: 0.88;
        --eo-edge-l: max(l, 0.6);
        --eo-focus: #5bc0de;
        --eo-link: #5bc0de;
        --eo-link-visited: #c49cec;
        --eo-link-hover: #8fdcf3;
        --eo-shadow: rgb(0 0 0 / 0.5);
        --eo-backdrop: rgb(0 0 0 / 0.65);
      }
    </style>
    ${sample("ocean")}`,
};

export const Toggle: TStory = {
  parameters: {
    docs: { description: { story: "With the runtime loaded, any button with `data-eo-theme-toggle` switches the page between light and dark." } },
  },
  render: () => html`<button class="eo-btn" data-eo-theme-toggle>Toggle theme</button>`,
};
