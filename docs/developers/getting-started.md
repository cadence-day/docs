---
sidebar_position: 1
title: Developers
---

# Developers

This section is for people who want to build an **extension** for Cadence: a widget, and optionally a detail sheet, that appears on the timeslice sheet in the app. Users find extensions in **Settings → Extensions**, read what each one reads, and switch it on. See [Extensions](/docs/features/extensions) for what they see.

Extensions are written against the open-source Cadence extensions SDK, in the public [`cadence-day/extensions`](https://github.com/cadence-day/extensions) repository (Apache-2.0). You need Node and TypeScript. You do not need a Cadence account, a native build or a simulator to write and test one.

## Start here

1. [Build an extension](./extensions/overview.md): what an extension is, what it can and can never read.
2. [Create an extension with `create-cadence-extension`](/docs/extensions/create-cadence-extension): scaffold a new package.
3. [Quick start](./extensions/quick-start.md): write a widget, test it, run the checker.
4. [Manifest reference](./extensions/manifest.md) and [Code and primitives](./extensions/primitives.md).
5. [Worked example: Calendar](./extensions/worked-example-calendar.md).
6. [Contributing and release](./extensions/contributing-and-release.md): sign-off, review, and how an extension reaches users.

## Questions

Open an issue in [`cadence-day/extensions`](https://github.com/cadence-day/extensions), or ask in the [Cadence Discord](https://discord.gg/cW9gCRA6Kn). Report a security problem privately, through the repository's **Security** tab.
