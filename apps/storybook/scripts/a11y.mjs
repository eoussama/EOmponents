// Checks every story of the built Storybook in a real browser, in both themes:
//
// - the WCAG 2.2 A and AA rules of axe, and again with everything hovered and
//   pressed on the "Every color" sheets;
// - a focus indicator on every control, and control borders, at 3:1;
// - no sideways scrolling on a page 320px wide, in either direction;
// - states that can still be told apart in a Windows contrast theme.
//
//   pnpm storybook:build && pnpm a11y
//
// Runs in your installed Chrome or Edge.

import { readFile } from "node:fs/promises";
import process from "node:process";
import { fileURLToPath } from "node:url";
import axe from "axe-core";
import { preview } from "vite";

import { launch } from "../../../scripts/browser.mjs";



const PAGES = 4;
const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const root = fileURLToPath(new URL("..", import.meta.url));

const problems = [];

/**
 * @description
 * Runs axe on the story of a page.
 *
 * @param {import("playwright-core").Page} page - The page.
 * @param {string[]} runOnly - Names of the rules to run, or tags that stand for several.
 * @returns {Promise<string[]>} What is wrong, one line per element.
 */
function runAxe(page, runOnly) {
  return page.evaluate(async (options) => {
    const { violations } = await globalThis.axe.run("#storybook-root", options);

    return violations.flatMap(({ id, nodes }) =>
      nodes.map(({ any, all, none, html }) => {
        const [check] = [...any, ...all, ...none];

        return `${id}: ${html.slice(0, 100)} (${check?.message ?? "see the rule"})`;
      }),
    );
  }, { runOnly });
}

/**
 * @description
 * Finds controls whose focus indicator or border is missing or too faint. Runs
 * in the page.
 *
 * @returns {string[]} What is wrong, one line per control.
 */
function findFaintControls() {
  const { Color, flattenColors, getContrast } = globalThis.axe.commons.color;
  const parse = (value) => {
    const color = new Color();

    color.parseString(value);

    return color;
  };
  const background = element => element
    ? flattenColors(parse(getComputedStyle(element).backgroundColor), background(element.parentElement))
    : new Color(255, 255, 255);
  const contrast = (color, element) => {
    const behind = background(element);

    return getContrast(behind, flattenColors(parse(color), behind));
  };
  const enabled = selector =>
    [...document.querySelectorAll(`#storybook-root :is(${selector})`)]
      .filter(element => element.checkVisibility() && !element.matches(":disabled, :has(:disabled), [aria-disabled='true']"));
  const found = [];
  const report = (what, element, ratio) => {
    if (ratio < 3) {
      found.push(`${what} at ${ratio.toFixed(2)}:1: ${element.outerHTML.slice(0, 100)}`);
    }
  };

  for (const element of enabled(".eo-field__box, .eo-select, .eo-checkbox, .eo-radio, .eo-switch")) {
    // Either one is enough to see where the control is.
    const { backgroundColor, borderTopColor } = getComputedStyle(element);
    const ratios = [backgroundColor, borderTopColor].map(color => contrast(color, element.parentElement));

    report("outline", element, Math.max(...ratios));
  }

  for (const element of enabled("a[href], button, input, select, textarea, summary, [tabindex='0']")) {
    // The box of a field draws the indicator of the control inside.
    const box = element.closest(".eo-field__box") ?? element;

    element.focus({ focusVisible: true });

    const { outlineColor, outlineOffset, outlineStyle } = getComputedStyle(box);
    const inside = Number.parseFloat(outlineOffset) < 0;

    report("focus", element, outlineStyle === "none" ? 1 : contrast(outlineColor, inside ? box : box.parentElement));
    element.blur();
  }

  return found;
}

/**
 * @description
 * Keeps a state on every control of a page, as if the pointer were on all of
 * them at once.
 *
 * @param {import("playwright-core").Page} page - The page.
 * @param {string[]} states - Names of pseudo-classes.
 * @returns {Promise<import("playwright-core").CDPSession>} The session, which ends the states when it is detached.
 */
async function forceState(page, states) {
  const session = await page.context().newCDPSession(page);

  await session.send("DOM.enable");
  await session.send("CSS.enable");

  const { root: { nodeId } } = await session.send("DOM.getDocument");
  const { nodeIds } = await session.send("DOM.querySelectorAll", { nodeId, selector: "#storybook-root :is(a, button, input, select, summary, tr)" });

  await Promise.all(nodeIds.map(id => session.send("CSS.forcePseudoState", { nodeId: id, forcedPseudoClasses: states })));

  return session;
}

/**
 * @description
 * Runs the checks of one story, in both themes.
 *
 * @param {import("playwright-core").Page} page - The page to use, with axe on it.
 * @param {string} base - Address of the Storybook.
 * @param {string} id - The story.
 * @returns {Promise<void>} Resolves once the problems are listed.
 */
async function checkStory(page, base, id) {
  const report = (where, found) => problems.push(...found.map(text => `${id} [${where}] ${text}`));

  await page.setViewportSize({ width: 1100, height: 800 });
  // Storybook would run axe by itself, and two runs can not overlap.
  await page.goto(`${base}iframe.html?id=${id}&viewMode=story&globals=theme:light;a11y.manual:!true`);
  await page.locator("#storybook-root > *").first().waitFor({ state: "attached" });
  await page.waitForFunction(() => document.documentElement.getAttribute("data-eo-theme") === "light");
  // A page in the background draws no frames, which leaves transitions at their start.
  await page.addStyleTag({ content: "*, *::before, *::after { transition: none !important; }" });

  for (const theme of ["light", "dark"]) {
    await page.evaluate(name => document.documentElement.setAttribute("data-eo-theme", name), theme);

    report(theme, await runAxe(page, WCAG));
    report(theme, await page.evaluate(findFaintControls));

    if (id.includes("every-color")) {
      for (const states of [["hover"], ["hover", "active"]]) {
        const session = await forceState(page, states);

        report(`${theme}, ${states.at(-1)}`, await runAxe(page, ["color-contrast"]));
        await session.detach();
      }
    }
  }

  await page.setViewportSize({ width: 320, height: 700 });

  for (const dir of ["ltr", "rtl"]) {
    const width = await page.evaluate((value) => {
      document.documentElement.dir = value;

      return document.documentElement.scrollWidth;
    }, dir);

    report(dir, width > 320 ? [`overflow: ${width}px wide on a page of 320px`] : []);
  }
}

