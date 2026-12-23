import type { TNullable, TUnsafe } from "@eoussama/core";
import type { IAlertOptions, IBtnOptions, ICigOptions, IColorOnly, IDialogOptions, IFieldOptions, ILandlegOptions, IPianoOptions, ISelectOptions, ISizeOnly, ISpinnerOptions, ITabsOptions, TClassValue, TEoColor, TEoSize } from "../types";
import { isPaletteName } from "./color.helper";
import { cls } from "./prefix.helper";

type TModifiers = Record<string, unknown>;

/**
 * @description
 * Joins class names, skipping falsy values. Accepts strings, arrays and `{ name: condition }` maps.
 *
 * @param values - The class values to join.
 * @returns The class names, separated by spaces.
 */
export function cx(...values: TClassValue[]): string {
  const out: string[] = [];

  for (const value of values) {
    if (!value) {
      continue;
    }

    if (typeof value === "string" || typeof value === "number") {
      out.push(String(value));
    }
    else if (Array.isArray(value)) {
      const nested = cx(...value);

      if (nested) {
        out.push(nested);
      }
    }
    else {
      for (const [name, enabled] of Object.entries(value)) {
        if (enabled) {
          out.push(name);
        }
      }
    }
  }

  return out.join(" ");
}

/**
 * @description
 * The accent class for a palette name (`blue` → `eo-blue`), or `''` for CSS colors.
 *
 * @param color - A palette name or any CSS color.
 * @returns The class, or an empty string when the color is applied inline.
 */
export function accentClass(color: TUnsafe<TEoColor>): string {
  return color && isPaletteName(color) ? cls(color) : "";
}

/**
 * @description
 * Class names of a component: `block('btn', { lg: true }, 'blue')` → `eo-btn eo-btn--lg eo-blue`.
 *
 * @param name - The component, without its prefix.
 * @param modifiers - Modifiers mapped to whether they apply.
 * @param color - A palette name or any CSS color.
 * @returns The class names of the component.
 */
export function block(name: string, modifiers?: TModifiers, color?: TNullable<TEoColor>): string {
  const base = cls(name);

  return cx(
    base,
    Object.entries(modifiers ?? {}).map(([modifier, enabled]) => (enabled ? `${base}--${modifier}` : null)),
    accentClass(color),
  );
}

/**
 * @description
 * Class name of a component's part: `element('field', 'input')` → `eo-field__input`.
 *
 * @param blockName - The component the part belongs to.
 * @param name - The part.
 * @returns The class name of the part.
 */
export function element(blockName: string, name: string): string {
  return `${cls(blockName)}__${name}`;
}

const size = (value: TEoSize | undefined): TModifiers => ({ sm: value === "sm", lg: value === "lg" });

/**
 * @description
 * Class-name builders for every component. They are what the framework
 * packages use internally, and are handy in templates of any kind.
 *
 * @example
 * classes.btn({ color: 'blue', size: 'lg' })  // "eo-btn eo-btn--lg eo-blue"
 */
export const classes = {
  btn: (o: IBtnOptions = {}) =>
    block(
      "btn",
      {
        invert: o.variant === "invert",
        ghost: o.variant === "ghost",
        flat: o.variant === "flat",
        ...size(o.size),
        block: o.block,
        icon: o.icon,
      },
      o.color,
    ),

  piano: (o: IPianoOptions = {}) => block("piano", { vertical: o.vertical, block: o.block }, o.color),

  cig: (o: ICigOptions = {}) =>
    block("cig", { invert: o.variant === "invert", round: o.round, ...size(o.size) }, o.color),

  field: (o: IFieldOptions = {}) => block("field", { block: o.block, invalid: o.invalid }, o.color),
  fieldBox: () => element("field", "box"),
  fieldInput: () => element("field", "input"),
  fieldLabel: () => element("field", "label"),
  fieldHint: () => element("field", "hint"),
  fieldError: () => element("field", "error"),

  check: (o: ISizeOnly = {}) => block("check", size(o.size)),
  checkbox: (o: IColorOnly = {}) => block("checkbox", undefined, o.color),
  radio: (o: IColorOnly = {}) => block("radio", undefined, o.color),
  switch: (o: IColorOnly = {}) => block("switch", undefined, o.color),
  range: (o: IColorOnly = {}) => block("range", undefined, o.color),
  select: (o: ISelectOptions = {}) => block("select", { ...size(o.size), block: o.block }, o.color),
  file: (o: IColorOnly = {}) => block("file", undefined, o.color),

  alert: (o: IAlertOptions = {}) => block("alert", { solid: o.variant === "solid" }, o.color),
  alertTitle: () => element("alert", "title"),

  card: (o: IColorOnly = {}) => block("card", undefined, o.color),
  cardMedia: () => element("card", "media"),
  cardHeader: () => element("card", "header"),
  cardBody: () => element("card", "body"),
  cardFooter: () => element("card", "footer"),

  landleg: (o: ILandlegOptions = {}) =>
    block(
      "landleg",
      {
        ...size(o.size === "full" ? undefined : o.size),
        full: o.size === "full",
        linear: o.gradient === "linear",
        radial: o.gradient === "radial",
        start: o.align === "start",
      },
      o.color,
    ),
  landlegTitle: () => element("landleg", "title"),
  landlegSubtitle: () => element("landleg", "subtitle"),
  landlegActions: () => element("landleg", "actions"),

  dialog: (o: IDialogOptions = {}) => block("dialog", size(o.size), o.color),
  dialogHeader: () => element("dialog", "header"),
  dialogTitle: () => element("dialog", "title"),
  dialogClose: () => element("dialog", "close"),
  dialogBody: () => element("dialog", "body"),
  dialogFooter: () => element("dialog", "footer"),

  disclosure: (o: IColorOnly = {}) => block("disclosure", undefined, o.color),
  disclosureBody: () => element("disclosure", "body"),
  accordion: () => cls("accordion"),

  tabs: (o: ITabsOptions = {}) => block("tabs", { vertical: o.vertical, fill: o.fill }, o.color),
  tabsList: () => element("tabs", "list"),
  tabsTab: () => element("tabs", "tab"),
  tabsPanel: () => element("tabs", "panel"),

  progress: (o: IColorOnly = {}) => block("progress", undefined, o.color),
  spinner: (o: ISpinnerOptions = {}) => block("spinner", size(o.size), o.color),
} as const;
