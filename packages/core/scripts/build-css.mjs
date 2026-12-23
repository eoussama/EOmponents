// Compiles the SCSS entry points into dist/css (expanded + minified).
//
//   node scripts/build-css.mjs           one-off build
//   node scripts/build-css.mjs --watch   rebuild on change

import { Buffer } from "node:buffer";
import { watch } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { transform } from "lightningcss";
import * as sass from "sass";



const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "dist", "css");
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));

const banner = `/*!
 * EOmponents v${pkg.version}
 * Vivid lightweight stylesheet.
 * ${pkg.homepage}
 * Licensed under ${pkg.license}.
 */
`;

const entries = [
  { source: "scss/eomponents.scss", name: "eomponents" },
  { source: "scss/eomponents.unlayered.scss", name: "eomponents.unlayered" },
];

const kb = text => `${(Buffer.byteLength(text) / 1024).toFixed(1)} kB`;

async function build() {
  await mkdir(outDir, { recursive: true });

  for (const { source, name } of entries) {
    const started = performance.now();
    const { css, sourceMap } = sass.compile(join(root, source), {
      style: "expanded",
      sourceMap: true,
      sourceMapIncludeSources: true,
    });

    const expanded = `${banner}${css}\n/*# sourceMappingURL=${name}.css.map */\n`;
    const { code } = transform({
      filename: `${name}.css`,
      code: Buffer.from(css),
      minify: true,
    });
    const minified = `${banner}${code.toString()}\n`;

    await writeFile(join(outDir, `${name}.css`), expanded);
    await writeFile(join(outDir, `${name}.css.map`), JSON.stringify(sourceMap));
    await writeFile(join(outDir, `${name}.min.css`), minified);

    const ms = Math.round(performance.now() - started);

    console.log(
      `${relative(root, join(outDir, name))}.css  ${kb(expanded)}  →  .min.css ${kb(minified)}  (${ms} ms)`,
    );
  }
}

await build();

if (process.argv.includes("--watch")) {
  console.log("Watching scss/ …");
  let timer;

  watch(join(root, "scss"), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      build().catch(error => console.error(error.message ?? error));
    }, 60);
  });
}
