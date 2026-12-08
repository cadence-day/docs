---
sidebar_position: 2
title: Quick start
---

# Quick start

You will build **Hour steps**, an extension with one widget that shows the steps you took in an hour. It takes about fifteen minutes.

:::note SDK 1.1.0, publishing soon
This guide uses `t`, the translate function, so it needs SDK contract 1.1.0 **(SDK 1.1.0, publishing soon)**. Until it is released, `main` of the extensions repository is contract 1.0.0, where components get no `t`. The code below was built and tested against the 1.1.0 branch of the extensions repository.
:::

You need Node 22 and a [fork](https://github.com/cadence-day/extensions/fork) of `cadence-day/extensions`.

## 1. Set up the repository

```bash
git clone git@github.com:<you>/extensions.git
cd extensions
npm ci --ignore-scripts
npm run build
```

`npm run build` builds the three SDK packages. Extensions resolve them through their built `dist/` folders, so build first.

## 2. Create the package

Every extension is a folder `extensions/<id>` and an npm workspace named `@cadence-day/ext-<id>`. The `id` is kebab-case and must equal the folder name.

```bash
mkdir -p extensions/hour-steps/src extensions/hour-steps/__tests__
cp extensions/calendar/LICENSE extensions/calendar/tsconfig.build.json extensions/hour-steps/
```

The Calendar extension is your template. Copy its `LICENSE` and `tsconfig.build.json` unchanged.

**`extensions/hour-steps/tsconfig.json`**

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": { "types": ["node"] },
  "include": ["src", "__tests__", "manifest.json"]
}
```

**`extensions/hour-steps/package.json`**

```json
{
  "name": "@cadence-day/ext-hour-steps",
  "version": "0.0.0",
  "private": false,
  "description": "Hour steps: your steps in the hour you opened.",
  "license": "Apache-2.0",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/cadence-day/extensions.git",
    "directory": "extensions/hour-steps"
  },
  "type": "module",
  "main": "./dist/src/index.js",
  "types": "./dist/src/index.d.ts",
  "exports": {
    ".": { "types": "./dist/src/index.d.ts", "default": "./dist/src/index.js" },
    "./manifest.json": "./manifest.json",
    "./package.json": "./package.json"
  },
  "files": ["dist", "src", "manifest.json"],
  "dependencies": { "@cadence-day/extensions-sdk": "0.0.0" },
  "peerDependencies": { "react": ">=18" },
  "devDependencies": {
    "@cadence-day/extensions-check": "0.0.0",
    "@cadence-day/extensions-testing": "0.0.0",
    "@types/react": "^19.0.0",
    "@types/react-test-renderer": "^19.0.0",
    "react": "^19.0.0",
    "react-test-renderer": "^19.0.0",
    "vitest": "^5.1.2"
  },
  "scripts": {
    "build": "rm -rf dist && tsc -p tsconfig.build.json",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "test": "vitest run"
  },
  "publishConfig": { "access": "public", "provenance": true }
}
```

Keep the dependency lines and versions the same as in `extensions/calendar/package.json` at the time you copy. The checker refuses any runtime dependency other than the SDK. `publishConfig` must say `public` with provenance, and `files` must include `manifest.json`.

## 3. Write the manifest

**`extensions/hour-steps/manifest.json`**

```json
{
  "contractVersion": 1,
  "id": "hour-steps",
  "name": "Hour steps",
  "summary": "Your steps in the hour you opened",
  "icon": "footprints",
  "version": "0.0.0",
  "author": { "name": "Your Name", "kind": "community", "url": "https://github.com/your-name" },
  "engine": { "sdk": "^1.1.0" },
  "platforms": ["ios"],
  "capabilities": [
    {
      "id": "health.hourly",
      "scope": { "metrics": ["steps"], "window": { "kind": "fragment" } },
      "reason": "Shows how many steps you took in the hour you open."
    }
  ],
  "widgets": [
    {
      "key": "steps",
      "titleKey": "widget.steps.title",
      "descriptionKey": "widget.steps.description",
      "sizes": ["square", "half"],
      "defaultSize": "square",
      "requires": ["health.hourly"]
    }
  ],
  "data": {
    "items": [
      {
        "key": "health.hourly",
        "plain": "Your hourly step count, read live from Apple Health and never stored",
        "fields": ["steps"],
        "store": "device-memory",
        "encrypted": "none",
        "sync": "device-only",
        "backup": "n/a",
        "retention": { "kind": "not-stored" },
        "deletable": false,
        "exportable": false,
        "appPrivacy": []
      }
    ]
  },
  "locales": {
    "en": {
      "widget.steps.title": "Hour steps",
      "widget.steps.description": "Steps you took in this hour",
      "widget.steps.label": "Steps in this hour",
      "widget.steps.stat": "Steps",
      "empty.noSteps": "No steps recorded in this hour"
    }
  }
}
```

The `reason` is shown to the user, word for word, before they switch the extension on. Keep it honest and under 120 characters. The `icon` must be a name the app allows. Check the name with a maintainer in your pull request. See the [manifest reference](./manifest.md) for every field.

## 4. Add a widget

**`extensions/hour-steps/src/index.tsx`**

```tsx
import {
  defineExtension,
  type ExtensionManifest,
  type ExtensionWidget,
  type ExtensionWidgetProps,
} from "@cadence-day/extensions-sdk";
import manifest from "../manifest.json";

