// Prints the CHANGELOG section of a release tag. Fails when the tag, the
// packages and the changelog do not agree on the version.
//
//   node scripts/release-notes.mjs v2.0.0

import { globSync, readFileSync } from "node:fs";
import process from "node:process";



const version = process.argv[2]?.replace(/^v/, "");

if (!version) {
  throw new Error("Pass the release tag, for example v2.0.0.");
}

for (const file of globSync("packages/*/{package.json,*.csproj}")) {
  const found = /(?:"version": "|<Version>)([^"<]+)/.exec(readFileSync(file, "utf8"))?.[1];

  if (found !== version) {
    throw new Error(`${file} is at ${found}, the tag is for ${version}.`);
  }
}

const notes = readFileSync("CHANGELOG.md", "utf8")
  .split(/^(?=## )/m)
  .find(section => section.split("\n", 1)[0].trim() === `## ${version}`);

if (!notes) {
  throw new Error(`CHANGELOG.md has no "## ${version}" section.`);
}

console.log(notes.trim());
