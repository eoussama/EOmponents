export * from "./components/index.js";
export * from "./composables/index.js";
export * from "./plugins/index.js";

// The runtime API, re-exported so one import covers everything.
export type { IEoConfig, TEoColor, TEoSize, TEoTheme } from "@eoussama/eomponents";
export { classes, configure, cx, getTheme, rememberTheme, setColor, setPrefix, setTheme, setToken, toggleTheme } from "@eoussama/eomponents";
