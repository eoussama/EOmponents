import type { Meta, StoryObj } from '@storybook/html-vite';
import { html } from './shared';

const meta: Meta = {
  title: 'Components/Progress & spinner',
  parameters: { controls: { disable: true } },
};

export default meta;
type Story = StoryObj;

export const Progress: Story = {
  parameters: { docs: { description: { story: 'The native `<progress>` element. Omit `value` for the indeterminate animation.' } } },
  render: () => html`
    <div class="eo-stack" style="max-width: 28rem">
      <progress class="eo-progress eo-green" value="64" max="100" aria-label="Upload"></progress>
      <progress class="eo-progress eo-blue" value="20" max="100" aria-label="Download"></progress>
      <progress class="eo-progress" value="85" max="100" aria-label="Storage"></progress>
      <progress class="eo-progress eo-orange" aria-label="Working"></progress>
    </div>`,
};

export const Spinner: Story = {
  parameters: { docs: { description: { story: 'Sizes with `font-size`; takes the accent or, without one, the surrounding text colour.' } } },
  render: () => html`
    <div class="eo-cluster eo-gap-4">
      <span class="eo-spinner eo-spinner--sm" role="status" aria-label="Loading"></span>
      <span class="eo-spinner" role="status" aria-label="Loading"></span>
      <span class="eo-spinner eo-spinner--lg eo-blue" role="status" aria-label="Loading"></span>
      <span class="eo-txt-red"><span class="eo-spinner" role="status" aria-label="Loading"></span> Inherits the text colour</span>
      <button class="eo-btn eo-blue" aria-busy="true">Saving</button>
    </div>`,
};
