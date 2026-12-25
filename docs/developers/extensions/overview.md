---
sidebar_position: 1
title: Build an extension
---

# Build an extension

An extension adds a widget, and optionally a detail sheet, to the Cadence timeslice sheet. This section shows you how to write one, test it, and get it into the app.

Extensions live in a public repository, [`cadence-day/extensions`](https://github.com/cadence-day/extensions), under the Apache-2.0 licence. The Cadence app bundles reviewed, pinned versions of them when it is built. It never downloads extension code while it runs.

:::note Which SDK version this section covers
Everything here is written for **SDK contract 1.1.0**. It is **SDK 1.1.0, publishing soon**: today's `main` of the extensions repository is contract 1.0.0. Each feature that exists only in 1.1.0 is marked **(SDK 1.1.0, publishing soon)**. If you use one, set `"engine": { "sdk": "^1.1.0" }` in your manifest. An app on an older contract refuses the extension instead of crashing on it.

There are two version numbers. The *contract version* is what `engine.sdk` is checked against. The *npm version* of the three packages (`@cadence-day/extensions-sdk`, `-testing` and `-check`) is separate, and stays on `0.x`.
:::

## Read in this order

1. **[Quick start](./quick-start.md).** Create a package, write a manifest, add a widget, test it, run the checker. Soon, [`create-cadence-extension`](/docs/extensions/create-cadence-extension) will scaffold the package for you.
2. **[Manifest reference](./manifest.md).** Every field of `manifest.json`.
3. **[Code and primitives](./primitives.md).** The widget and detail sheet shapes, the UI primitives, press actions, `Swatch` and `t`.
4. **[Worked example: Calendar](./worked-example-calendar.md).** A real extension, file by file.
5. **[Contributing and release](./contributing-and-release.md).** DCO, changesets, review, and how a merged PR reaches users.

## What an extension is

An extension is an npm package with three parts:

- **A manifest** (`manifest.json`). It names the extension, says which data it needs and why, lists its widgets, and declares what it collects.
- **Widgets.** Each one is a small React component plus two pure functions. `request` says which data it wants. `select` turns that data into a state. The component draws the state.
- **A detail sheet** (optional). It opens when the user taps a widget, and can show a wider window of the same data.

An extension never fetches data. It *asks*, in the manifest and in `request`. The Cadence app, called **the engine**, does the reading, applies the limits, and hands the extension a plain copy.

An extension draws only with SDK primitives such as `Card`, `Row` and `Stat`. The engine implements them natively. So extension code needs no `react-native` and no native build, and you can test it on a fake host with no Cadence account and no simulator.

## What an extension can do

- Read the data its manifest declares, for the window the engine allows, never later than now.
- Draw a widget on the timeslice sheet, and a detail sheet from it.
- Offer boolean preferences, which the engine draws as switches.
- Show its own strings, in more than one language.

The data you can ask for is a closed list of five **capabilities**:

| Capability | What the engine hands you | Windows |
| --- | --- | --- |
| `timeslice.context` | Start, end (cut at now), whether it is the current hour, the activity colour. Always available. | none |
| `health.hourly` | Hourly Apple Health rows for the metrics you declare. | `fragment`, or `lastDays` up to 30 |
| `location.segments` | Places or paths for the window, at the precision you declare. | `fragment`, or `lastDays` up to 7 |
| `calendar.events` | Timed events from the phone's calendar, with only the fields you declare. | `fragment`, `day`, or `lastDays` up to 7 |
| `storage.kv` | A small key-value store for the extension, on the device only. | quota in KB, up to 256 |

The [manifest reference](./manifest.md#capabilities) has the scope of each.

## What an extension can never do

These limits hold in version 1. Do not build on anything outside them.

1. Read encryption keys, encrypted values or any ciphertext.
2. Read notes (text or counts), activity names, tracker or module entries, or any stored row of the app's data.
3. Touch storage directly. There is no database handle, no SQL, no server client, no sign-in session, no secure store.
4. Use the network. There is no `fetch`, `XMLHttpRequest`, `WebSocket`, deep link or `Linking.openURL`.
5. Use a native module, the filesystem, a config plugin, an entitlement or an OS permission prompt.
6. Read another extension's manifest data, preferences or `storage.kv` keys.
7. Write core data, or put any value in a log or analytics event.
8. Read a flag, the build configuration, environment variables or `__DEV__`.
9. See any hour or day outside the window the engine allows, or anything after now.

Network, secrets and writes are not capabilities in version 1. Requests to add them are declined.

## How "never" is enforced, and its limit

Four layers work together:

1. **The surface.** The SDK gives you types and primitives. No engine type is importable, and the engine passes your components only the props described in these docs.
2. **Static checks.** The checker, [`@cadence-day/extensions-check`](./quick-start.md#6-run-the-checker), runs in the library's CI. The app's own build gate is specified to run the same scan. The checker limits imports to `react`, the SDK and your own relative files. It bans runtime dependencies beyond the SDK and React. It also bans `require`, dynamic `import()`, `eval`, `Function`, `globalThis`, `window`, `global`, `process`, `fetch`, `XMLHttpRequest` and `WebSocket`.
3. **The approved list.** By design, the app records the exact version and the capabilities it approved for each extension. A new version that asks for more is held until a person reviews it. See [Contributing and release](./contributing-and-release.md#how-an-extension-reaches-users).
4. **Human review.** A maintainer reads every pull request.

:::caution This is not a sandbox
Extension code is bundled into the app and runs in the same JavaScript context. The checker and the review make a hostile extension *detectable* before release. They do not make it *impossible* at run time. That is why version 1 gives extensions no network, no secret and no write.
:::

## Coming: connected accounts

Extensions that read your account at a provider, such as Strava or Linear, are planned. They need sign-in through OAuth and a way to make a request to the provider. **None of this is in the SDK yet**, and the details may change.

What is planned:

- An `auth.oauth` field in the manifest, naming one provider from a list the engine owns.
- A `network.fetch` capability. The engine makes the request, with a token it holds in the device Keychain. The extension never sees the token and never calls `fetch` itself.
- Hosts, paths and methods limited to what the provider's entry in the engine allows, and no combination with health, location or calendar data.

Today the checker refuses `network.fetch` as an unknown capability, and the manifest schema has no `auth` field. Do not build against these ideas yet.
