---
sidebar_position: 3
title: Manifest reference
---

# Manifest reference

`manifest.json` sits at the root of your extension folder. The checker validates it, and the app reads it without running any of your code. A JSON Schema is published in the SDK as `@cadence-day/extensions-sdk/manifest.schema.json`. The TypeScript type is `ExtensionManifest`.

Fields marked **(SDK 1.1.0, publishing soon)** exist only in contract 1.1.0.

## Top-level fields

| Field | Required | What it is |
| --- | --- | --- |
| `contractVersion` | yes | Always `1`. This is the manifest format, not the SDK version. |
| `id` | yes | Kebab-case, unique, equal to the folder name. For example `calendar`. |
| `name` | yes | The name users see, in normal case. |
| `summary` | yes | One line for the gallery row. |
| `icon` | yes | An icon name from the app's allow-list. |
| `version` | yes | Semver of your extension. It matches `package.json`. The release process copies it for you. |
| `author` | yes | `{ "name": "...", "kind": "community", "url": "..." }`. `kind` is `cadence` or `community`. `url` is optional. |
| `engine` | yes | `{ "sdk": "^1.1.0" }`. The contract range your code was built against. Use `^`, `~` or an exact version. |
| `platforms` | yes | Where the extension can be switched on: any of `ios`, `web`, `android`. |
| `flag` | no | The app's feature-flag key. It defaults to your `id`. A maintainer adds the key in the app. Leave it out unless asked. |
| `capabilities` | yes | The data you ask for. See [Capabilities](#capabilities). |
| `widgets` | yes | Your widgets. See [Widgets](#widgets). |
| `detailSheet` | no | `{ "key": "..." }`. See [The detail sheet](#the-detail-sheet). |
| `data` | yes | What you collect. See [Data](#data-the-privacy-declaration). |
| `preferences` | no | Boolean switches. See [Preferences](#preferences). |
| `locales` | yes | Your strings. See [Locales](#locales). |

## Capabilities

Each entry in `capabilities` has an `id`, a `scope`, a `reason`, and optionally `optional`.

```json
{
  "id": "calendar.events",
  "scope": { "fields": ["time", "title", "calendarColor"], "window": { "kind": "fragment" }, "detailWindow": { "kind": "day" } },
  "reason": "Shows the events of the hour you open, and that day's agenda. Read live from your phone, never stored."
}
```

- **`reason`** is 1 to 120 characters. The user reads it, word for word, on the consent screen before they switch the extension on.
- **`optional: true`** means the widget degrades quietly when the user does not grant it.
- Each capability may be declared once.
- Ask for the least you need. The engine clamps every request to the scope you declared.

### Scope of each capability

| Capability | Scope |
| --- | --- |
| `timeslice.context` | `{}` |
| `health.hourly` | `metrics`: a non-empty list from `heartRate`, `steps`, `activeEnergy`, `sleep`, `workouts`, `mindfulMinutes`, `distanceWalkingRunning`, `distanceCycling`, `flightsClimbed`, `exerciseMinutes`, `standHours`, `restingHeartRate`, `heartRateVariability`. `window` and optional `detailWindow`: `fragment` or `lastDays` (`max` 1 to 30). |
| `location.segments` | `precision`: `place` (the centre and kind of a place) or `path` (a capped list of points). `window` and optional `detailWindow`: `fragment` or `lastDays` (`max` 1 to 7). |
| `calendar.events` | `fields`: a non-empty list from `time`, `title`, `calendarColor`. `window` and optional `detailWindow`: `fragment`, `day` or `lastDays` (`max` 1 to 7). |
| `storage.kv` | `quotaKb`: an integer from 1 to 256. |

A scope with a key that is not listed fails the check. `title` is sensitive: show it, never store it. The engine never stores calendar events, and an extension that writes a title to `storage.kv` fails review.

### What the engine hands your `select`

You get plain, frozen copies of the rows, with only the fields you declared.

| Capability | Result |
| --- | --- |
| `timeslice.context` | `{ timesliceId, startMs, endMs, isCurrent, activityColor }`. No activity name, no note text. |
| `health.hourly` | A list of `{ metric, hourStartMs, value, min, max, unit }`. A `workouts` row also has `workouts`, a list of `{ type, minutes, km?, mi?, kcal? }`. |
| `location.segments` | A list of `{ kind, startMs, endMs, centroid, path? }`. `kind` is `stay` or `journey`. Points are `{ latitude, longitude }`. `path` only with `precision: "path"`. |
| `calendar.events` | A list of `{ startMs, endMs, title?, calendarColor? }`, with only the declared fields. All-day events are never included. |
| `storage.kv` | An object of string keys and string values. |

Times are cut to the window. The engine caps rows. The fake host uses the same caps: 50 calendar events, 24 location segments, 100 path points per segment, 12 workouts per hour, and 30 days of health rows.

If nothing came back for any of your queries, the engine does not call `select`. The state is `{ status: "empty", reason: "no-data" }` instead. An undeclared capability, an undeclared metric or a wider window gets the same answer as "no data", so a probe learns nothing.

## Windows

A window says how much time a query can see. There are three kinds:

| Kind | What you can see |
| --- | --- |
| `{ "kind": "fragment" }` | The hour (fragment) the widget or sheet was opened from, cut at now. |
| `{ "kind": "day" }` | The local day of that fragment. Only for `calendar.events`. |
| `{ "kind": "lastDays", "max": 7 }` | The last `max` local days up to now. `max` is an integer from 1 up to the limit in the table above. |

The engine never shows anything after now.

### `window` and `detailWindow` (SDK 1.1.0, publishing soon)

`window` is what widgets see. `detailWindow` is what the detail sheet sees. If you leave it out, the sheet sees `window`, as in 1.0.0.

`detailWindow` must be **at least as wide** as `window`, from narrow to wide: `fragment`, then `day`, then `lastDays` (ordered by `max`). The checker refuses a narrower one.

The Calendar widget reads one hour, and its sheet reads a whole day:

```json
"scope": { "fields": ["time", "title", "calendarColor"], "window": { "kind": "fragment" }, "detailWindow": { "kind": "day" } }
```

### Choosing the day: `dayOffset` (SDK 1.1.0, publishing soon)

On the detail sheet, a `day` window reads `params.dayOffset` from your query. It counts whole days from the sheet's anchor day, which is the local day of `DetailContext.windowStartMs`.

```ts
request: (params) => [{ capability: "calendar.events", params: { dayOffset: -1 } }]
```

The engine truncates the number to an integer and clamps it to `-(maxDays - 1)` through `0`. For `calendar.events`, `maxDays` is 7, so you can reach the seven days that end on the anchor day, and never a later one. Anything that is not a finite number counts as `0`. `dayOffset` is ignored on widgets and for the other window kinds.

For `lastDays` windows, `params.days` narrows the window to the last `days` days, clamped from 1 to your `max`.

The SDK exports the same rules the engine uses, so your sheet and the engine agree: `clampDayOffset(value, maxDays)`, `startOfLocalDay(ms, offset)` and `CAPABILITY_MAX_DAYS`.

### Widening needs review

A new version that asks for a bigger window, more metrics, more fields, a finer precision or a larger quota is a **widening**. The owner reviews every widening. See [Contributing and release](./contributing-and-release.md#capability-widening-needs-the-owners-review).

## Widgets

Each entry in `widgets` declares one widget. The code must provide a widget with the same `key`.

```json
{
  "key": "calendar",
  "titleKey": "widget.calendar.title",
  "descriptionKey": "widget.calendar.description",
  "sizes": ["flow"],
  "defaultSize": "flow",
  "requires": ["calendar.events"],
  "hasDetail": true
}
```

| Field | What it is |
| --- | --- |
| `key` | Unique in the extension. The engine calls the widget `ext.<id>.<key>`. |
| `titleKey`, `descriptionKey` | Keys in `locales.en`. The checker fails if either is missing. |
| `sizes` | A non-empty list from `square`, `half`, `flow`. |
| `defaultSize` | One of `sizes`. |
| `requires` | Capabilities that must be granted and available. Only declared capabilities are allowed. If one is missing, the widget is absent. |
| `hasDetail` | `true` if a tap opens the detail sheet. It needs a `detailSheet`. |

Your component receives its `size`. Draw every size you list.

## The detail sheet

Declare one detail sheet per extension with `"detailSheet": { "key": "agenda" }`. The code must provide a sheet with the same key, or `defineExtension` throws.

A tap on a widget closes the timeslice sheet and opens the detail sheet. The engine owns the sheet, its grabber and its header. You supply the body. Its window can start at the fragment and widen up to `detailWindow`, never past now.

The sheet has `params`, set when it opens, and `setParams` to change them. The engine re-runs your `request` after each change, with the window clamped again. The code shape is in [Code and primitives](./primitives.md#the-detail-sheet).

## Data: the privacy declaration

`data.items` lists everything the extension collects. The gallery shows it in plain words, and it feeds the app's privacy answers and export. Version 1 extensions have no network, so every item is device-only.

```json
{
  "key": "calendar.events",
  "plain": "Your calendar events, read live from your phone and never stored",
  "fields": ["time", "title", "calendarColor"],
  "store": "device-memory",
  "encrypted": "none",
  "sync": "device-only",
  "backup": "n/a",
  "retention": { "kind": "not-stored" },
  "deletable": false,
  "exportable": false,
  "appPrivacy": []
}
```

| Field | Values |
| --- | --- |
| `key` | A short id, usually the capability. |
| `plain` | One plain sentence, written for the user. |
| `fields` | What is collected. |
| `store` | `device-sqlite`, `device-memory`, `device-keychain`. The checker also knows `supabase` and `supabase-vault`, and refuses them. |
| `encrypted` | `file-protection`, `cdv2`, `vault`, `none`. |
| `sync` | `device-only`. `server` is refused. |
| `backup` | `excluded`, `included`, `n/a`. |
| `retention` | `{ "kind": "until-deleted" }`, `{ "kind": "rolling", "hours": 24 }` or `{ "kind": "not-stored" }`. |
| `deletable`, `exportable` | Whether the app offers a delete row or an export for this item. |
| `appPrivacy` | Must be `[]`. |

The checker fails with `data-not-device-only` if an item has a `supabase*` store, `sync: "server"`, or a non-empty `appPrivacy`. Tell the truth in `plain`. A claim you cannot back up is a review failure.

## Preferences

`preferences` declares boolean switches. The engine draws them on the extension's screen and stores their values. An extension ships no settings screen of its own in version 1.

```json
"preferences": [
  { "key": "showMap", "type": "boolean", "default": true, "labelKey": "pref.showMap" },
  { "key": "showPath", "type": "boolean", "default": false, "labelKey": "pref.showPath", "dependsOn": "showMap" }
]
```

- `type` is always `boolean`.
- `labelKey` should be a key in `locales.en`.
- `dependsOn` names another preference of yours. The switch is shown disabled while that one is off. It cannot name itself.

The component props in SDK 1.1.0 carry no preference values, so your code cannot read them yet. If your widget must react to a preference, open an issue first.

## Locales

`locales` holds your strings. `en` is required and is the fallback.

```json
"locales": {
  "en": { "widget.calendar.more": "+{count} more", "detail.agenda.previous": "Previous day" },
  "fr": { "detail.agenda.previous": "Jour précédent" }
}
```

- Keys are plain strings such as `widget.calendar.title`. The engine namespaces them as `ext.<id>.*`.
- In code, `t("widget.calendar.more", { count: 2 })` takes the key **without** the `ext.<id>.` prefix. Placeholders are written `{name}`.
- An `Empty` reason is the one place you write the **full** key, such as `ext.calendar.empty.noEvents`.
- Other languages **(SDK 1.1.0, publishing soon)**: add a table keyed by a BCP 47 tag such as `fr` or `pt-BR`. It may hold only keys that `en` has, and every value must be a string. `t` looks in the user's locale, then its language, then `en`. A missing key returns the key itself.
