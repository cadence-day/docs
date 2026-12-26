---
sidebar_position: 2
title: Create an extension
slug: /extensions/create-cadence-extension
---

# Create an extension with `create-cadence-extension`

`create-cadence-extension` scaffolds a new Cadence extension package, so you can start on your widget instead of on setup. It needs Node 22.

```bash
npx create-cadence-extension my-extension
```

## What it asks

It asks for what you did not pass as a flag. Every question has a flag, and `--yes` takes the default for anything you leave out.

| Question | Flag | Default |
| --- | --- | --- |
| Name. The kebab-case form is the extension id and the folder name. | the first argument | none, required |
| Display name, the name the gallery shows | `--display-name` | from the name |
| Description, one line | `--description` | "A Cadence extension." |
| Author | `--author` | your `git config user.name` |
| Template | `-t`, `--template` | `blank` |
| TypeScript | `--ts`, `--no-ts` | TypeScript |
| Capabilities to request | `-p`, `--permissions` | none |
| Package manager | `--pm` | the one that ran the command |
| Initialise a git repository | `--no-git` to skip | yes |
| Install dependencies | `--no-install` to skip | yes |

`-d, --dir <path>` sets the target folder, and `--force` writes into a folder that is not empty. `npx create-cadence-extension --help` lists every flag. Two examples that ask nothing:

```bash
npx create-cadence-extension steps-card --template metric-card --yes
npx create-cadence-extension agenda -t widget -p calendar.events --no-install -y
```

## Templates

| Template | What you get |
| --- | --- |
| `blank` | One widget in the hour sheet, drawn with SDK primitives |
| `widget` | An hour-sheet widget that opens its own detail sheet on a tap, like Calendar |
| `metric-card` | A card the app draws from Apple Health (`health.hourly`), with no component code |
| `preferences` | A widget plus a switch that the app's settings screen draws and the widget reads |

An extension cannot draw a settings screen of its own. It declares `preferences` in the manifest and the app draws the switches.

## Capabilities

An extension requests no capabilities by default. `timeslice.context`, the hour itself, is always declared, except by `metric-card`, which declares `health.hourly` instead. You can add `health.hourly`, `calendar.events`, `location.segments`, `storage.kv` and `links.open`. `links.open` cannot go beside the three sensor capabilities.

Extensions that sign in to a service (`auth.oauth`, `network.fetch`) name a provider that Cadence registers, so the wizard does not offer them. Start from the Strava or GitHub extension in the [extensions repository](https://github.com/cadence-day/extensions/tree/main/extensions) instead.

## What it writes

A package with a `manifest.json`, `locales/en.json`, a widget in `src/`, tests on the fake host in `__tests__/`, a `README.md`, an Apache-2.0 `LICENSE`, and the config for TypeScript and ESLint. It also writes `scripts/validate.mjs`, which runs the checker.

The scripts are `dev`, `test`, `typecheck`, `lint`, `validate` and `build`. The starter tests and the checker pass on the first run:

```bash
cd my-extension
npm install
npm test
npm run validate
```

Run it inside a checkout of `cadence-day/extensions` with `--dir extensions/<id>`, and the package is named `@cadence-day/ext-<id>` and set up to be published from that repository, like the reference extensions.

The wizard sends no telemetry, uses the network only for the dependency install you opt into, and writes nothing outside the target folder.

## Next

Edit the `reasons` in `manifest.json` in your own words before you share the extension. Then continue with the [Quick start](/docs/developers/extensions/quick-start) from step 3, *Write the manifest*, and the [Manifest reference](/docs/developers/extensions/manifest).
