import type { IColorOnly, IDialogOptions, ITabsOptions } from "@eoussama/eomponents";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { accentCss, classes } from "@eoussama/eomponents";
import { attr, colorArg, html, sizeArg, uid } from "./shared";



const meta: Meta = {
  title: "Components/Dialog, disclosure & tabs",
};

export default meta;

export const Dialog: StoryObj<IDialogOptions & { dismissible: boolean }> = {
  parameters: {
    docs: {
      description: {
        story:
          "Built on the native `<dialog>`: focus trapping, <kbd>Esc</kbd> and the backdrop come from the browser. `data-eo-open=\"<id>\"` opens it, `data-eo-close` closes it, `data-eo-dismissible` also closes on backdrop click — or call `dialog.showModal()` yourself.",
      },
    },
  },
  argTypes: { ...colorArg, ...sizeArg, dismissible: { control: "boolean" } },
  args: { color: "red", size: "md", dismissible: true },
  render: ({ dismissible, ...options }) => {
    const id = uid("dialog");

    return html`
      <button class="eo-btn eo-red" data-eo-open="${id}">Delete project…</button>

      <dialog class="${classes.dialog(options)}"${attr("style", accentCss(options.color))} id="${id}" aria-labelledby="${id}-title"${attr("data-eo-dismissible", dismissible)}>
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
          "Native `<details>`. Disclosures sharing a `name` are mutually exclusive — handled by the browser, no JavaScript.",
      },
    },
  },
  argTypes: colorArg,
  args: { color: "violet" },
  render: ({ color }) => {
    const name = uid("faq");
    const item = (summary: string, body: string, open = false): string => html`
      <details class="${classes.disclosure({ color })}"${attr("style", accentCss(color))} name="${name}"${attr("open", open)}>
        <summary>${summary}</summary>
        <div class="${classes.disclosureBody()}"><p>${body}</p></div>
      </details>`;

    return html`
      <div class="${classes.accordion()}" style="max-width: 36rem">
        ${item("Is it configurable at runtime?", "Yes. Every value is a CSS custom property, so it can change without recompiling.", true)}
        ${item("Does it need JavaScript?", "Only tabs do. Everything else is HTML and CSS.")}
        ${item("Can I rename the prefix?", "Yes: <code class=\"eo-code\">@use \"@eoussama/eomponents\" with ($prefix: \"ui\")</code>.")}
      </div>`;
  },
};

export const Tabs: StoryObj<ITabsOptions> = {
  parameters: {
    docs: {
      description: {
        story:
          "Add `data-eo-tabs` and the runtime wires ids, ARIA attributes, roving focus and <kbd>←</kbd> <kbd>→</kbd> <kbd>Home</kbd> <kbd>End</kbd>. Tabs and panels are matched by order.",
      },
    },
  },
  argTypes: { ...colorArg, vertical: { control: "boolean" }, fill: { control: "boolean" } },
  args: { color: "blue", vertical: false, fill: false },
  render: options => html`
    <div class="${classes.tabs(options)}"${attr("style", accentCss(options.color))} data-eo-tabs>
      <div class="${classes.tabsList()}" role="tablist" aria-label="Frameworks"${attr("aria-orientation", options.vertical ? "vertical" : null)}>
        <button class="${classes.tabsTab()}" role="tab">React</button>
        <button class="${classes.tabsTab()}" role="tab">Vue</button>
        <button class="${classes.tabsTab()}" role="tab">Svelte</button>
        <button class="${classes.tabsTab()}" role="tab" disabled>Angular</button>
      </div>
      <div class="${classes.tabsPanel()}" role="tabpanel"><p><code class="eo-code">npm i @eoussama/eomponents-react</code></p></div>
      <div class="${classes.tabsPanel()}" role="tabpanel"><p><code class="eo-code">npm i @eoussama/eomponents-vue</code></p></div>
      <div class="${classes.tabsPanel()}" role="tabpanel"><p><code class="eo-code">npm i @eoussama/eomponents-svelte</code></p></div>
      <div class="${classes.tabsPanel()}" role="tabpanel"><p><code class="eo-code">npm i @eoussama/eomponents-angular</code></p></div>
    </div>`,
};
