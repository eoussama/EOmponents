import type { EoColor, EoSize } from '@eomponents/core';
import type { ArgTypes } from '@storybook/html-vite';

export const palette = [
  'light',
  'dark',
  'gray',
  'blue',
  'aqua',
  'green',
  'yellow',
  'orange',
  'red',
  'pink',
  'violet',
  'brown',
] as const;

export const semantic = ['primary', 'info', 'success', 'warning', 'danger'] as const;

export interface WithColor {
  color?: EoColor;
}

export interface WithSize {
  size?: EoSize;
}

export const colorArg: ArgTypes<WithColor> = {
  color: {
    control: 'select',
    options: [undefined, ...palette, ...semantic],
    description: 'Accent: a palette name or semantic alias. Any CSS colour works through `--eo-accent`.',
    table: { type: { summary: 'EoColor' } },
  },
};

export const sizeArg: ArgTypes<WithSize> = {
  size: {
    control: 'inline-radio',
    options: ['sm', 'md', 'lg'],
    table: { type: { summary: "'sm' | 'md' | 'lg'" }, defaultValue: { summary: 'md' } },
  },
};

/** Identity tag: lets editors highlight the markup and keeps stories readable. */
export const html = (strings: TemplateStringsArray, ...values: unknown[]): string =>
  String.raw({ raw: strings }, ...values.map((value) => (value === false || value == null ? '' : value)))
    .replace(/^\n+|\s+$/g, '')
    .replace(/^ {2,}(?=<)/gm, (indent) => indent);

/** `attr('disabled', true)` → ` disabled`; `attr('value', 3)` → ` value="3"`. */
export const attr = (name: string, value: unknown): string =>
  value === true ? ` ${name}` : value === false || value == null || value === '' ? '' : ` ${name}="${String(value)}"`;

let counter = 0;
export const uid = (stem: string): string => `${stem}-${++counter}`;
