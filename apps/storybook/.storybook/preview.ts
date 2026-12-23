import type { HtmlRenderer, Preview } from "@storybook/html-vite";
import { autoInit } from "@eoussama/eomponents";

import { withThemeByDataAttribute } from "@storybook/addon-themes";
import "@eoussama/eomponents/css";
import "./preview.css";



const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    controls: { expanded: true, sort: "requiredFirst" },
    docs: { source: { language: "html" } },
    a11y: { test: "error" },
  },
  decorators: [
    // Tabs, range fills and dialog triggers are wired from markup.
    (story, context) => {
      const result = story();

      queueMicrotask(() => autoInit(context.canvasElement));

      return result;
    },
    withThemeByDataAttribute<HtmlRenderer>({
      themes: { light: "light", dark: "dark", auto: "auto" },
      defaultTheme: "light",
      attributeName: "data-eo-theme",
    }),
  ],
};

export default preview;
