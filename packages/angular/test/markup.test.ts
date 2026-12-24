import type { TMarkup } from "../../core/test/markup.fixture";
import { describe, expect, it } from "vitest";
import { describeMarkup, MARKUP } from "../../core/test/markup.fixture";
import { render } from "./render.fixture";



const FIELD = "<input eoInput />";
const TABS = "<div eoTabList><button eoTab>Text</button></div><div eoTabPanel>Text</div>";

// Bindings rather than attributes, which Angular would leave on the element.
const views: Record<TMarkup, string> = {
  "accordion": "<div eoAccordion>Text</div>",

  "alert": "<div eoAlert>Text</div>",
  "alert, in full": "<div eoAlert [color]=\"'danger'\" [variant]=\"'solid'\" [title]=\"'Title'\">Text</div>",

  "button": "<button eoButton type=\"button\">Text</button>",
  "button, in full": "<button eoButton type=\"submit\" [color]=\"'blue'\" [variant]=\"'invert'\" [size]=\"'lg'\" [block]=\"true\" [icon]=\"true\">Text</button>",
  "button, loading": "<button eoButton type=\"button\" [loading]=\"true\">Text</button>",

  "card": "<article eoCard><div eoCardBody>Text</div></article>",
  "card, titled": "<article eoCard><h3 eoCardHeader>Title</h3><div eoCardBody>Text</div></article>",
  "card, in full": `
    <article eoCard [color]="'blue'">
      <h4 eoCardHeader>Title</h4>
      <div eoCardBody>Text</div>
      <footer eoCardFooter>Footer</footer>
    </article>`,

  "checkbox": "<label eoCheck><input type=\"checkbox\" eoCheckbox />Text</label>",
  "checkbox, in full": "<label eoCheck [size]=\"'lg'\"><input type=\"checkbox\" eoCheckbox [color]=\"'blue'\" />Text</label>",

  "cig": "<span eoCig>Text</span>",
  "cig, in full": "<span eoCig [color]=\"'green'\" [variant]=\"'invert'\" [size]=\"'sm'\" [round]=\"true\">Text</span>",

  "dialog": "<dialog eoDialog>Text</dialog>",
  "dialog, in full": `
    <dialog eoDialog [color]="'red'" [size]="'lg'" [title]="'Title'" [closeLabel]="'Dismiss'">
      Text
      <footer eoDialogFooter>Footer</footer>
    </dialog>`,
  "dialog, without a close button": "<dialog eoDialog [title]=\"'Title'\" [closeLabel]=\"''\">Text</dialog>",
  "dialog, without a header": "<dialog eoDialog [closeLabel]=\"''\">Text</dialog>",

  "disclosure": "<details eoDisclosure [summary]=\"'Title'\">Text</details>",
  "disclosure, in full": "<details eoDisclosure name=\"group\" [summary]=\"'Title'\" [color]=\"'violet'\" [open]=\"true\">Text</details>",

  "field": `<eo-field [label]="'Label'">${FIELD}</eo-field>`,
  "field, with a hint": "<eo-field [label]=\"'Label'\" [hint]=\"'Hint'\" [color]=\"'blue'\" [block]=\"true\"><input eoInput id=\"mine\" placeholder=\"Placeholder\" /></eo-field>",
  "field, with an error": `<eo-field [label]="'Label'" [hint]="'Hint'" [error]="'Error'">${FIELD}</eo-field>`,
  "field, as a textarea": "<eo-field [label]=\"'Label'\"><textarea eoInput rows=\"4\"></textarea></eo-field>",
  "field, as a select": "<eo-field [label]=\"'Label'\"><select eoInput><option>Text</option></select></eo-field>",

  "file input": "<input type=\"file\" eoFile />",
  "file input, in full": "<input type=\"file\" eoFile [color]=\"'violet'\" />",

  "landleg": "<header eoLandleg>Text</header>",
  "landleg, titled": "<header eoLandleg [title]=\"'Title'\">Text</header>",
  "landleg, in full": `
    <header
      eoLandleg
      [color]="'dark'"
      [size]="'full'"
      [gradient]="'radial'"
      [align]="'start'"
      [level]="2"
      [title]="'Title'"
      [subtitle]="'Subtitle'"
    >
      Text
      <div eoLandlegActions>Actions</div>
    </header>`,

  "piano": "<div eoPiano>Text</div>",
  "piano, in full": "<div eoPiano [color]=\"'blue'\" [vertical]=\"true\" [block]=\"true\">Text</div>",

  "progress": "<progress eoProgress></progress>",
  "progress, in full": "<progress eoProgress [color]=\"'green'\" value=\"3\" max=\"10\"></progress>",

  "radio": "<label eoCheck><input type=\"radio\" eoRadio value=\"pro\" />Text</label>",
  "radio, in full": "<label eoCheck [size]=\"'lg'\"><input type=\"radio\" eoRadio value=\"pro\" [color]=\"'blue'\" />Text</label>",

  "range": "<input type=\"range\" eoRange />",
  "range, in full": "<input min=\"0\" max=\"200\" type=\"range\" eoRange [color]=\"'orange'\" />",

  "select": "<select eoSelect><option>Text</option></select>",
  "select, in full": "<select eoSelect [color]=\"'blue'\" [size]=\"'sm'\" [block]=\"true\"><option>Text</option></select>",

  "spinner": "<span eoSpinner></span>",
  "spinner, in full": "<span eoSpinner [color]=\"'blue'\" [size]=\"'lg'\" [label]=\"'Saving'\"></span>",

  "switch": "<label eoCheck><input type=\"checkbox\" eoSwitch />Text</label>",
  "switch, in full": "<label eoCheck [size]=\"'lg'\"><input type=\"checkbox\" eoSwitch [color]=\"'green'\" />Text</label>",

  "tabs": `<div eoTabs>${TABS}</div>`,
  "tabs, in full": `<div eoTabs [color]="'blue'" [vertical]="true" [fill]="true">${TABS}</div>`,
};