interface StepsData {
  steps: number;
}

/** One `health.hourly` row, declared fields only. */
interface HourRow {
  metric: string;
  value: number;
}

function StepsWidget({ state, ui, format, t }: ExtensionWidgetProps<StepsData>) {
  if (state.status !== "ready") {
    // An `Empty` reason is the full key: the engine namespaces it as ext.<id>.<key>.
    return <ui.Empty reasonKey={state.status === "empty" ? state.reason : "ext.hour-steps.empty.noSteps"} />;
  }
  return (
    <ui.Card accessibilityLabel={t("widget.steps.label")}>
      <ui.Stat label={t("widget.steps.stat")} value={format.number(state.data.steps)} color="activity" />
    </ui.Card>
  );
}

const stepsWidget: ExtensionWidget<StepsData> = {
  key: "steps",
  request: () => [{ capability: "health.hourly" }],
  select: (results) => {
    const rows = (results["health.hourly"] as HourRow[] | undefined) ?? [];
    const steps = rows.filter((r) => r.metric === "steps").reduce((sum, r) => sum + r.value, 0);
    return steps > 0
      ? { status: "ready", data: { steps } }
      : { status: "empty", reason: "ext.hour-steps.empty.noSteps" };
  },
  fixtures: (seed) => ({ status: "ready", data: { steps: 400 + seed * 250 } }),
  Component: StepsWidget,
};

export default defineExtension({
  manifest: manifest as unknown as ExtensionManifest,
  widgets: [stepsWidget],
});
```

The widget has four parts:

- `request` is pure. It returns the queries the engine should run. It does no I/O.
- `select` is pure. It turns the engine's results into a `WidgetState`: `loading`, `empty` with a reason, `error`, or `ready` with data.
- `fixtures` gives sample data for the gallery and edit mode. Make it invented and deterministic.
- `Component` draws the state with `ui` primitives. It never fetches.

`defineExtension` checks at import time that the widget keys in the manifest and in code match. A mismatch throws, so your own tests catch it.

## 5. Test it on the fake host

**`extensions/hour-steps/__tests__/steps.test.tsx`**

```tsx
import { describe, expect, it } from "vitest";
import { act, create } from "react-test-renderer";
import { createFakeHost } from "@cadence-day/extensions-testing";
import hourSteps from "../src/index";

const HOUR = 3_600_000;
const NOW = new Date(2026, 2, 10, 12, 0).getTime();
// The hour 09:00 to 10:00, which is over, so "now" does not cut it.
const START = new Date(2026, 2, 10, 9, 0).getTime();
const ctx = { timesliceId: "t1", startMs: START, endMs: START + HOUR, isCurrent: false, activityColor: null };

const render = async (el: Parameters<typeof create>[0]) => {
  let r!: ReturnType<typeof create>;
  await act(async () => {
    r = create(el);
  });
  return r.toJSON();
};

const steps = (hourStartMs: number, value: number) => ({
  metric: "steps" as const, hourStartMs, value, min: null, max: null, unit: "count",
});

