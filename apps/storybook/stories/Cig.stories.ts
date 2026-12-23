import { accentCss, classes, type CigOptions } from '@eomponents/core';
import type { Meta, StoryObj } from '@storybook/html-vite';
import { attr, colorArg, html, palette, sizeArg } from './shared';

interface CigArgs extends CigOptions {
  label: string;
}

const cig = ({ label, ...options }: Partial<CigArgs>): string =>
  `<span class="${classes.cig(options)}"${attr('style', accentCss(options.color))}>${label ?? 'cig'}</span>`;

const meta: Meta<CigArgs> = {
  title: 'Components/Cig',
  parameters: {
    docs: { description: { component: 'A small label, badge or tag.' } },
  },
  argTypes: {
    ...colorArg,
    ...sizeArg,
    variant: { control: 'inline-radio', options: ['solid', 'invert'] },
    round: { control: 'boolean' },
  },
  args: { label: 'new', color: 'green', variant: 'solid', size: 'md', round: false },
  render: cig,
};

export default meta;
type Story = StoryObj<CigArgs>;

export const Playground: Story = {};

export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div class="eo-stack">
      <div class="eo-cluster">${palette.map((color) => cig({ label: color, color })).join(' ')}</div>
      <div class="eo-cluster">${palette.map((color) => cig({ label: color, color, variant: 'invert', round: true })).join(' ')}</div>
      <div class="eo-cluster">
        ${cig({ label: 'small', size: 'sm', color: 'blue' })} ${cig({ label: 'medium', color: 'blue' })} ${cig({ label: 'large', size: 'lg', color: 'blue' })}
        <button class="eo-btn eo-dark">Inbox <span class="eo-cig eo-cig--round eo-red">3</span></button>
      </div>
    </div>`,
};
