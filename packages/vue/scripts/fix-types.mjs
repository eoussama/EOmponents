// Renames `EoButton.vue.d.ts` to `EoButton.d.vue.ts`.
//
// `vue-tsc` writes the first form, but TypeScript looks for the second when it
// resolves `./EoButton.vue` with `nodenext`, and types the component as `any`
// when it finds nothing.

import { readdir, rename } from "node:fs/promises";
import { fileURLToPath } from "node:url";



const dir = fileURLToPath(new URL("../dist/components/", import.meta.url));
const files = await readdir(dir);

await Promise.all(
  files
    .filter(file => file.endsWith(".vue.d.ts"))
    .map(file => rename(dir + file, dir + file.replace(".vue.d.ts", ".d.vue.ts"))),
);