describe("markup", () => {
  it.each(Object.keys(MARKUP) as TMarkup[])("is the shared one: %s", async (name) => {
    const { root } = await render(views[name]);
    const written = describeMarkup(root)
      // A field is an element of its own, and an alert may be one too, which is inline by default.
      .replace("<eo-field>", "<div>")
      .replace(/ {2}style="display: block"\n/, "");
    // A template cannot choose a tag, so the level of the title is told in an attribute.
    const expected = MARKUP[name].replace(/<h2 (class="eo-landleg__title")>(.*)<\/h2>/, "<h1 $1 aria-level=\"2\">$2</h1>");

    expect(written).toBe(describeMarkup(expected));
  });
});

describe("attributes", () => {
  const elements: Record<string, [name: string, open: string, close?: string]> = {
    eoAccordion: ["accordion", "<div eoAccordion", "</div>"],
    eoAlert: ["alert", "<eo-alert", "</eo-alert>"],
    eoButton: ["btn", "<button eoButton", "</button>"],
    eoCard: ["card", "<div eoCard", "</div>"],
    eoCardBody: ["card__body", "<div eoCardBody", "</div>"],
    eoCardFooter: ["card__footer", "<div eoCardFooter", "</div>"],
    eoCardHeader: ["card__header", "<div eoCardHeader", "</div>"],
    eoCheck: ["check", "<label eoCheck", "</label>"],
    eoCheckbox: ["checkbox", "<input type=\"checkbox\" eoCheckbox"],
    eoCig: ["cig", "<span eoCig", "</span>"],
    eoDialog: ["dialog", "<dialog eoDialog", "</dialog>"],
    eoDialogFooter: ["dialog__footer", "<footer eoDialogFooter", "</footer>"],
    eoDisclosure: ["disclosure", "<details eoDisclosure summary=\"Title\"", "</details>"],
    eoField: ["field", "<eo-field label=\"Label\"", "</eo-field>"],
    eoFile: ["file", "<input type=\"file\" eoFile"],
    eoInput: ["field__input", "<input eoInput"],
    eoLandleg: ["landleg", "<eo-landleg", "</eo-landleg>"],
    eoLandlegActions: ["landleg__actions", "<div eoLandlegActions", "</div>"],
    eoPiano: ["piano", "<div eoPiano", "</div>"],
    eoProgress: ["progress", "<progress eoProgress", "</progress>"],
    eoRadio: ["radio", "<input type=\"radio\" eoRadio"],
    eoRange: ["range", "<input type=\"range\" eoRange"],
    eoSelect: ["select", "<select eoSelect", "</select>"],
    eoSpinner: ["spinner", "<eo-spinner", "</eo-spinner>"],
    eoSwitch: ["switch", "<input type=\"checkbox\" eoSwitch"],
    eoTab: ["tabs__tab", "<button eoTab", "</button>"],
    eoTabList: ["tabs__list", "<div eoTabList", "</div>"],
    eoTabPanel: ["tabs__panel", "<div eoTabPanel", "</div>"],
    eoTabs: ["tabs", "<div eoTabs", "</div>"],
  };
  const colored = Object.keys(elements).filter(name => !/^eo(?:Accordion|Card.|Check$|DialogFooter|Input|LandlegActions|Tab(?!s))/.test(name));

  it.each(Object.keys(elements))("of the template stay next to those of %s", async (name) => {
    const [block, open, close = ""] = elements[name]!;
    const { root } = await render(`${open} class="mine" style="margin: 4px" data-test="x">${close}`);
    const element = root.firstElementChild as HTMLElement;

    expect([...element.classList].sort()).toEqual([`eo-${block}`, "mine"]);
    expect(element.style.margin).toBe("4px");
    expect(element.dataset.test).toBe("x");
  });

  it.each(colored)("of %s come with an accent for any CSS color", async (name) => {
    const [block, open, close = ""] = elements[name]!;
    const { root } = await render(`${open} color="#0d9488">${close}`);
    const { className, style } = root.firstElementChild as HTMLElement;

    expect(className).toBe(`eo-${block}`);
    expect(style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(style.getPropertyValue("--eo-on-accent")).toMatch(/^oklch\(0\.14 /);
  });
});
