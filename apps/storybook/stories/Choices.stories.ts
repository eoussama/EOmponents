import { accentCss, classes } from '@eomponents/core';
import type { Meta, StoryObj } from '@storybook/html-vite';
import { attr, colorArg, html, sizeArg, type WithColor, type WithSize } from './shared';

interface ChoiceArgs extends WithColor, WithSize {
  kind: 'checkbox' | 'radio' | 'switch';
  label: string;
  checked: boolean;
  disabled: boolean;
}

const choice = ({ kind = 'checkbox', label = 'Label', checked, disabled, color, size }: Partial<ChoiceArgs>, extra = ''): string =>
  `<label class="${classes.check({ size })}"><input type="${kind === 'radio' ? 'radio' : 'checkbox'}"${kind === 'switch' ? ' role="switch"' : ''} class="${classes[kind]({ color })}"${attr('style', accentCss(color))}${attr('checked', checked)}${attr('disabled', disabled)}${extra} /> ${label}</label>`;

const meta: Meta<ChoiceArgs> = {
  title: 'Components/Checkbox, radio & switch',
  parameters: {
    docs: {
      description: {
        component:
          'Real `<input>` elements, restyled. Keyboard, forms and screen readers work untouched; no JavaScript involved.',
      },
    },
  },
  argTypes: {
    ...colorArg,
    ...sizeArg,
    kind: { control: 'inline-radio', options: ['checkbox', 'radio', 'switch'] },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { kind: 'checkbox', label: 'Remember me', color: 'blue', size: 'md', checked: true, disabled: false },
  render: (args) => choice(args),
};

export default meta;
type Story = StoryObj<ChoiceArgs>;

export const Playground: Story = {};

export const Checkboxes: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster eo-gap-4">
      ${choice({ label: 'Default', checked: true })}
      ${choice({ label: 'Blue', color: 'blue', checked: true })}
      ${choice({ label: 'Unchecked', color: 'red' })}
      ${choice({ label: 'Disabled', color: 'blue', checked: true, disabled: true })}
      ${choice({ label: 'Large', color: 'pink', size: 'lg', checked: true })}
    </div>`,
};

export const Radios: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <fieldset class="eo-cluster eo-gap-4" style="border: 0; padding: 0; margin: 0">
      <legend class="eo-sr-only">Plan</legend>
      ${choice({ kind: 'radio', label: 'Free', color: 'orange', checked: true }, ' name="plan"')}
      ${choice({ kind: 'radio', label: 'Pro', color: 'orange' }, ' name="plan"')}
      ${choice({ kind: 'radio', label: 'Team', color: 'orange', disabled: true }, ' name="plan"')}
    </fieldset>`,
};

export const Switches: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-cluster eo-gap-4">
      ${choice({ kind: 'switch', label: 'Wi-Fi', color: 'green', checked: true })}
      ${choice({ kind: 'switch', label: 'Bluetooth' })}
      ${choice({ kind: 'switch', label: 'Airplane mode', color: 'orange', disabled: true })}
    </div>`,
};
