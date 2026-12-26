# Cadence Docs

The public documentation site for [Cadence](https://cadence.day): user guides, FAQ, legal pages, and the guide to building a Cadence extension. Built with [Docusaurus](https://docusaurus.io/).

The extensions SDK itself lives in [`cadence-day/extensions`](https://github.com/cadence-day/extensions).

## Local development

```bash
npm ci
npm start
```

## Build

```bash
VERCEL_ENV=preview npm run build   # stand-in values for the page placeholders
npm run restore-md                 # puts the placeholders back; run it after every build
```

`npm run build` writes values into the markdown files before building. Always run `npm run restore-md` afterwards, and never commit a substituted value.

## Languages

The user guides, FAQ, terms, privacy policy and EULA are translated into 14 languages (`ar da de el es fr he hi id ja nl pl sv zh`), the same ones as the app. The developer docs stay in English: a page with no translation falls back to English. Arabic and Hebrew render right to left.

Translations live in `i18n/<locale>/`:

- `docusaurus-plugin-content-docs/current/`: the translated pages (the same paths as `docs/`).
- `code.json`, `docusaurus-theme-classic/*.json`, `docusaurus-plugin-content-docs/current.json`: interface strings. `npx docusaurus write-translations --locale <l>` adds new keys.

Scripts:

```bash
npm run i18n:legal      # copy the privacy and EULA translations from cadence-day/landing/content/legal
npm run i18n:finalize   # add {#english-slug} heading ids and /<locale>/docs links to translated pages
npm run i18n:check      # fail if a translated page's headings do not match the English page
```

Run `i18n:finalize` after you translate or edit a page. The heading ids keep the anchors identical across languages, so an anchor link works in every locale.

## Versions

Docs are versioned by app version. `/docs` shows the latest released version, and `/docs/next` shows the unreleased `docs/` folder. When the app ships a new version, cut the matching docs version:

```bash
npm run cut-version               # reads the version from ../cadence-app/package.json
npm run cut-version -- 0.15.0     # or pass it
```

This snapshots `docs/`, the sidebar and every `i18n/<locale>` into `versioned_docs/`, `versioned_sidebars/`, `versions.json` and `i18n/<locale>/.../version-<v>`. It refuses to run when the placeholders in `docs/` have been substituted by a build, so run `npm run restore-md` first. Commit the generated files. Finish the translations before you cut, because the translated copy is a snapshot too.

## Contributing

Corrections are welcome as pull requests against `main`. Every pull request gets a preview build.
