// Finishes the declarations `vue-tsc` wrote.
//
// 1. Renames `EoButton.vue.d.ts` to `EoButton.d.vue.ts`. TypeScript looks for the
//    second when it resolves `./EoButton.vue` with `nodenext`, and types the
//    component as `any` when it finds nothing.
// 2. Copies them to `dist/cjs`. A declaration file is ESM or CommonJS like the
//    package it is in, and `require()` needs the second kind.

import { copyFile, mkdir, readdir, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";



const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const cjs = join(dist, "cjs");
const written = await readdir(dist, { recursive: true });

await mkdir(cjs);
await writeFile(join(cjs, "package.json"), "{ \"type\": \"commonjs\" }\n");

await Promise.all(
  written
    .filter(file => file.endsWith(".d.ts"))
    .map(async (file) => {
      const name = file.replace(/\.vue\.d\.ts$/, ".d.vue.ts");
      const copy = join(cjs, name);

      await rename(join(dist, file), join(dist, name));
      await mkdir(dirname(copy), { recursive: true });
      await copyFile(join(dist, name), copy);
    }),
);
