import process from "node:process";
import * as playwright from "playwright-core";



/**
 * @description
 * Starts the browser the checks run in: your installed Chrome, or Edge when
 * there is none. Two variables change that:
 *
 * - `PLAYWRIGHT_BROWSER=firefox` or `PLAYWRIGHT_BROWSER=webkit` uses the build Playwright downloads
 *   with `pnpm exec playwright-core install <name>`.
 * - `CHROME_PATH` points at another Chromium.
 *
 * @returns {Promise<import("playwright-core").Browser>} The browser.
 */
export async function launch() {
  const { CHROME_PATH, PLAYWRIGHT_BROWSER } = process.env;
  const { chromium } = playwright;

  if (PLAYWRIGHT_BROWSER === "firefox" || PLAYWRIGHT_BROWSER === "webkit") {
    return playwright[PLAYWRIGHT_BROWSER].launch();
  }

  if (CHROME_PATH) {
    return chromium.launch({ executablePath: CHROME_PATH, args: ["--no-sandbox"] });
  }

  return chromium.launch({ channel: "chrome" }).catch(() => chromium.launch({ channel: "msedge" }));
}
