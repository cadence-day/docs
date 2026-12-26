// Freezes the docs for one app release: `npm run cut-version -- 0.15.0`
//
// - Copies docs/ and the sidebars to versioned_docs/version-<v> (Docusaurus `docs:version`).
// - Copies every language's translated pages the same way (i18n/<locale>/.../current -> version-<v>).
// - The newest version becomes the default at /docs. The live files in docs/ stay "Next".
//
// Without an argument it reads the version of the app: ../cadence-app/package.json when this repo sits in the
// architecture repo. Run it when the app version is released, with the placeholders in place (never after a build
// without `npm run restore-md`).
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const fail = (msg) => {
  console.error(`cut-version: ${msg}`);
  process.exit(1);
};

let version = process.argv[2];
if (!version) {
  const appPackage = path.resolve(root, "../cadence-app/package.json");
  if (!fs.existsSync(appPackage)) fail("give the version: npm run cut-version -- 0.15.0");
  version = JSON.parse(fs.readFileSync(appPackage, "utf8")).version;
  console.log(`App version from ${appPackage}: ${version}`);
}
if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`"${version}" is not a version like 1.2.3`);

const versionsFile = path.join(root, "versions.json");
const existing = fs.existsSync(versionsFile) ? JSON.parse(fs.readFileSync(versionsFile, "utf8")) : [];
if (existing.includes(version)) fail(`${version} is already cut`);

// A build writes real values into the pages. A snapshot taken then would freeze them.
const STAND_INS = ["contact-email-not-set@example.com", "(office address not set)", "http://localhost:3000"];
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const dirty = walk(path.join(root, "docs")).filter((f) => f.endsWith(".md") && STAND_INS.some((s) => fs.readFileSync(f, "utf8").includes(s)));
if (dirty.length) fail(`build values are written into ${dirty.join(", ")}. Run: npm run restore-md`);

const docusaurus = spawnSync("npx", ["docusaurus", "docs:version", version], { cwd: root, stdio: "inherit" });
if (docusaurus.status !== 0) fail("docusaurus docs:version failed");

// Docusaurus only snapshots the English files. The translations are copied the same way.
const i18n = path.join(root, "i18n");
if (fs.existsSync(i18n)) {
  for (const locale of fs.readdirSync(i18n)) {
    const plugin = path.join(i18n, locale, "docusaurus-plugin-content-docs");
    const current = path.join(plugin, "current");
    if (fs.existsSync(current)) fs.cpSync(current, path.join(plugin, `version-${version}`), { recursive: true });
    const labels = path.join(plugin, "current.json");
    if (fs.existsSync(labels)) fs.copyFileSync(labels, path.join(plugin, `version-${version}.json`));
  }
}
console.log(`Cut ${version}. Commit versions.json, versioned_docs, versioned_sidebars and i18n.`);
