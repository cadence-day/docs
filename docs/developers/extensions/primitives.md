---
sidebar_position: 4
title: Code and primitives
---

# Code and primitives

This page covers the TypeScript side: the widget and the detail sheet, the primitives you draw with, and the tools for testing them. Items marked **(SDK 1.1.0, publishing soon)** exist only in contract 1.1.0.

Import everything from `@cadence-day/extensions-sdk`. You may import only `react`, the SDK and your own relative files.

## Declare the extension

```tsx
export default defineExtension({
  manifest: manifest as unknown as ExtensionManifest,
  widgets: [calendarWidget],
  detailSheet: agendaSheet,
});
```

`defineExtension` returns the definition, frozen. It throws if the widget keys, or the detail sheet key, in code and in the manifest disagree. The `as unknown as` cast is there because a JSON import widens literal types. The checker validates the file itself.

## A widget

```ts
interface ExtensionWidget<T> {
  key: string;
  request: (ctx: TimesliceWidgetContext) => CapabilityQuery[];
  select: (results: CapabilityResults, ctx: TimesliceWidgetContext) => WidgetState<T>;
  fixtures: (seed: number, size: WidgetSize) => WidgetState<T>;
  Component: ComponentType<ExtensionWidgetProps<T>>;
}
```

- `request` returns what you want, for example `[{ capability: "calendar.events" }]`. It is pure, with no I/O. The engine answers a query for a capability you did not declare as if there were no data.
- `select` is pure. `results` is keyed by capability. A capability that is missing from `results` was not granted or had nothing.
- `ctx` is a `TimesliceWidgetContext`: `timesliceId`, `startMs`, `endMs` (cut at now), `isCurrent` and `activityColor`. It never has an activity name or note text.
- `fixtures` returns invented, deterministic sample data. The engine uses it in the gallery and edit mode.
- A widget that throws shows nothing and reports a closed issue code. It cannot blank the sheet.

The component gets these props:

