#!/usr/bin/env node
// Copies the translated Privacy Policy and EULA from the landing site
// (cadence-day/landing/content/legal/<locale>/) into the docs i18n folders.
//
// The landing site holds the legal texts; docs carries them too so each locale's
// docs site has the same pages as English. Run this after the landing legal
// translations change, then run `npm run i18n:finalize` to add heading ids and
// locale-aware links.
//
//   node scripts/i18n-sync-legal.mjs [locale ...]

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const landingLegal = path.resolve(root, "../cadence-day/landing/content/legal");

if (!fs.existsSync(landingLegal)) {
  console.error(`Landing legal texts not found at ${landingLegal}`);
  process.exit(1);
}

const requested = process.argv.slice(2);
const locales = (requested.length ? requested : fs.readdirSync(landingLegal))
  .filter((l) => l !== "en" && fs.existsSync(path.join(landingLegal, l)));

// Sentence-case a title that is written entirely in capitals.
function sentenceCase(text, locale) {
  const hasLower = text !== text.toLocaleUpperCase(locale);
  if (hasLower || text === text.toLocaleLowerCase(locale)) return text;
  const lower = text.toLocaleLowerCase(locale);
  return (lower.charAt(0).toLocaleUpperCase(locale) + lower.slice(1))
    .replace(/cadence/gi, "Cadence")
    .replace(/eula/gi, "EULA");
}

for (const locale of locales) {
  const outDir = path.join(root, "i18n", locale, "docusaurus-plugin-content-docs", "current", "legal");
  fs.mkdirSync(outDir, { recursive: true });

  const privacy = fs.readFileSync(path.join(landingLegal, locale, "privacy.md"), "utf8").trim();
  fs.writeFileSync(
    path.join(outDir, "privacy.md"),
    `<div class="legal-bg">\n\n${privacy}\n\n</div>\n`,
  );

  const eula = fs.readFileSync(path.join(landingLegal, locale, "eula.md"), "utf8").trim();
  const h1 = eula.match(/^#\s+(.+)$/m)?.[1] ?? "EULA";
  const title = JSON.stringify(sentenceCase(h1, locale)); // a valid YAML double-quoted string
  fs.writeFileSync(
    path.join(outDir, "eula.md"),
    `---\nid: eula\ntitle: ${title}\nsidebar_label: EULA\n---\n${eula}\n`,
  );
  console.log(`${locale}: privacy.md, eula.md`);
}
