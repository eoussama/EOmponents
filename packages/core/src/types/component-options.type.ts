import type { TEoColor } from "./color.type";
import type { TEoSize } from "./size.type";



export interface IBtnOptions {
  color?: TEoColor;
  variant?: "solid" | "invert" | "ghost" | "flat";
  size?: TEoSize;
  block?: boolean;
  icon?: boolean;
}

export interface IPianoOptions {
  color?: TEoColor;
  vertical?: boolean;
  block?: boolean;
}

export interface ICigOptions {
  color?: TEoColor;
  variant?: "solid" | "invert";
  size?: TEoSize;
  round?: boolean;
}

export interface IFieldOptions {
  color?: TEoColor;
  block?: boolean;
  invalid?: boolean;
}

export interface ISelectOptions {
  color?: TEoColor;
  size?: TEoSize;
  block?: boolean;
}

export interface IAlertOptions {
  color?: TEoColor;
  variant?: "soft" | "solid";
}

export interface ILandlegOptions {
  color?: TEoColor;
  size?: TEoSize | "full";
  gradient?: "linear" | "radial";
  align?: "center" | "start";
}

export interface IDialogOptions {
  color?: TEoColor;
  size?: TEoSize;
}

export interface ITabsOptions {
  color?: TEoColor;
  vertical?: boolean;
  fill?: boolean;
}

export interface IColorOnly {
  color?: TEoColor;
}

export interface ISizeOnly {
  size?: TEoSize;
}

export interface ISpinnerOptions {
  color?: TEoColor;
  size?: TEoSize;
}
