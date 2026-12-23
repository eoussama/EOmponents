// Copies the built stylesheet and runtime from @eoussama/eomponents into wwwroot,
// where the Razor class library serves them as static web assets:
//
//   _content/EOmponents.Blazor/eomponents.css
//   _content/EOmponents.Blazor/eomponents.global.js

import { copyFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";



const here = dirname(fileURLToPath(import.meta.url));
const core = dirname(createRequire(import.meta.url).resolve("@eoussama/eomponents/package.json"));
const wwwroot = join(here, "..", "wwwroot");

const assets = [
  ["dist/css/eomponents.css", "eomponents.css"],
  ["dist/css/eomponents.min.css", "eomponents.min.css"],
  ["dist/css/eomponents.unlayered.css", "eomponents.unlayered.css"],
  ["dist/eomponents.global.js", "eomponents.global.js"],
];

await mkdir(wwwroot, { recursive: true });

for (const [from, to] of assets) {
  await copyFile(join(core, from), join(wwwroot, to));
}

console.log(`blazor: synced ${assets.length} assets into wwwroot`);
