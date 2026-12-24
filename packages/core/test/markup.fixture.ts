/**
 * @description
 * The markup every framework package has to render, whatever the framework. Keys
 * name what is rendered: `Text` is always the content.
 */
export const MARKUP = {
  "accordion": "<div class=\"eo-accordion\">Text</div>",

  "alert": "<div class=\"eo-alert\">Text</div>",
  "alert, in full": `
    <div class="eo-alert eo-alert--solid eo-danger">
      <p class="eo-alert__title">Title</p>
      Text
    </div>`,

  "button": "<button type=\"button\" class=\"eo-btn\">Text</button>",
  "button, in full": "<button type=\"submit\" class=\"eo-btn eo-btn--invert eo-btn--lg eo-btn--block eo-btn--icon eo-blue\">Text</button>",
  "button, loading": "<button type=\"button\" class=\"eo-btn\" aria-busy=\"true\" aria-disabled=\"true\">Text</button>",

  "card": `
    <article class="eo-card">
      <div class="eo-card__body">Text</div>
    </article>`,
  "card, titled": `
    <article class="eo-card">
      <h3 class="eo-card__header">Title</h3>
      <div class="eo-card__body">Text</div>
    </article>`,
  "card, in full": `
    <article class="eo-card eo-blue">
      <h4 class="eo-card__header">Title</h4>
      <div class="eo-card__body">Text</div>
      <footer class="eo-card__footer">Footer</footer>
    </article>`,

  "checkbox": "<label class=\"eo-check\"><input type=\"checkbox\" class=\"eo-checkbox\">Text</label>",
  "checkbox, in full": "<label class=\"eo-check eo-check--lg\"><input type=\"checkbox\" class=\"eo-checkbox eo-blue\">Text</label>",

  "cig": "<span class=\"eo-cig\">Text</span>",
  "cig, in full": "<span class=\"eo-cig eo-cig--invert eo-cig--round eo-cig--sm eo-green\">Text</span>",

  "dialog": `
    <dialog class="eo-dialog">
      <header class="eo-dialog__header">
        <span></span>
        <button type="button" class="eo-dialog__close" aria-label="Close">×</button>
      </header>
      <div class="eo-dialog__body">Text</div>
    </dialog>`,
  "dialog, in full": `
    <dialog class="eo-dialog eo-dialog--lg eo-red" aria-labelledby="title">
      <header class="eo-dialog__header">
        <h2 id="title" class="eo-dialog__title">Title</h2>
        <button type="button" class="eo-dialog__close" aria-label="Dismiss">×</button>
      </header>
      <div class="eo-dialog__body">Text</div>
      <footer class="eo-dialog__footer">Footer</footer>
    </dialog>`,
  "dialog, without a close button": `
    <dialog class="eo-dialog" aria-labelledby="title">
      <header class="eo-dialog__header">
        <h2 id="title" class="eo-dialog__title">Title</h2>
      </header>
      <div class="eo-dialog__body">Text</div>
    </dialog>`,
  "dialog, without a header": "<dialog class=\"eo-dialog\"><div class=\"eo-dialog__body\">Text</div></dialog>",

  "disclosure": `
    <details class="eo-disclosure">
      <summary>Title</summary>
      <div class="eo-disclosure__body">Text</div>
    </details>`,
  "disclosure, in full": `
    <details class="eo-disclosure eo-violet" open name="group">
      <summary>Title</summary>
      <div class="eo-disclosure__body">Text</div>
    </details>`,

  "field": `
    <div class="eo-field">
      <div class="eo-field__box">
        <input class="eo-field__input" id="control" placeholder=" ">
        <label class="eo-field__label" for="control">Label</label>
      </div>
    </div>`,
  "field, with a hint": `
    <div class="eo-field eo-field--block eo-blue">
      <div class="eo-field__box">
        <input class="eo-field__input" id="mine" placeholder="Placeholder" aria-describedby="mine-message">
        <label class="eo-field__label" for="mine">Label</label>
      </div>
      <p class="eo-field__hint" id="mine-message">Hint</p>
    </div>`,
  // The error takes the place of the hint.
  "field, with an error": `
    <div class="eo-field eo-field--invalid">
      <div class="eo-field__box">
        <input class="eo-field__input" id="control" placeholder=" " aria-invalid="true" aria-describedby="control-message">
        <label class="eo-field__label" for="control">Label</label>
      </div>
      <p class="eo-field__error" id="control-message">Error</p>
    </div>`,
  "field, as a textarea": `
    <div class="eo-field">
      <div class="eo-field__box">
        <textarea class="eo-field__input" id="control" placeholder=" " rows="4"></textarea>
        <label class="eo-field__label" for="control">Label</label>
      </div>
    </div>`,
  "field, as a select": `
    <div class="eo-field">
      <div class="eo-field__box">
        <select class="eo-field__input" id="control"><option>Text</option></select>
        <label class="eo-field__label" for="control">Label</label>
      </div>
    </div>`,

  "file input": "<input type=\"file\" class=\"eo-file\">",
  "file input, in full": "<input type=\"file\" class=\"eo-file eo-violet\">",

  "landleg": "<header class=\"eo-landleg\">Text</header>",
  "landleg, titled": `
    <header class="eo-landleg">
      <h1 class="eo-landleg__title">Title</h1>
      Text
    </header>`,
  "landleg, in full": `
    <header class="eo-landleg eo-landleg--full eo-landleg--radial eo-landleg--start eo-dark">
      <h2 class="eo-landleg__title">Title</h2>
      <p class="eo-landleg__subtitle">Subtitle</p>
      Text
      <div class="eo-landleg__actions">Actions</div>
    </header>`,

  "piano": "<div class=\"eo-piano\" role=\"group\">Text</div>",
  "piano, in full": "<div class=\"eo-piano eo-piano--vertical eo-piano--block eo-blue\" role=\"group\">Text</div>",

  "progress": "<progress class=\"eo-progress\"></progress>",
  "progress, in full": "<progress class=\"eo-progress eo-green\" value=\"3\" max=\"10\"></progress>",

  "radio": "<label class=\"eo-check\"><input type=\"radio\" class=\"eo-radio\" value=\"pro\">Text</label>",
  "radio, in full": "<label class=\"eo-check eo-check--lg\"><input type=\"radio\" class=\"eo-radio eo-blue\" value=\"pro\">Text</label>",

  "range": "<input type=\"range\" class=\"eo-range\" style=\"--eo-range-fill: 50%\">",
  "range, in full": "<input type=\"range\" class=\"eo-range eo-orange\" min=\"0\" max=\"200\" style=\"--eo-range-fill: 50%\">",

  "select": "<select class=\"eo-select\"><option>Text</option></select>",
  "select, in full": "<select class=\"eo-select eo-select--sm eo-select--block eo-blue\"><option>Text</option></select>",

  "spinner": "<span class=\"eo-spinner\" role=\"status\" aria-label=\"Loading\"></span>",
  "spinner, in full": "<span class=\"eo-spinner eo-spinner--lg eo-blue\" role=\"status\" aria-label=\"Saving\"></span>",

  "switch": "<label class=\"eo-check\"><input type=\"checkbox\" role=\"switch\" class=\"eo-switch\">Text</label>",
  "switch, in full": "<label class=\"eo-check eo-check--lg\"><input type=\"checkbox\" role=\"switch\" class=\"eo-switch eo-green\">Text</label>",

  "tabs": `
    <div class="eo-tabs" data-eo-tabs-root>
      <div class="eo-tabs__list" role="tablist">
        <button type="button" class="eo-tabs__tab" role="tab" id="tab" aria-selected="true" aria-controls="panel" tabindex="0">Text</button>
      </div>
      <div class="eo-tabs__panel" role="tabpanel" id="panel" aria-labelledby="tab" tabindex="0">Text</div>
    </div>`,
  "tabs, in full": `
    <div class="eo-tabs eo-tabs--vertical eo-tabs--fill eo-blue" data-eo-tabs-root>
      <div class="eo-tabs__list" role="tablist" aria-orientation="vertical">
        <button type="button" class="eo-tabs__tab" role="tab" id="tab" aria-selected="true" aria-controls="panel" tabindex="0">Text</button>
      </div>
      <div class="eo-tabs__panel" role="tabpanel" id="panel" aria-labelledby="tab" tabindex="0">Text</div>
    </div>`,
} as const;

