import type { IColorOnly, IDialogOptions, ITabsOptions } from "@eoussama/eomponents";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { classes } from "@eoussama/eomponents";
import { accent, attr, colorArg, html, sizeArg, uid } from "./shared";



const meta: Meta = {
  title: "Components/Dialog, disclosure & tabs",
};

export default meta;

export const Dialog: StoryObj<IDialogOptions & { dismissible: boolean }> = {
  parameters: {
    docs: {
      description: {
        story:
          "Built on the native `<dialog>`: focus trapping, <kbd>Esc</kbd> and the backdrop come from the browser. `data-eo-open=\"<id>\"` opens it, `data-eo-close` closes it, `data-eo-dismissible` also closes on backdrop click. Or call `dialog.showModal()` yourself.",
      },
    },
  },
  argTypes: { ...colorArg, ...sizeArg, dismissible: { control: "boolean" } },
  args: { color: "red", size: "md", dismissible: true },
  render: ({ dismissible, ...options }) => {
    const id = uid("dialog");

    return html`
      <button class="eo-btn eo-red" data-eo-open="${id}">Delete project…</button>

      <dialog class="${classes.dialog(options)}"${accent(options.color)} id="${id}" aria-labelledby="${id}-title"${attr("data-eo-dismissible", dismissible)}>
        <header class="${classes.dialogHeader()}">
          <h2 class="${classes.dialogTitle()}" id="${id}-title">Delete project?</h2>
          <button class="${classes.dialogClose()}" aria-label="Close" data-eo-close>×</button>
        </header>
        <div class="${classes.dialogBody()}">
          <p>This removes the project and everything in it. It cannot be undone.</p>
        </div>
        <footer class="${classes.dialogFooter()}">
          <button class="eo-btn eo-btn--ghost" data-eo-close>Cancel</button>
          <button class="eo-btn eo-red" data-eo-close="deleted">Delete</button>
        </footer>
      </dialog>`;
  },
};

export const Disclosure: StoryObj<IColorOnly> = {
  parameters: {
    docs: {
      description: {
        story:
          "Native `<details>`. The browser keeps only one of the disclosures that share a `name` open, without JavaScript.",
      },
    },
  },
  argTypes: colorArg,
  args: { color: "violet" },
  render: ({ color }) => {
    const name = uid("faq");
    const item = (summary: string, body: string, open = false): string => html`
      <details class="${classes.disclosure({ color })}"${accent(color)} name="${name}"${attr("open", open)}>
        <summary>${summary}</summary>
        <div class="${classes.disclosureBody()}"><p>${body}</p></div>
      </details>`;

    return html`
      <div class="${classes.accordion()}" style="max-width: 36rem">
        ${item("Is it configurable at runtime?", "Yes. Colors, radii and spacing are CSS custom properties, so they can change without recompiling.", true)}
        ${item("Does it need JavaScript?", "Not this one. Tabs do, and so does opening a dialog.")}
        ${item("Can I rename the prefix?", "Yes: <code class=\"eo-code\">@use \"@eoussama/eomponents\" with ($prefix: \"ui\")</code>.")}
      </div>`;
  },
};

function tabs(options: ITabsOptions): string {
  const packages: Array<[framework: string, install: string]> = [
    ["React", "npm i @eoussama/eomponents-react"],
    ["Vue", "npm i @eoussama/eomponents-vue"],
    ["Svelte", "npm i @eoussama/eomponents-svelte"],
    ["Angular", "npm i @eoussama/eomponents-angular"],
    ["Blazor", "dotnet add package EOmponents.Blazor"],
  ];

  return html`
    <div class="${classes.tabs(options)}"${accent(options.color)} data-eo-tabs>
      <div class="${classes.tabsList()}" role="tablist" aria-label="Frameworks">
        ${packages.map(([framework]) => `<button class="${classes.tabsTab()}" role="tab">${framework}</button>`).join("\n        ")}
        <button class="${classes.tabsTab()}" role="tab" disabled>Soon</button>
      </div>
      ${packages.map(([, install]) => `<div class="${classes.tabsPanel()}" role="tabpanel"><p><code class="eo-code">${install}</code></p></div>`).join("\n      ")}
      <div class="${classes.tabsPanel()}" role="tabpanel"><p>Nothing here yet.</p></div>
    </div>`;
}

export const Tabs: StoryObj<ITabsOptions> = {
  parameters: {
    docs: {
      description: {
        story:
          "Add `data-eo-tabs` and the runtime wires ids, ARIA attributes, roving focus and <kbd>←</kbd> <kbd>→</kbd> (<kbd>↑</kbd> <kbd>↓</kbd> when vertical) <kbd>Home</kbd> <kbd>End</kbd>. Tabs and panels are matched by order.",
      },
    },
  },
  argTypes: { ...colorArg, vertical: { control: "boolean" }, fill: { control: "boolean" } },
  args: { color: "blue", vertical: false, fill: false },
  render: tabs,
};

export const TabsLayouts: StoryObj = {
  name: "Tabs, vertical and filled",
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-stack eo-gap-5">
      ${tabs({ color: "green", vertical: true })}
      ${tabs({ color: "orange", fill: true })}
    </div>`,
};
