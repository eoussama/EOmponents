import type { Meta, StoryObj } from "@storybook/html-vite";
import { html } from "./shared";



const meta: Meta = {
  title: "Elements/Typography & tables",
  parameters: { controls: { disable: true } },
};

export default meta;
type TStory = StoryObj;

export const Prose: TStory = {
  parameters: {
    docs: {
      description: {
        story: "Wrap HTML without classes (Markdown output, CMS content) in `.eo-prose` and every element picks up the same look as its class.",
      },
    },
  },
  render: () => html`
    <article class="eo-prose" style="max-width: 40rem">
      <h2>Vivid by default</h2>
      <p>Plain HTML inside <code>.eo-prose</code> is styled: a <a href="#">link</a>, a <mark>highlight</mark>, and a shortcut like <kbd>Ctrl</kbd> + <kbd>K</kbd>.</p>
      <blockquote>Flat, bright, and a little bit loud.</blockquote>
      <ul>
        <li>Extensible with CSS or SCSS</li>
        <li>Configurable at runtime</li>
      </ul>
      <pre>npm install @eoussama/eomponents</pre>
      <hr />
      <p>Tables too:</p>
      <table>
        <thead><tr><th>Token</th><th>Default</th></tr></thead>
        <tbody><tr><td>radius</td><td>3px</td></tr><tr><td>key-depth</td><td>3px</td></tr></tbody>
      </table>
    </article>`,
};

export const Classes: TStory = {
  name: "Element classes",
  render: () => html`
    <div class="eo-stack" style="max-width: 40rem">
      <p style="margin: 0">A <a class="eo-link" href="#">link</a>, a <mark class="eo-mark">highlight</mark>, a <mark class="eo-mark eo-aqua">colored one</mark>, some <code class="eo-code">inline code</code>.</p>
      <p style="margin: 0"><kbd class="eo-kbd">Ctrl</kbd> + <kbd class="eo-kbd eo-blue">K</kbd> &nbsp; <kbd class="eo-kbd eo-red">Esc</kbd></p>
      <blockquote class="eo-quote eo-violet">Colored quotes take the accent.</blockquote>
      <pre class="eo-code eo-code--block">const answer = 42;</pre>
      <hr class="eo-hr" />
      <hr class="eo-hr eo-hr--fade eo-orange" />
      <hr class="eo-hr eo-hr--fade-left eo-blue" />
      <hr class="eo-hr eo-hr--fade-right eo-pink" />
    </div>`,
};

export const Lists: TStory = {
  render: () => html`
    <div class="eo-row eo-row--auto">
      <ul class="eo-list eo-blue"><li>Colored markers</li><li>Take the accent</li></ul>
      <ul class="eo-list eo-list--check eo-green"><li>Accessible by default</li><li>No JavaScript required</li></ul>
      <ul class="eo-list eo-list--none"><li>No markers</li><li>No indent</li></ul>
      <ul class="eo-list eo-list--inline"><li>Inline</li><li>Wrapping</li><li>List</li></ul>
    </div>`,
};

export const Table: TStory = {
  parameters: {
    docs: {
      description: {
        story: "A wide table scrolls sideways in `.eo-table-wrap`. Give the wrapper `tabindex=\"0\"`, `role=\"region\"` and a label, so the keyboard can scroll it.",
      },
    },
  },
  render: () => html`
    <div class="eo-table-wrap" tabindex="0" role="region" aria-label="Framework packages">
      <table class="eo-table eo-table--striped eo-table--hover eo-blue">
        <caption>Framework packages</caption>
        <thead><tr><th>Package</th><th>Framework</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td><code class="eo-code">@eoussama/eomponents-react</code></td><td>React 18+</td><td><span class="eo-cig eo-green">ready</span></td></tr>
          <tr><td><code class="eo-code">@eoussama/eomponents-vue</code></td><td>Vue 3.5+</td><td><span class="eo-cig eo-green">ready</span></td></tr>
          <tr><td><code class="eo-code">@eoussama/eomponents-svelte</code></td><td>Svelte 5.20+</td><td><span class="eo-cig eo-green">ready</span></td></tr>
          <tr><td><code class="eo-code">@eoussama/eomponents-angular</code></td><td>Angular 22+</td><td><span class="eo-cig eo-green">ready</span></td></tr>
          <tr><td><code class="eo-code">EOmponents.Blazor</code></td><td>.NET 10+</td><td><span class="eo-cig eo-yellow">partial</span></td></tr>
        </tbody>
      </table>
    </div>`,
};

export const TableModifiers: TStory = {
  name: "Table, bordered and compact",
  render: () => html`
    <table class="eo-table eo-table--bordered eo-table--compact">
      <thead><tr><th>Token</th><th>Default</th></tr></thead>
      <tbody><tr><td>radius</td><td>3px</td></tr><tr><td>key-depth</td><td>3px</td></tr></tbody>
    </table>`,
};
