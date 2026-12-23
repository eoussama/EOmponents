// Drives the four example pages in a real browser and checks that each
// framework package behaves the same: bindings, tabs, the native dialog, the
// range fill and the theme.
//
//   pnpm --filter @eoussama/eomponents-examples e2e
//
// Uses your installed Chrome, or Edge when there is none. Set CHROME_PATH to
// point at another Chromium.

import assert from "node:assert/strict";
import process from "node:process";
import { chromium } from "playwright-core";
import { preview } from "vite";



const frameworks = ["react", "vue", "svelte", "angular"];

const server = await preview({ preview: { port: 4179, strictPort: false }, logLevel: "silent" });
const base = server.resolvedUrls.local[0];

const browser = process.env.CHROME_PATH
  ? await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ["--no-sandbox"] })
  : await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch({ channel: "msedge" }));

let failed = 0;

for (const framework of frameworks) {
  const page = await browser.newPage({ viewport: { width: 1000, height: 800 } });
  const errors = [];

  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  const state = async () => JSON.parse(await page.locator("#state").textContent());
  // Frameworks repaint asynchronously (and <dialog> fires `close` in a later
  // task), so state is awaited rather than read at once.
  const expectState = async (expected) => {
    try {
      await page.waitForFunction(
        (wanted) => {
          const current = JSON.parse(document.querySelector("#state").textContent);

          return Object.entries(wanted).every(([key, value]) => current[key] === value);
        },
        expected,
        { timeout: 3000 },
      );
    }
    catch {
      assert.deepEqual(await state(), { ...(await state()), ...expected });
    }
  };
  const visiblePanel = () => page.locator("[role=\"tabpanel\"]:not([hidden])").textContent();
  const dialogIsModal = () =>
    page.waitForFunction(() => document.querySelector("dialog").matches(":modal"), null, { timeout: 3000 });
  const steps = [];
  const step = async (name, run) => {
    await run();
    steps.push(name);
  };

  try {
    await page.goto(`${base}${framework}.html`, { waitUntil: "networkidle" });

    await step("renders with the stylesheet", async () => {
      assert.deepEqual(await state(), { name: "", agree: false, volume: 40, tab: 0, open: false, theme: null });
      const button = await page.locator("#open").evaluate((el) => {
        const style = getComputedStyle(el);

        return { className: el.className, background: style.backgroundColor, shadow: style.boxShadow };
      });

      assert.match(button.className, /\beo-btn\b/);
      assert.match(button.className, /\beo-red\b/);
      assert.equal(button.background, "rgb(231, 50, 50)");
      assert.notEqual(button.shadow, "none");
    });

    await step("field: typing updates state, label is linked", async () => {
      await page.getByLabel("Name").fill("Ada");
      await expectState({ name: "Ada" });
    });

    await step("checkbox: click updates state", async () => {
      await page.getByLabel("I agree").check();
      await expectState({ agree: true });
    });

    await step("range: keyboard updates state and the track fill", async () => {
      const range = page.locator("#volume");

      assert.equal(await range.evaluate(el => el.style.getPropertyValue("--eo-range-fill")), "40%");
      await range.focus();
      await page.keyboard.press("ArrowRight");
      await expectState({ volume: 41 });
      assert.equal(await range.evaluate(el => el.style.getPropertyValue("--eo-range-fill")), "41%");
    });

    await step("tabs: ARIA wiring, click and arrow keys", async () => {
      const tabs = page.getByRole("tab");

      assert.equal(await tabs.nth(0).getAttribute("aria-selected"), "true");
      assert.equal(await visiblePanel(), "First");

      await tabs.nth(2).click();
      await expectState({ tab: 2 });
      assert.equal(await visiblePanel(), "Third");

      await page.keyboard.press("ArrowLeft");
      await expectState({ tab: 1 });
      assert.equal(await visiblePanel(), "Second");
      assert.equal(await tabs.nth(1).evaluate(el => el === document.activeElement), true);

      await page.keyboard.press("Home");
      await expectState({ tab: 0 });
    });

    await step("dialog: opens as a modal, Esc closes and state follows", async () => {
      await page.locator("#open").click();
      await dialogIsModal();
      await expectState({ open: true });
      assert.equal(await page.getByRole("dialog").getAttribute("aria-labelledby") !== null, true);
      assert.equal(await page.getByRole("dialog", { name: "Delete project?" }).count(), 1);

      await page.keyboard.press("Escape");
      await page.waitForFunction(() => !document.querySelector("dialog").open);
      await expectState({ open: false });
    });

    await step("dialog: closes from a button and from the backdrop", async () => {
      await page.locator("#open").click();
      await page.locator("#cancel").click();
      await page.waitForFunction(() => !document.querySelector("dialog").open);
      await expectState({ open: false });

      await page.locator("#open").click();
      await dialogIsModal();
      await page.mouse.click(5, 5);
      await page.waitForFunction(() => !document.querySelector("dialog").open);
      await expectState({ open: false });
    });

    await step("theme: toggling repaints and is reflected in state", async () => {
      const before = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--eo-surface").trim());

      await page.locator("#theme").click();
      await page.waitForFunction(() => document.documentElement.getAttribute("data-eo-theme") === "dark");
      await page.waitForFunction(() => JSON.parse(document.querySelector("#state").textContent).theme === "dark");
      const after = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--eo-surface").trim());

      assert.notEqual(before, after);
    });

    assert.deepEqual(errors, [], "no errors in the console");
    console.log(`✓ ${framework.padEnd(8)} ${steps.length} checks`);
  }
  catch (error) {
    failed++;
    console.log(`✗ ${framework.padEnd(8)} failed after: ${steps.at(-1) ?? "nothing"}`);
    console.log(`  ${String(error.message ?? error).split("\n").join("\n  ")}`);
    if (errors.length) {
      console.log(`  console: ${errors.join(" | ")}`);
    }
  }
  finally {
    await page.close();
  }
}

await browser.close();
await new Promise(resolve => server.httpServer.close(resolve));

if (failed) {
  console.log(`\n${failed} of ${frameworks.length} frameworks failed.`);
  process.exit(1);
}

console.log(`\nAll ${frameworks.length} frameworks behave the same in a real browser.`);
