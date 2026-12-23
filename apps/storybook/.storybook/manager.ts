import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";



addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "EOmponents",
    brandImage: "logo.svg",
    brandUrl: "https://github.com/eoussama/eomponents",
    colorPrimary: "#428bca",
    colorSecondary: "#428bca",
    fontBase: "\"Roboto\", system-ui, sans-serif",
    appBorderRadius: 3,
  }),
});