describe("hour-steps", () => {
  it("shows the steps of the hour", async () => {
    const host = createFakeHost(hourSteps, {
      now: NOW,
      sources: { healthHours: [steps(START, 1234), steps(START - HOUR, 999)] },
    });
    expect(await render(host.renderWidget("steps", { ctx })!)).toMatchObject({
      type: "sdk-Card",
      children: [{ type: "sdk-Stat", props: { label: "Steps", value: "1234" } }],
    });
  });

  it("is quiet when there are no steps", async () => {
    const host = createFakeHost(hourSteps, { now: NOW, sources: { healthHours: [] } });
    expect(await render(host.renderWidget("steps", { ctx })!)).toMatchObject({ type: "sdk-Empty" });
  });

  it("is absent when the capability is not granted", () => {
    const host = createFakeHost(hourSteps, { now: NOW, granted: [] });
    expect(host.renderWidget("steps", { ctx })).toBeNull();
  });
});
```

`createFakeHost(extension, options)` plays the engine. It only answers declared and granted capabilities. With `sources`, it picks the rows in the window, drops undeclared fields and metrics, caps the rows and freezes them, as the engine does. The first test shows this: the row from the hour before is not in the answer. The fake host renders primitives as elements named `sdk-Card`, `sdk-Stat` and so on, so you can assert on them.

Useful options:

| Option | What it does |
| --- | --- |
| `sources` | Source rows: `calendarEvents`, `healthHours`, `locationSegments`, `kv`. Projected like the engine. **(SDK 1.1.0, publishing soon)** |
| `data` | Results returned as given, with no window and no projection. The older way. |
| `granted` | Which capabilities are granted. Default: every non-optional declared one. |
| `now`, `locale`, `timeZone` | Make the test deterministic. |

The host also has `renderWidget`, `pressWidget`, `openDetail` and `resolve`. See [Code and primitives](./primitives.md#testing-with-the-fake-host).

Link the new package, then run the tests:

```bash
npm install --ignore-scripts
npm test -w extensions/hour-steps
npm run typecheck -w extensions/hour-steps
```

## 6. Run the checker

The checker is `cadence-ext-check`, from `@cadence-day/extensions-check`. It runs over every `extensions/<id>` in a repository root.

```bash
npm run check:manifest
npm run check:scan
```

```text
calendar: manifest ok
hour-steps: manifest ok
calendar: scan ok
hour-steps: scan ok
```

You can also call the binary yourself: `cadence-ext-check <manifest|scan> [repo-root]`. It exits with 1 on any finding. A finding looks like this:

```text
hour-steps: network-api (src/index.tsx): "fetch" is not allowed in extension code
hour-steps: scope-invalid (capabilities[0]): health.hourly: window.kind "day" is not allowed
```

| Code | Meaning |
| --- | --- |
| `manifest-malformed` | A field is missing or has the wrong shape, including bad `locales`, `preferences` or `data` items. |
| `capability-unknown` | The capability is not in the catalogue. |
| `scope-invalid` | The scope or a window is not allowed for that capability. |
| `engine-unsatisfied` | `engine.sdk` is not satisfied by the SDK the checker knows. |
| `widget-invalid` | Bad sizes, `requires`, a title or description key missing from `locales.en`, or `hasDetail` with no `detailSheet`. |
| `data-not-device-only` | A `data` item is not device-only. |
| `import-not-allowed`, `import-native`, `import-app-internal`, `import-escapes-package` | An import outside `react`, the SDK and your own files. |
| `dynamic-import`, `banned-token`, `network-api` | A banned construct: `import()`, `require`, `eval`, `Function`, `globalThis`, `window`, `global`, `process`, `fetch`, `XMLHttpRequest`, `WebSocket`. |
| `runtime-dependency` | A runtime dependency other than the SDK. |

The checker also validates `detailWindow` and extra `locales` tables **(SDK 1.1.0, publishing soon)**.

Before you open a pull request, run the full set from the repository root:

```bash
npm run lint && npm run typecheck && npm test && npm run check:manifest && npm run check:scan
```

Then read [Contributing and release](./contributing-and-release.md) for the changeset and the pull request.
