import type { Meta, StoryObj } from "@storybook/html-vite";
import { block, classes } from "@eoussama/eomponents";
import { html, palette, uid } from "./shared";



const meta: Meta = {
  title: "Foundations/Every color",
  // A test sheet: too long to be part of the documentation.
  tags: ["!autodocs"],
  parameters: {
    controls: { disable: true },
  },
};

export default meta;
type TStory = StoryObj;
type TColor = (typeof palette)[number] | undefined;

const accents: TColor[] = [undefined, ...palette];
const named = (color: TColor): string => color ?? "default";
// The text helpers of the other two are for a background of your own.
const adapts = (color: TColor): boolean => !!color && color !== "light" && color !== "dark";

// Text with a color of its own, inside something else.
const asides = html`<span class="eo-txt-muted">muted</span> <span class="eo-txt-red">red</span>`;

/**
 * @description
 * Two tabs, the first one selected.
 *
 * @param label - What the tabs are for.
 * @param color - The color of the tabs.
 * @returns The markup.
 */
function tabs(label: string, color?: TColor): string {
  return html`
    <div class="${classes.tabs({ color })}" data-eo-tabs>
      <div class="${classes.tabsList()}" role="tablist" aria-label="${label}">
        <button class="${classes.tabsTab()}" role="tab">Selected</button>
        <button class="${classes.tabsTab()}" role="tab">Tab</button>
      </div>
      <div class="${classes.tabsPanel()}" role="tabpanel">First</div>
      <div class="${classes.tabsPanel()}" role="tabpanel">Second</div>
    </div>`;
}

/**
 * @description
 * What sits directly on a surface, and has to be readable on it.
 *
 * @param color - The color of the surface, for the names of the controls.
 * @returns The markup.
 */
function contents(color: TColor): string {
  return html`
    <p>Text, <a class="eo-link" href="#">a link</a> and <span class="eo-txt-muted">a remark</span></p>
    <div class="eo-cluster">
      <button class="${classes.btn({ variant: "ghost" })}">Ghost</button>
      <button class="${classes.btn({ variant: "ghost", color: "red" })}">Red ghost</button>
      <button class="${classes.btn({ variant: "ghost" })}" aria-pressed="true">Ghost pressed</button>
      <button class="${classes.btn({ variant: "invert", color: "blue" })}">Invert</button>
      <span class="eo-txt-green">Green text</span>
      <button class="${classes.btn()}">Button ${asides}</button>
      <button class="${classes.btn({ color: "blue" })}">Blue ${asides}</button>
      <span class="${classes.cig()}">Cig ${asides}</span>
      <kbd class="eo-kbd">Esc ${asides}</kbd>
      <input type="checkbox" class="eo-checkbox" aria-label="On ${named(color)}" />
      <code class="eo-code">Code, <a class="eo-link" href="#">link</a></code>
    </div>
    <a class="${classes.card()}" href="#"><span class="${classes.cardBody()}">A card that is a link</span></a>
    <table class="eo-table eo-table--striped eo-table--hover">
      <tbody>
        <tr><td>Row, <a class="eo-link" href="#">link</a></td></tr>
        <tr><td>Stripe, <a class="eo-link" href="#">link</a></td></tr>
      </tbody>
    </table>
    ${tabs(`On ${named(color)}`)}`;
}

function controls(color: TColor): string {
  const id = uid("matrix");
  const name = named(color);

  return html`
  <section class="eo-stack" aria-label="${name}">
    <h2 class="eo-txt-lg">${name}</h2>
    <div class="eo-cluster">
      <button class="${classes.btn({ color })}">Solid</button>
      <button class="${classes.btn({ color })}" aria-pressed="true">Pressed</button>
      <button class="${classes.btn({ color, variant: "invert" })}">Invert</button>
      <button class="${classes.btn({ color, variant: "ghost" })}">Ghost</button>
      <button class="${classes.btn({ color, variant: "ghost" })}" aria-pressed="true">Ghost pressed</button>
      <button class="${classes.btn({ color, variant: "flat" })}">Flat</button>
      <span class="${classes.cig({ color })}">Cig</span>
      <span class="${classes.cig({ color, variant: "invert" })}">Cig</span>
      <kbd class="${block("kbd", undefined, color)}">Esc</kbd>
      <mark class="${block("mark", undefined, color)}">mark</mark>
      ${adapts(color) && html`<span class="eo-txt-${color}">Text</span>`}
    </div>
    <div class="eo-cluster">
      <input type="checkbox" class="${classes.checkbox({ color })}" aria-label="${name}, off" />
      <input type="checkbox" class="${classes.checkbox({ color })}" aria-label="${name}, on" checked />
      <input type="radio" class="${classes.radio({ color })}" name="${id}" aria-label="${name}, off" />
      <input type="radio" class="${classes.radio({ color })}" name="${id}" aria-label="${name}, on" checked />
      <input type="checkbox" role="switch" class="${classes.switch({ color })}" aria-label="${name}, off" />
      <input type="checkbox" role="switch" class="${classes.switch({ color })}" aria-label="${name}, on" checked />
      <select class="${classes.select({ color })}" aria-label="${name}"><option>Select</option></select>
      <div class="${classes.field({ color })}">
        <div class="${classes.fieldBox()}">
          <input class="${classes.fieldInput()}" id="${id}" placeholder=" " value="Value" />
          <label class="${classes.fieldLabel()}" for="${id}">Field</label>
        </div>
        <p class="${classes.fieldHint()}">Hint</p>
      </div>
    </div>
    <input type="range" class="${classes.range({ color })}" aria-label="${name}" value="60" />
    <progress class="${classes.progress({ color })}" aria-label="${name}" value="60" max="100"></progress>
    ${tabs(name, color)}
    <blockquote class="${block("quote", undefined, color)}">Quote</blockquote>
    <table class="${block("table", { hover: true }, color)}">
      <thead><tr><th>Head, <a class="eo-link" href="#">link</a></th></tr></thead>
      <tbody><tr><td>Cell, <a class="eo-link" href="#">link</a></td></tr></tbody>
    </table>
  </section>`;
}

function surfaces(color: TColor): string {
  const name = named(color);

  return html`
  <section class="eo-stack" aria-label="${name}">
    <h2 class="eo-txt-lg">${name}</h2>
    <div class="${classes.alert({ color })}">
      <p class="${classes.alertTitle()}">Soft alert</p>
      ${contents(color)}
    </div>
    <div class="${classes.alert({ color, variant: "solid" })}">
      <p class="${classes.alertTitle()}">Solid alert</p>
      ${contents(color)}
    </div>
    <div class="${classes.landleg({ color, size: "sm" })}">
      <h3 class="${classes.landlegTitle()}">Landleg</h3>
      ${contents(color)}
      <div class="${classes.card()}"><div class="${classes.cardBody()}">${contents(color)}</div></div>
    </div>
    ${color && html`<div class="eo-bg-${color} eo-p-3">${contents(color)}</div>`}
  </section>`;
}

export const Controls: TStory = {
  render: () => html`<div class="eo-stack">${accents.map(controls).join("\n")}</div>`,
};

export const Surfaces: TStory = {
  render: () => html`<div class="eo-stack">${accents.map(surfaces).join("\n")}</div>`,
};