export type TMarkup = keyof typeof MARKUP;

// Holds ids, which every framework makes up in its own way.
const REFERENCES = ["id", "for", "aria-controls", "aria-describedby", "aria-labelledby"];

/**
 * @description
 * Writes markup down in a way that can be compared: attributes and classes in order,
 * ids numbered unless they are `mine`, and nothing of the framework that rendered it.
 *
 * @param markup - The elements, or their HTML.
 * @returns A line for each element, attribute and text.
 */
export function describeMarkup(markup: string | ParentNode): string {
  const root = typeof markup === "string" ? document.createRange().createContextualFragment(markup) : markup;
  const ids: string[] = [];
  const lines: string[] = [];

  const number = (id: string): string => {
    const base = id.replace(/-message$/, "");

    if (base === "mine") {
      return id;
    }

    if (!ids.includes(base)) {
      ids.push(base);
    }

    return id.replace(base, `#${ids.indexOf(base)}`);
  };

  const visit = (node: Node, indent: string): void => {
    if (node instanceof Text && node.data.trim()) {
      lines.push(indent + node.data.trim());
    }

    if (!(node instanceof HTMLElement)) {
      return;
    }

    lines.push(`${indent}<${node.localName}>`);

    for (const { name, value } of Array.from(node.attributes).sort((a, b) => a.name < b.name ? -1 : 1)) {
      // Of Angular and Vue.
      if (/^(?:_?ng|data-v-|eo)/.test(name) || (name === "style" && node.style.length === 0)) {
        continue;
      }

      let written = value;

      if (name === "class") {
        written = Array.from(node.classList).sort().join(" ");
      }
      else if (name === "style") {
        written = Array.from(node.style, property => `${property}: ${node.style.getPropertyValue(property)}`).join("; ");
      }

      lines.push(`${indent}  ${name}="${REFERENCES.includes(name) ? number(written) : written}"`);
    }

    node.childNodes.forEach(child => visit(child, `${indent}  `));
  };

  root.childNodes.forEach(child => visit(child, ""));

  return lines.join("\n");
}
