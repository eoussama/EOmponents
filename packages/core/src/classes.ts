import { isPaletteName } from './color';
import { cls } from './prefix';

/** Colours of the default palette, plus the default semantic aliases. */
export type EoPaletteColor =
  | 'light'
  | 'dark'
  | 'gray'
  | 'blue'
  | 'aqua'
  | 'green'
  | 'yellow'
  | 'orange'
  | 'red'
  | 'pink'
  | 'violet'
  | 'brown'
  | 'primary'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

/**
 * A palette name (applied as a class) or any CSS colour (applied inline as
 * `--eo-accent`). Custom palette entries added in Sass are accepted too.
 */
export type EoColor = EoPaletteColor | (string & {});

export type EoSize = 'sm' | 'md' | 'lg';

export type ClassValue = string | number | false | null | undefined | ClassValue[] | Record<string, unknown>;

/** Joins class names, skipping falsy values. Accepts strings, arrays and `{ name: condition }` maps. */
export function cx(...values: ClassValue[]): string {
  const out: string[] = [];

  for (const value of values) {
    if (!value) continue;

    if (typeof value === 'string' || typeof value === 'number') {
      out.push(String(value));
    } else if (Array.isArray(value)) {
      const nested = cx(...value);
      if (nested) out.push(nested);
    } else {
      for (const [name, enabled] of Object.entries(value)) {
        if (enabled) out.push(name);
      }
    }
  }

  return out.join(' ');
}

/** The accent class for a palette name (`blue` → `eo-blue`), or `''` for CSS colours. */
export function accentClass(color: EoColor | null | undefined): string {
  return color && isPaletteName(color) ? cls(color) : '';
}

type Modifiers = Record<string, unknown>;

/** `block('btn', { lg: true }, 'blue')` → `eo-btn eo-btn--lg eo-blue` */
export function block(name: string, modifiers?: Modifiers, color?: EoColor | null): string {
  const base = cls(name);
  const parts = [base];

  if (modifiers) {
    for (const [modifier, enabled] of Object.entries(modifiers)) {
      if (enabled) parts.push(`${base}--${modifier}`);
    }
  }

  const accent = accentClass(color);
  if (accent) parts.push(accent);

  return parts.join(' ');
}

/** `element('field', 'input')` → `eo-field__input` */
export function element(blockName: string, name: string): string {
  return `${cls(blockName)}__${name}`;
}

const size = (value: EoSize | undefined): Modifiers => ({ sm: value === 'sm', lg: value === 'lg' });

export interface BtnOptions {
  color?: EoColor;
  variant?: 'solid' | 'invert' | 'ghost' | 'flat';
  size?: EoSize;
  block?: boolean;
  icon?: boolean;
}

export interface PianoOptions {
  color?: EoColor;
  vertical?: boolean;
  block?: boolean;
}

export interface CigOptions {
  color?: EoColor;
  variant?: 'solid' | 'invert';
  size?: EoSize;
  round?: boolean;
}

export interface FieldOptions {
  color?: EoColor;
  block?: boolean;
  invalid?: boolean;
}

export interface SelectOptions {
  color?: EoColor;
  size?: EoSize;
  block?: boolean;
}

export interface AlertOptions {
  color?: EoColor;
  variant?: 'soft' | 'solid';
}

export interface LandlegOptions {
  color?: EoColor;
  size?: EoSize | 'full';
  gradient?: 'linear' | 'radial';
  align?: 'center' | 'start';
}

export interface DialogOptions {
  color?: EoColor;
  size?: EoSize;
}

export interface TabsOptions {
  color?: EoColor;
  vertical?: boolean;
  fill?: boolean;
}

export interface ColorOnly {
  color?: EoColor;
}

export interface SizeOnly {
  size?: EoSize;
}

export interface SpinnerOptions {
  color?: EoColor;
  size?: EoSize;
}

/**
 * Class-name builders for every component. They are what the framework
 * packages use internally, and are handy in templates of any kind:
 *
 *   classes.btn({ color: 'blue', size: 'lg' })  // "eo-btn eo-btn--lg eo-blue"
 */
export const classes = {
  btn: (o: BtnOptions = {}) =>
    block(
      'btn',
      {
        invert: o.variant === 'invert',
        ghost: o.variant === 'ghost',
        flat: o.variant === 'flat',
        ...size(o.size),
        block: o.block,
        icon: o.icon,
      },
      o.color,
    ),

  piano: (o: PianoOptions = {}) => block('piano', { vertical: o.vertical, block: o.block }, o.color),

  cig: (o: CigOptions = {}) =>
    block('cig', { invert: o.variant === 'invert', round: o.round, ...size(o.size) }, o.color),

  field: (o: FieldOptions = {}) => block('field', { block: o.block, invalid: o.invalid }, o.color),
  fieldBox: () => element('field', 'box'),
  fieldInput: () => element('field', 'input'),
  fieldLabel: () => element('field', 'label'),
  fieldHint: () => element('field', 'hint'),
  fieldError: () => element('field', 'error'),

  check: (o: SizeOnly = {}) => block('check', size(o.size)),
  checkbox: (o: ColorOnly = {}) => block('checkbox', undefined, o.color),
  radio: (o: ColorOnly = {}) => block('radio', undefined, o.color),
  switch: (o: ColorOnly = {}) => block('switch', undefined, o.color),
  range: (o: ColorOnly = {}) => block('range', undefined, o.color),
  select: (o: SelectOptions = {}) => block('select', { ...size(o.size), block: o.block }, o.color),
  file: (o: ColorOnly = {}) => block('file', undefined, o.color),

  alert: (o: AlertOptions = {}) => block('alert', { solid: o.variant === 'solid' }, o.color),
  alertTitle: () => element('alert', 'title'),

  card: (o: ColorOnly = {}) => block('card', undefined, o.color),
  cardMedia: () => element('card', 'media'),
  cardHeader: () => element('card', 'header'),
  cardBody: () => element('card', 'body'),
  cardFooter: () => element('card', 'footer'),

  landleg: (o: LandlegOptions = {}) =>
    block(
      'landleg',
      {
        ...size(o.size === 'full' ? undefined : o.size),
        full: o.size === 'full',
        linear: o.gradient === 'linear',
        radial: o.gradient === 'radial',
        start: o.align === 'start',
      },
      o.color,
    ),
  landlegTitle: () => element('landleg', 'title'),
  landlegSubtitle: () => element('landleg', 'subtitle'),
  landlegActions: () => element('landleg', 'actions'),

  dialog: (o: DialogOptions = {}) => block('dialog', size(o.size), o.color),
  dialogHeader: () => element('dialog', 'header'),
  dialogTitle: () => element('dialog', 'title'),
  dialogClose: () => element('dialog', 'close'),
  dialogBody: () => element('dialog', 'body'),
  dialogFooter: () => element('dialog', 'footer'),

  disclosure: (o: ColorOnly = {}) => block('disclosure', undefined, o.color),
  disclosureBody: () => element('disclosure', 'body'),
  accordion: () => cls('accordion'),

  tabs: (o: TabsOptions = {}) => block('tabs', { vertical: o.vertical, fill: o.fill }, o.color),
  tabsList: () => element('tabs', 'list'),
  tabsTab: () => element('tabs', 'tab'),
  tabsPanel: () => element('tabs', 'panel'),

  progress: (o: ColorOnly = {}) => block('progress', undefined, o.color),
  spinner: (o: SpinnerOptions = {}) => block('spinner', size(o.size), o.color),
} as const;
