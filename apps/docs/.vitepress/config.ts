import process from "node:process";
import { defineConfig } from "vitepress";



const site = "https://eomponents.ouss.es";
// Set DOCS_BASE when the site is not served from the domain root, for example
// DOCS_BASE=/docs/.
const base = process.env.DOCS_BASE ?? "/";

const tip = "https://to.ouss.es/tip";
const heart = "<svg viewBox=\"0 0 24 24\"><path d=\"M12 21 3.5 12.4a5.4 5.4 0 0 1 0-7.7 5.5 5.5 0 0 1 7.8 0l.7.7.7-.7a5.5 5.5 0 0 1 7.8 0 5.4 5.4 0 0 1 0 7.7Z\"/></svg>";

export default defineConfig({
  base,
  lang: "en",
  title: "EOmponents",
  description: "Vivid lightweight stylesheet. Extensible with CSS or SCSS, configurable at runtime.",
  cleanUrls: true,
  lastUpdated: false,
  sitemap: { hostname: site },
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: `${base}favicon.svg` }],
    ["meta", { name: "theme-color", content: "#428bca" }],
  ],

  markdown: {
    config(md) {
      // ```html demo  → renders the markup live above its own source.
      const fence = md.renderer.rules.fence!;

      md.renderer.rules.fence = (tokens, index, options, env, self) => {
        const token = tokens[index]!;
        const [language, ...flags] = token.info.trim().split(/\s+/);

        if (language !== "html" || !flags.includes("demo")) {
          return fence(tokens, index, options, env, self);
        }

        const padded = flags.includes("flush") ? " eo-demo__preview--flush" : "";

        token.info = "html";

        // Headings inside a preview are part of the demo, not of the page:
        // keep them out of the "On this page" outline. The source shown
        // underneath stays untouched.
        const preview = token.content.replace(/<(h[1-6])\b([^>]*)>/g, (_tag, name: string, attrs: string) =>
          /\bclass="/.test(attrs)
            ? `<${name}${attrs.replace(/\bclass="/, "class=\"ignore-header ")}>`
            : `<${name} class="ignore-header"${attrs}>`);

        return [
          "<div class=\"eo-demo\">",
          `<div class="eo-demo__preview vp-raw${padded}" v-pre>${preview}</div>`,
          fence(tokens, index, options, env, self),
          "</div>",
        ].join("\n");
      };
    },
  },

  themeConfig: {
    logo: { light: "/logo.svg", dark: "/logo-dark.svg" },
    search: { provider: "local" },
    outline: [2, 3],

    nav: [
      { text: "Guide", link: "/guide/getting-started", activeMatch: "/guide/" },
      { text: "Components", link: "/components/button", activeMatch: "/(components|elements|layout)/" },
      { text: "Frameworks", link: "/frameworks/react", activeMatch: "/frameworks/" },
      { text: "Reference", link: "/reference/tokens", activeMatch: "/reference/" },
      {
        text: "Live",
        // Only the published site has these two, so the links are complete. The
        // target keeps the router from looking for a page of the docs.
        items: [
          { text: "Storybook", link: `${site}/storybook/`, target: "_self" },
          { text: "Framework examples", link: `${site}/examples/`, target: "_self" },
        ],
      },
    ],

    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Getting started", link: "/guide/getting-started" },
          { text: "Colors & accents", link: "/guide/colors" },
          { text: "Themes", link: "/guide/themes" },
          { text: "Extending with CSS", link: "/guide/css" },
          { text: "Extending with SCSS", link: "/guide/sass" },
          { text: "Runtime configuration", link: "/guide/runtime" },
          { text: "Accessibility", link: "/guide/accessibility" },
          { text: "Migrating from v1", link: "/guide/migrating" },
        ],
      },
      {
        text: "Components",
        items: [
          { text: "Button & piano", link: "/components/button" },
          { text: "Cig", link: "/components/cig" },
          { text: "Field", link: "/components/field" },
          { text: "Checkbox, radio & switch", link: "/components/choices" },
          { text: "Range, select & file", link: "/components/inputs" },
          { text: "Alert", link: "/components/alert" },
          { text: "Card", link: "/components/card" },
          { text: "Landleg", link: "/components/landleg" },
          { text: "Dialog", link: "/components/dialog" },
          { text: "Disclosure", link: "/components/disclosure" },
          { text: "Tabs", link: "/components/tabs" },
          { text: "Progress & spinner", link: "/components/progress" },
        ],
      },
      {
        text: "Elements & layout",
        items: [
          { text: "Typography", link: "/elements/typography" },
          { text: "Table", link: "/elements/table" },
          { text: "Grid & flow", link: "/layout/grid" },
          { text: "Helpers", link: "/layout/helpers" },
        ],
      },
      {
        text: "Frameworks",
        items: [
          { text: "React", link: "/frameworks/react" },
          { text: "Vue", link: "/frameworks/vue" },
          { text: "Svelte", link: "/frameworks/svelte" },
          { text: "Angular", link: "/frameworks/angular" },
          { text: ".NET (Blazor)", link: "/frameworks/blazor" },
        ],
      },
      {
        text: "Reference",
        items: [
          { text: "Design tokens", link: "/reference/tokens" },
          { text: "Sass API", link: "/reference/sass" },
          { text: "JavaScript API", link: "/reference/javascript" },
        ],
      },
    ],

    socialLinks: [
      { icon: "github", link: "https://github.com/eoussama/eomponents" },
      { icon: { svg: heart }, link: tip, ariaLabel: "Leave a tip" },
    ],

    footer: {
      message: "Released under the Apache-2.0 license.",
      copyright: `Made by <a href="https://ouss.es">Oussama Essamadi</a>. <a href="${tip}">Leave a tip</a>.`,
    },
  },
});
