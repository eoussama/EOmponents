import type { Meta, StoryObj } from '@storybook/html-vite';
import { html, palette, semantic } from './shared';

const meta: Meta = {
  title: 'Foundations/Colours',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          'Twelve vivid colours. Each one is a custom property (`--eo-color-<name>`) with a matching, readable text colour (`--eo-on-<name>`) and an accent class (`.eo-<name>`) that any component understands.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const swatch = (name: string): string => html`
  <div class="eo-bg-${name}" style="padding: var(--eo-space-3); border-radius: var(--eo-radius-lg); min-height: 5.5rem">
    <strong>${name}</strong><br />
    <code style="font-size: .8em; opacity: .85">.eo-${name}</code>
  </div>`;

export const Palette: Story = {
  render: () => html`
    <div class="eo-row eo-row--auto" style="--eo-col-min: 9rem">
      ${palette.map(swatch).join('\n')}
    </div>`,
};

export const SemanticAliases: Story = {
  name: 'Semantic aliases',
  parameters: {
    docs: {
      description: {
        story: 'Aliases point at palette colours and are remapped in Sass: `$semantic: (primary: violet)`.',
      },
    },
  },
  render: () => html`
    <div class="eo-row eo-row--auto" style="--eo-col-min: 9rem">
      ${semantic.map(swatch).join('\n')}
    </div>`,
};

export const AnyColour: Story = {
  name: 'Any colour',
  parameters: {
    docs: {
      description: {
        story:
          'Components are not limited to the palette. Set `--eo-accent` to any CSS colour: hover, edge and text colours are derived from it in the browser.',
      },
    },
  },
  render: () => html`
    <div class="eo-cluster">
      <button class="eo-btn" style="--eo-accent: #0d9488">#0d9488</button>
      <button class="eo-btn" style="--eo-accent: rebeccapurple">rebeccapurple</button>
      <button class="eo-btn" style="--eo-accent: oklch(0.85 0.18 95)">oklch(0.85 0.18 95)</button>
      <span class="eo-cig eo-cig--round" style="--eo-accent: hotpink">hotpink</span>
      <input type="checkbox" class="eo-checkbox" style="--eo-accent: #0d9488" checked aria-label="Custom colour" />
    </div>`,
};
