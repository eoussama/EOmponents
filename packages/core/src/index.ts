export { getPrefix, setPrefix, prop, cls, data } from './prefix';
export {
  CONTRAST_THRESHOLD,
  accentCss,
  accentStyle,
  contrast,
  isPaletteName,
  luminance,
  onColor,
  parseColor,
  toOklch,
  type Rgb,
} from './color';
export {
  accentClass,
  block,
  classes,
  cx,
  element,
  type AlertOptions,
  type BtnOptions,
  type CigOptions,
  type ClassValue,
  type ColorOnly,
  type DialogOptions,
  type EoColor,
  type EoPaletteColor,
  type EoSize,
  type FieldOptions,
  type LandlegOptions,
  type PianoOptions,
  type SelectOptions,
  type SizeOnly,
  type SpinnerOptions,
  type TabsOptions,
} from './classes';
export {
  THEME_EVENT,
  getTheme,
  onThemeChange,
  rememberTheme,
  resolveTheme,
  setTheme,
  toggleTheme,
  type EoTheme,
  type ThemeChangeDetail,
} from './theme';
export {
  configure,
  getToken,
  setColor,
  setToken,
  unsetColor,
  unsetToken,
  type EoConfig,
} from './config';
export {
  TABS_EVENT,
  tabs,
  type TabsBehaviourOptions,
  type TabsChangeDetail,
  type TabsController,
} from './behaviours/tabs';
export {
  dialog,
  isBackdropClick,
  type DialogBehaviourOptions,
  type DialogController,
} from './behaviours/dialog';
export { rangePercent, syncRange } from './behaviours/range';
export { autoInit } from './auto';
