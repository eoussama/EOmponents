// The docs use their own build of the stylesheet — which doubles as a real
// example of configuring the library through Sass:
//
//   - no cascade layers, because VitePress ships unlayered CSS that would
//     otherwise always win;
//   - no `base` module, because VitePress owns the page's document styles.

import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const here = dirname(fileURLToPath(import.meta.url));
const core = dirname(createRequire(import.meta.url).resolve('@eomponents/core/package.json'));
const out = join(here, '..', '.vitepress', 'theme', 'generated');

const { css } = sass.compileString(
  `@use "scss" with ($layer: false, $exclude: (base));`,
  { loadPaths: [core], style: 'compressed' },
);

await mkdir(out, { recursive: true });
await writeFile(join(out, 'eomponents.css'), css);
console.log(`docs stylesheet → ${(Buffer.byteLength(css) / 1024).toFixed(1)} kB`);
