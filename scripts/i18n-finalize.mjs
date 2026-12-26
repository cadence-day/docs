// Run after translating pages: `npm run i18n:finalize` (all languages) or `-- da fr` (some).
// `npm run i18n:check` only reports, and exits 1 when something is off.
//
// For each translated page in i18n/<locale>/docusaurus-plugin-content-docs/current:
//  1. Every heading gets an explicit id, the one the English heading has, so links to #sections keep working in
//     every language. The headings must be the same in number and order as the English page.
//  2. Absolute links to /docs/... get the language prefix (/da/docs/...), because Docusaurus only does that for
//     links between files.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const CHECK = process.argv.includes("--check");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const i18nDir = path.join(root, "i18n");
if (!fs.existsSync(i18nDir)) {
  console.log("No translations yet.");
  process.exit(0);
}
const locales = fs.readdirSync(i18nDir).filter((l) => l !== "en" && (only.length === 0 || only.includes(l)));

const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))
    : [];

/** GitHub's heading slugs, which Docusaurus uses, for the (English) source headings. Repeats get -1, -2. */
class Slugger {
  seen = new Map();
  slug(text) {
    const base = text.toLowerCase().replace(/[^\p{L}\p{N}\p{M}\- _]/gu, "").replace(/ /g, "-");
    const n = this.seen.get(base) ?? 0;
    this.seen.set(base, n + 1);
    return n === 0 ? base : `${base}-${n}`;
  }
}

const ID = /\s*\{#([\w-]+)\}\s*$/;
const plain = (t) => t.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*_]/g, "").trim();

/** Headings outside code fences: [{ line, level, text, id }]. */
function headings(lines) {
  let fence = false;
  const out = [];
  lines.forEach((line, i) => {
    if (/^```/.test(line)) fence = !fence;
    const m = !fence && /^(#{1,6}) +(.*)$/.exec(line);
    if (m) {
      const id = ID.exec(m[2])?.[1] ?? null;
      out.push({ line: i, level: m[1].length, text: m[2].replace(ID, ""), id });
    }
  });
  return out;
}

const problems = [];
let changed = 0;
for (const locale of locales) {
  const base = path.join(root, "i18n", locale, "docusaurus-plugin-content-docs", "current");
  for (const file of walk(base).filter((f) => f.endsWith(".md"))) {
    const rel = path.relative(base, file);
    const english = path.join(root, "docs", rel);
    const where = `${locale}/${rel}`;
    if (!fs.existsSync(english)) {
      problems.push(`${where}: no English page ${rel}`);
      continue;
    }
    const src = fs.readFileSync(file, "utf8");
    const lines = src.split("\n");
    const theirs = headings(lines);
    const ours = headings(fs.readFileSync(english, "utf8").split("\n"));
    if (theirs.length !== ours.length) {
      problems.push(`${where}: ${theirs.length} headings, English has ${ours.length}`);
      continue;
    }
    const slugger = new Slugger();
    ours.forEach((h, i) => {
      if (theirs[i].level !== h.level) problems.push(`${where}: heading ${i + 1} is level ${theirs[i].level}, English is ${h.level}`);
      const id = h.id ?? slugger.slug(plain(h.text));
      if (h.id) slugger.slug(h.id);
      if (theirs[i].id !== id) lines[theirs[i].line] = `${"#".repeat(h.level)} ${theirs[i].text} {#${id}}`;
    });
    const out = lines
      .join("\n")
      // [text](/docs/x) -> [text](/da/docs/x); leaves already-prefixed and external links alone
      .replace(/\]\(\/docs\//g, `](/${locale}/docs/`);
    if (out !== src) {
      changed++;
      if (CHECK) problems.push(`${where}: needs i18n:finalize`);
      else fs.writeFileSync(file, out);
    }
  }
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(CHECK ? "Translations are in order." : `Finalised ${changed} page(s).`);
