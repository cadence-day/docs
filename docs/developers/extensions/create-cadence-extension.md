---
sidebar_position: 2
title: Create an extension
slug: /extensions/create-cadence-extension
---

# Create an extension with `create-cadence-extension`

:::note Coming soon
`create-cadence-extension` is being built and is not published yet. Until it is, follow the [Quick start](/docs/developers/extensions/quick-start), which sets up the same package by hand.
:::

`create-cadence-extension` scaffolds a new Cadence extension package, so you can start on your widget instead of on setup.

```bash
npx create-cadence-extension
```

It asks you for:

- **A name** for the extension. Its id is the kebab-case form, and it names the folder.
- **A template**: for example a blank extension, or one with a widget ready to edit.
- **TypeScript**.
- **Whether to install dependencies.**
- **Whether to initialise a git repository.**

It then writes a package with a `manifest.json`, a widget, a test on the fake host, and the scripts to run the tests and the checker. From there, continue with the [Quick start](/docs/developers/extensions/quick-start) from step 3, *Write the manifest*, and the [Manifest reference](/docs/developers/extensions/manifest).

{/* TODO(extensions-sdk): replace this list with the exact prompts, command-line flags, template names and generated file tree once `create-cadence-extension` is published. Do not document flags beyond name, template, TypeScript, install dependencies and git init until then. */}
