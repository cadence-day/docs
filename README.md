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

## Contributing

Corrections are welcome as pull requests against `main`. Every pull request gets a preview build.
