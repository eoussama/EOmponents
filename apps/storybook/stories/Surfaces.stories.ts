import type { IAlertOptions, IColorOnly, ILandlegOptions } from "@eoussama/eomponents";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { classes } from "@eoussama/eomponents";
import { accent, attr, colorArg, html } from "./shared";



const meta: Meta = {
  title: "Components/Alert, card & landleg",
};

export default meta;

interface IAlertArgs extends IAlertOptions {
  title: string;
  text: string;
}

function alert({ title = "Heads up", text = "Something happened.", ...options }: Partial<IAlertArgs>, role = ""): string {
  return html`
  <div class="${classes.alert(options)}"${accent(options.color)}${attr("role", role)}>
    <p class="${classes.alertTitle()}">${title}</p>
    ${text}
  </div>`;
}

export const Alert: StoryObj<IAlertArgs> = {
  argTypes: { ...colorArg, variant: { control: "inline-radio", options: ["soft", "solid"] } },
  args: { title: "Saved", text: "Your changes are live.", color: "success", variant: "soft" },
  render: args => alert(args, "status"),
};

export const Alerts: StoryObj = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: "Remember the role: `role=\"alert\"` for urgent messages, `role=\"status\"` for polite ones, none for static callouts.",
      },
    },
  },
  render: () => html`
    <div class="eo-stack" style="max-width: 36rem">
      ${alert({ title: "Heads up", text: "A neutral callout with no color." })}
      ${alert({ title: "Did you know?", text: "Tabs are the only component that does not work without the runtime.", color: "info" })}
      ${alert({ title: "Saved", text: "Your changes are live.", color: "success" }, "status")}
      ${alert({ title: "Payment failed", text: "Check the card number and try again.", color: "danger" }, "alert")}
      ${alert({ title: "Maintenance", text: "Back at 14:00.", color: "warning", variant: "solid" })}
    </div>`,
};

export const Card: StoryObj<IColorOnly> = {
  argTypes: colorArg,
  args: { color: "blue" },
  render: ({ color }) => html`
    <article class="${classes.card({ color })}"${accent(color, "max-width: 24rem")}>
      <h3 class="${classes.cardHeader()}">Card title</h3>
      <div class="${classes.cardBody()}">
        <p>Cards group related content. The accent draws the bar along the top edge.</p>
      </div>
      <footer class="${classes.cardFooter()}">
        <button class="eo-btn eo-btn--ghost">Cancel</button>
        <button class="eo-btn eo-blue">Continue</button>
      </footer>
    </article>`,
};

export const CardMedia: StoryObj = {
  name: "Card with media",
  parameters: {
    controls: { disable: true },
    docs: { description: { story: "`.eo-card__media` puts an image or a video over the full width at the top." } },
  },
  render: () => html`
    <article class="${classes.card({ color: "violet" })}" style="max-width: 24rem">
      <img class="${classes.cardMedia()}" src="logo.svg" alt="" style="padding: 2rem; background: var(--eo-surface-2)" />
      <h3 class="${classes.cardHeader()}">Card title</h3>
      <div class="${classes.cardBody()}">
        <p>The picture is decorative here, so its <code class="eo-code">alt</code> is empty.</p>
      </div>
    </article>`,
};

interface ILandlegArgs extends ILandlegOptions {
  title: string;
  subtitle: string;
}

export const Landlegs: StoryObj = {
  parameters: { controls: { disable: true }, layout: "fullscreen" },
  render: () => html`
    <div>
      ${([{ color: "blue" }, { color: "violet", gradient: "linear" }, { color: "orange", gradient: "radial", align: "start" }] as const)
        .map(options => `<header class="${classes.landleg({ size: "sm", ...options })}"><h2 class="${classes.landlegTitle()}">${"gradient" in options ? options.gradient : "flat"}</h2></header>`)
        .join("\n      ")}
    </div>`,
};

export const Landleg: StoryObj<ILandlegArgs> = {
  parameters: {
    layout: "fullscreen",
    docs: { description: { story: "The big landing banner. Sizes: `sm` (200px), default (400px), `lg` (600px) and `full` (the viewport)." } },
  },
  argTypes: {
    ...colorArg,
    size: { control: "inline-radio", options: ["sm", "md", "lg", "full"] },
    gradient: { control: "inline-radio", options: [undefined, "linear", "radial"] },
    align: { control: "inline-radio", options: ["center", "start"] },
  },
  args: { title: "Vivid lightweight stylesheet", subtitle: "Flat colors, chunky keys, and nothing you have to fight.", color: "dark", size: "md", gradient: "radial", align: "center" },
  render: ({ title, subtitle, ...options }) => html`
    <header class="${classes.landleg(options)}"${accent(options.color)}>
      <h1 class="${classes.landlegTitle()}">${title}</h1>
      <p class="${classes.landlegSubtitle()}">${subtitle}</p>
      <div class="${classes.landlegActions()}">
        <a class="eo-btn eo-btn--lg eo-yellow" href="#">Get started</a>
        <a class="eo-btn eo-btn--lg" href="#">Components</a>
      </div>
    </header>`,
};
