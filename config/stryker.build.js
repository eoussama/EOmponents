// Builds the Angular package in the sandbox of Stryker, which only links the
// dependencies once that is done. Here they are linked for the build alone.
import { execFileSync } from "node:child_process";
import { symlinkSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";



// The sandbox is in `.stryker-tmp`, two folders down from the repository.
const repository = resolve("../..");
const angular = resolve("packages/angular");
// pnpm links the second to the first.
const links = ["node_modules", "packages/angular/node_modules"];

links.forEach(link => symlinkSync(resolve(repository, link), resolve(link), "junction"));

try {
  execFileSync(process.execPath, [resolve(angular, "node_modules/@angular/cli/bin/ng.js"), "build"], { cwd: angular, stdio: "inherit" });
}
finally {
  links.forEach(link => unlinkSync(resolve(link)));
}
