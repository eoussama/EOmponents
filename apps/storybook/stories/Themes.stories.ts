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
    <div class="eo-row eo-row--auto" style="--eo-col-min: 20rem">
      ${sample("light")}
      ${sample("dark")}
    </div>`,
};
