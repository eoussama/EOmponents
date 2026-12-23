import { accentCss, classes, type FieldOptions } from '@eomponents/core';
import type { Meta, StoryObj } from '@storybook/html-vite';
import { attr, colorArg, html, uid } from './shared';

interface FieldArgs extends FieldOptions {
  label: string;
  value: string;
  hint: string;
  error: string;
  disabled: boolean;
  as: 'input' | 'textarea' | 'select';
}

const field = ({ label = 'Label', value = '', hint, error, disabled, as = 'input', ...options }: Partial<FieldArgs>): string => {
  const id = uid('field');
  const message = error || hint;
  const shared = `class="${classes.fieldInput()}" id="${id}"${attr('disabled', disabled)}${attr('aria-invalid', error ? 'true' : null)}${attr('aria-describedby', message ? `${id}-message` : null)}`;
  const control =
    as === 'textarea'
      ? `<textarea ${shared} placeholder=" ">${value}</textarea>`
      : as === 'select'
        ? `<select ${shared}><option>Morocco</option><option>Japan</option><option>Portugal</option></select>`
        : `<input ${shared} placeholder=" "${attr('value', value)} />`;

  return html`
    <div class="${classes.field(options)}"${attr('style', accentCss(options.color))}>
      <div class="${classes.fieldBox()}">
        ${control}
        <label class="${classes.fieldLabel()}" for="${id}">${label}</label>
      </div>${message ? `\n      <p class="${error ? classes.fieldError() : classes.fieldHint()}" id="${id}-message">${message}</p>` : ''}
    </div>`;
};

const meta: Meta<FieldArgs> = {
  title: 'Components/Field',
  parameters: {
    docs: {
      description: {
        component:
          'A text control with a floating label, pure CSS. Give the control `placeholder=" "` and the label rests inside until focus or input. Works with `<input>`, `<textarea>` and `<select>`.',
      },
    },
  },
  argTypes: {
    ...colorArg,
    as: { control: 'inline-radio', options: ['input', 'textarea', 'select'] },
    block: { control: 'boolean' },
    disabled: { control: 'boolean' },
    invalid: { table: { disable: true } },
  },
  args: { label: 'Email', value: '', hint: 'We never share it.', error: '', color: 'blue', as: 'input', block: false, disabled: false },
  render: field,
};

export default meta;
type Story = StoryObj<FieldArgs>;

export const Playground: Story = {};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-row eo-row--auto">
      ${field({ label: 'Empty' })}
      ${field({ label: 'Filled', value: 'Oussama', color: 'blue' })}
      ${field({ label: 'With a hint', hint: 'As it appears on your ID.', color: 'green' })}
      ${field({ label: 'Invalid', value: 'nope', error: 'That name is taken.' })}
      ${field({ label: 'Disabled', disabled: true })}
      ${field({ label: 'Country', as: 'select', color: 'violet' })}
      ${field({ label: 'Message', as: 'textarea', color: 'orange' })}
    </div>`,
};