| Prop | What it is |
| --- | --- |
| `state` | `{ status: "loading" }`, `{ status: "empty", reason }`, `{ status: "error" }` or `{ status: "ready", data }`. |
| `size` | `square`, `half` or `flow`. |
| `mode` | `live`, or `sample` (a "Sample" badge is shown and presses do nothing). |
| `ui` | The primitives, below. The only way to draw. |
| `format` | `number(n, { unit, digits })`, `time(ms)`, `date(ms)`, `duration(ms)`. The engine formats for the user's locale. |
| `t` | Your own strings. **(SDK 1.1.0, publishing soon)** |
| `openDetail` | Set only when the manifest says `hasDetail` and the mode is live. Kept from 1.0.0. Prefer a [press](#press-actions-sdk-110-publishing-soon). |

Handle every status. `loading` and `error` need a quiet state, not a crash. For `empty`, draw `ui.Empty` with the reason the engine gave you, or your own full key.

## The detail sheet

```ts
interface ExtensionDetailSheet<T, P> {
  key: string;
  request: (params: P, ctx: DetailContext) => CapabilityQuery[];
  select: (results: CapabilityResults, ctx: DetailContext, params: P) => WidgetState<T>;
  fixtures: (seed: number) => WidgetState<T>;
  Component: ComponentType<ExtensionDetailProps<T, P>>;
}
```

`DetailContext` is fixed while the sheet is open:

```ts
interface DetailContext {
  timesliceId?: string;
  windowStartMs: number; // the fragment the sheet was opened from,
  windowEndMs: number;   // cut at now
  locale: string;
  timeZone: string;
}
```

The component's props are `state`, `params`, `setParams`, `mode`, `ui`, `format`, `t` **(SDK 1.1.0, publishing soon)** and `close`. `params` is whatever the sheet was opened with, so it can be `undefined` the first time. Treat it as untrusted: normalise it before you use it.

To change `params`, use a `setParams` press on a `Button` or `Card`. The engine then re-runs `request`, clamps the window again, and calls `select`.

## Primitives

`ui` has these. Colour is always a token name, never a literal.

| Primitive | Props |
| --- | --- |
| `Card` | `children`, `accessibilityLabel`, `onPress` (a [press](#press-actions-sdk-110-publishing-soon)). With `onPress`, the whole card is one button. |
| `Stack` | `children`, `direction` (`row` or `column`), `gap` (`0`, `4`, `8`, `12` or `16`). |
| `Text` | `children`, `role` (`title`, `body`, `caption`), `color`. The role sets the font. You cannot choose one. |
| `Stat` | `label`, `value` (a string), `color`. |
| `StatRange` | `label`, `min`, `mean`, `max` (strings). |
| `Row` | `title`, `detail`, `color`, `swatch` **(SDK 1.1.0, publishing soon)**. |
| `List` | `children`, `limit`. |
| `Section` | `children`, `title`. |
| `Badge` | `label`, `color`. |
| `Button` | `label`, `disabled`, and either `action` or `onPress`. |
| `Swatch` | `color`, `accessibilityLabel`. **(SDK 1.1.0, publishing soon)** |
| `Bars`, `Sparkline` | `values` (a list of numbers), `color`. |
| `Map` | `points`, a list of `{ lat, lng }`. iOS only. A native view, so extension code cannot make one. Segment points have `latitude` and `longitude`, so convert them. |
| `Empty` | `reasonKey`, the full key of a string. |
| `reportIssue(code)` | A closed code: `data-unexpected`, `render-failed` or `unsupported-size`. You cannot log a value. |

Colour tokens are `text`, `muted`, `accent`, `success`, `warning`, `danger` and `activity`.

A `Button` with `action` runs an engine action: `openSystemSettings` or `close`. Nothing else runs without a press.

## Press actions (SDK 1.1.0, publishing soon)

A press is data, not a function. No code of yours runs when the user taps. You describe what should happen, and the engine does it.

```ts
type PressAction<P = unknown> =
  | { action: "openDetail"; params?: P }
  | { action: "setParams"; params: P };
```

| Action | Where | What it does |
| --- | --- | --- |
| `openDetail` | Widgets only, and only if the manifest entry has `hasDetail: true`. | Opens the detail sheet with `params`. |
| `setParams` | The detail sheet only. | Replaces the sheet's params with `params`. No merge. The engine re-runs `request`, then `select`. |

Use them on `Card` and `Button`:

```tsx
<ui.Card accessibilityLabel={t("widget.calendar.label")} onPress={{ action: "openDetail" }}>
  ...
</ui.Card>

<ui.Button
  label={t("detail.agenda.previous")}
  onPress={{ action: "setParams", params: { dayOffset: -1 } }}
  disabled={!state.data.canStepBack}
/>
```

The rules:

- `params` is plain JSON: objects, arrays, strings, finite numbers, booleans and `null`. No functions, dates, class instances or `undefined` inside. At most 4 levels deep and 1024 characters as JSON.
- Extra keys, a wrong action name, or `setParams` without `params` make the press invalid.
- An invalid press, or one in the wrong place, does nothing. The engine records `press-invalid`.
- In sample mode every press does nothing.
- When a widget has `hasDetail: true`, a tap on the card itself opens the detail sheet with no params.
- The innermost press wins: a `Button` inside a pressable `Card` handles its own tap.

The SDK exports the engine's own rules as pure functions, so you can reuse them: `checkPress`, `resolvePress`, `PRESS_PARAMS_MAX_DEPTH` and `PRESS_PARAMS_MAX_CHARS`.

## Swatch (SDK 1.1.0, publishing soon)

A `Swatch` is a small dot whose colour comes from data, such as a calendar's colour. A `Row` can draw one before its title with the `swatch` prop.

```tsx
<ui.Row title={event.title} detail={time} swatch={event.calendarColor} />
<ui.Swatch color={event.calendarColor} accessibilityLabel={calendarName} />
```

`color` is a colour token, or a `#rgb`, `#rrggbb` or `#rrggbbaa` string. It is drawn opaque, and the engine may adjust it for contrast. Anything else, such as `red`, `rgb(...)`, `var(...)`, `url(...)` or a gradient, draws the `muted` token. It never becomes CSS, and it is always a fixed-size dot. Text and layout colours stay tokens. A `Swatch` is decorative unless you give it an `accessibilityLabel`.

## `t`: your own strings (SDK 1.1.0, publishing soon)

`t(key, vars?)` reads your manifest's `locales` for the user's locale.

```ts
t("widget.calendar.more", { count: 2 }); // "+2 more"
```

- Pass the key **without** the `ext.<id>.` prefix.
- The engine tries the user's locale, then its language, then `en`. A missing key returns the key.
- `{name}` placeholders are replaced from `vars`. An unknown placeholder stays as written.

Use `t` for every visible string, including accessibility labels. The only place you write a full `ext.<id>.<key>` is an `Empty` reason.

## Testing with the fake host

`@cadence-day/extensions-testing` plays the engine, so you can test with no app and no simulator.

```ts
const host = createFakeHost(extension, { sources, now, locale });
```

| Method | What it does |
| --- | --- |
| `renderWidget(key, { ctx, size?, mode?, seed? })` | The element the engine would render, or `null` if a required capability is not granted. |
| `pressWidget(key, ctx, onPress?, mode?)` | A tap on a widget. Give the `onPress` you read from the rendered tree, or leave it out for a tap on the card chrome. Returns `{ outcome, detail? }`. **(SDK 1.1.0, publishing soon)** |
| `openDetail({ context, params, mode })` | Opens the detail sheet. Returns a sheet with `state`, `params`, `history`, `queries`, `element()`, `setParams`, `press(onPress)` and `close()`. **(SDK 1.1.0, publishing soon)** |
| `resolve(queries)` | What the engine would answer for these queries. |
| `issues` | The issue codes reported, such as `press-invalid`. |
| `t`, `ui` | The translate function and the primitives. |

The fake host runs the engine's rules. It clamps windows and `dayOffset`, drops all-day events and undeclared fields, validates presses, and does not call `select` when nothing came back. Its `format` is simple and fixed (UTC), so it is not the user's locale. Fixtures in the repository, `day-peek` for 1.0.0 and `day-agenda` for 1.1.0, are small examples to read. They are synthetic and not part of the npm package.

The [Calendar walkthrough](./worked-example-calendar.md#test-it-on-the-fake-host) shows a full test of a press and a sheet.
