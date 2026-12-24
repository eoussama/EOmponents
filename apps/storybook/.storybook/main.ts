import type { StorybookConfig } from "@storybook/html-vite";



const config: StorybookConfig = {
  framework: "@storybook/html-vite",
  staticDirs: ["../../docs/public"],
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.ts"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@storybook/addon-themes"],
  storySorts: [
    {
      order: [
        "Introduction",
        "Foundations",
        ["Colors", "Tokens", "Themes"],
        "Components",
        [
          "Button",
          "Cig",
          "Field",
          "Checkbox, radio & switch",
          "Range, select & file",
          "Alert, card & landleg",
          "Dialog, disclosure & tabs",
          "Progress & spinner",
        ],
        "Elements",
        "Layout",
        ["Grid & flow", "Helpers"],
      ],
    },
  ],
  core: { disableTelemetry: true },
};

export default config;