/**
 * @description
 * Draws pairs of states in a Windows contrast theme, where backgrounds and
 * shadows are dropped, and reports the pairs that look the same. Also reports
 * disabled controls whose text can not be read.
 *
 * @param {import("playwright-core").Browser} browser - The browser.
 * @returns {Promise<void>} Resolves once the problems are listed.
 */
async function checkForcedColors(browser) {
  const css = await readFile(new URL(import.meta.resolve("@eoussama/eomponents/css")), "utf8");
  const controls = {
    "button": attributes => `<button class="eo-btn" ${attributes}>Save</button>`,
    "checkbox": attributes => `<input type="checkbox" class="eo-checkbox" ${attributes}>`,
    "file input": attributes => `<input type="file" class="eo-file" ${attributes}>`,
    "radio": attributes => `<input type="radio" class="eo-radio" ${attributes}>`,
    "range": attributes => `<input type="range" class="eo-range" value="50" ${attributes}>`,
    "select": attributes => `<select class="eo-select" ${attributes}><option>One</option></select>`,
    "switch": attributes => `<input type="checkbox" class="eo-switch" ${attributes}>`,
    "tab": attributes => `<div class="eo-tabs"><button class="eo-tabs__tab" ${attributes}>Tab</button></div>`,
  };
  // Checked and half filled, where that means something: every part is there to compare.
  const filled = "checked style='--eo-range-fill: 50%'";
  const pairs = {
    ...Object.fromEntries(Object.entries(controls).map(([name, control]) =>
      [`disabled ${name}`, [filled, `${filled} disabled`].map(control)])),
    "checkbox": ["", "checked"].map(controls.checkbox),
    "loading button": ["", "aria-busy='true'"].map(controls.button),
    "pressed button": ["aria-pressed='false'", "aria-pressed='true'"].map(controls.button),
    "progress": [20, 80].map(value => `<progress class="eo-progress" max="100" value="${value}"></progress>`),
    "radio": ["", "checked"].map(controls.radio),
    "range": [20, 80].map(value => controls.range(`style="--eo-range-fill: ${value}%"`)),
    "rule": ["<hr class='eo-hr'>", "<hr class='eo-hr' style='visibility: hidden'>"],
    "select arrow": ["", "style='appearance: none'"].map(controls.select),
    "switch": ["", "checked"].map(controls.switch),
    "tab": ["aria-selected='false'", "aria-selected='true'"].map(controls.tab),
    "selected tab, disabled": ["aria-selected='false'", "aria-selected='true'"].map(selected => controls.tab(`disabled ${selected}`)),
  };

  for (const colorScheme of ["light", "dark"]) {
    const page = await browser.newPage({ colorScheme, forcedColors: "active", reducedMotion: "reduce" });
    const draw = async (markup) => {
      await page.setContent(`<style>${css}</style><body style="background: Canvas"><div style="width: 200px; padding: 1rem">${markup}</div>`);

      return page.screenshot({ animations: "disabled", clip: { x: 0, y: 0, width: 240, height: 90 } });
    };

    for (const [name, [first, second]] of Object.entries(pairs)) {
      const before = await draw(first);

      if (before.equals(await draw(second))) {
        problems.push(`forced colors [${colorScheme}] ${name}: both states look the same`);
      }

      const isUnreadable = await page.evaluate(() => {
        const control = document.querySelector(":disabled");
        const isFile = control?.type === "file";

        if (!isFile && !control?.textContent) {
          return false;
        }

        const { color, backgroundColor } = getComputedStyle(control, isFile ? "::file-selector-button" : null);

        // The browser paints a patch in the color of the page behind the text.
        return [backgroundColor, getComputedStyle(document.body).backgroundColor].includes(color);
      });

      if (isUnreadable) {
        problems.push(`forced colors [${colorScheme}] ${name}: its text can not be read`);
      }
    }

    await page.close();
  }
}

const server = await preview({
  root,
  build: { outDir: "storybook-static" },
  preview: { port: 4189, strictPort: false },
  logLevel: "silent",
});
const base = server.resolvedUrls.local[0];
const { entries } = JSON.parse(await readFile(`${root}storybook-static/index.json`, "utf8"));
const stories = Object.values(entries).filter(({ type }) => type === "story");
const queue = stories.map(({ id }) => id);
const browser = await launch();

await Promise.all([
  checkForcedColors(browser),
  ...Array.from({ length: PAGES }, async () => {
    const page = await browser.newPage({ reducedMotion: "reduce" });

    await page.addInitScript({ content: axe.source });

    // In order: the "Every color" sheets take the longest, and come early.
    for (let id = queue.shift(); id; id = queue.shift()) {
      await checkStory(page, base, id);
    }
  }),
]);

await browser.close();
await server.close();

if (problems.length) {
  console.log(problems.sort().join("\n"));
  console.log(`\n${problems.length} accessibility problems.`);
  process.exit(1);
}

console.log(`✓ ${stories.length} stories pass in both themes, on a small screen and in a contrast theme.`);
