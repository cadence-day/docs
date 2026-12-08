---
sidebar_position: 5
title: "Worked example: Calendar"
---

# Worked example: the Calendar extension

Calendar is the reference extension and the template for new ones. It shows the events from your phone's calendar next to the hour you logged, and opens that day's agenda. It uses one capability, one widget, one detail sheet and no code beyond the SDK.

:::note SDK 1.1.0, publishing soon
Calendar is built on contract 1.1.0 **(SDK 1.1.0, publishing soon)**. It lives in the extensions repository as `extensions/calendar`, package `@cadence-day/ext-calendar`, and is still in review. Read it there once it is merged.
:::

## What it does

| Surface | Key | What |
| --- | --- | --- |
| Widget (`flow` size) | `calendar` | The timed events that overlap the hour, in start order, at most three, then "+N more". Each has its calendar's colour. All-day events never appear. A tap opens the agenda. |
| Detail sheet | `agenda` | The timed events of the hour's day, with the hour's own marked "This hour". "Previous day" and "Next day" step through the seven days that end on the hour's day. Each button is disabled at the limit. |

Sample mode draws invented events from `src/fixtures.ts`. Nothing there comes from a real calendar.

## The files

```text
manifest.json      the manifest
locales/en.json    English strings, the same table as manifest.locales.en
src/index.ts       defineExtension: manifest, widget, detail sheet
src/widget.tsx     the calendar widget
src/detail.tsx     the agenda detail sheet
src/events.ts      pure logic: overlap, cap, day clamp, stepping
src/fixtures.ts    synthetic sample data
__tests__/         tests on the fake host
```

The logic that decides *what to show* lives in `events.ts` as plain functions of their arguments. The components only draw. This makes the logic easy to test.

## Step 1: ask for the least

```json
{
  "id": "calendar.events",
  "scope": { "fields": ["time", "title", "calendarColor"], "window": { "kind": "fragment" }, "detailWindow": { "kind": "day" } },
  "reason": "Shows the events of the hour you open, and that day's agenda. Read live from your phone, never stored."
}
```

Three choices matter here:

- **Fields.** Calendar needs the time, the title and the colour, so it declares those three and nothing else.
- **Two windows.** The widget reads only the hour (`window: fragment`). The sheet reads a whole day (`detailWindow: day`). The widget never sees more than it needs.
- **The reason.** It says what the user gets, and that nothing is stored.

The rest of the manifest names the platform (`ios`, because the calendar is read on the phone), the feature flag `deviceCalendar`, `"engine": { "sdk": "^1.1.0" }`, one widget with `hasDetail: true`, `"detailSheet": { "key": "agenda" }`, and an honest `data` item: `store: "device-memory"`, `retention: { "kind": "not-stored" }`, `sync: "device-only"`.

## Step 2: the widget

```tsx
export const calendarWidget: ExtensionWidget<WidgetData> = {
  key: "calendar",
  request: () => [{ capability: "calendar.events" }],
  select: (results, ctx) => {
    const data = eventsInFragment(results["calendar.events"], { startMs: ctx.startMs, endMs: ctx.endMs });
    return data.events.length > 0 ? { status: "ready", data } : { status: "empty", reason: reasonKey("empty.noEvents") };
  },
  fixtures: widgetFixtures,
  Component: CalendarWidget,
};
```

- `request` asks for `calendar.events` with no params. The engine resolves it on the `fragment` window.
- `select` hands the raw rows to a pure function. It treats them as untrusted and keeps only well-formed timed events that overlap the hour. No events gives a quiet `empty` state with a reason, not an error.
- The empty reason is built with `reasonKey("empty.noEvents")`, which returns `ext.calendar.empty.noEvents`. It is the full key, because it is an `Empty` reason.

The component draws the state:

```tsx
function CalendarWidget({ state, ui, format, t }: ExtensionWidgetProps<WidgetData>) {
  if (state.status !== "ready") {
    return <ui.Empty reasonKey={state.status === "empty" ? state.reason : reasonKey("empty.noEvents")} />;
  }
  const { events, more } = state.data;
  return (
    <ui.Card accessibilityLabel={t("widget.calendar.label")} onPress={{ action: "openDetail" }}>
      <ui.List limit={events.length}>
        {events.map((e, i) => (
          <ui.Row key={i} title={eventTitle(e, t)} detail={eventTime(e, format, t)} swatch={e.calendarColor} />
        ))}
      </ui.List>
      {more > 0 ? <ui.Text role="caption" color="muted">{t("widget.calendar.more", { count: more })}</ui.Text> : null}
    </ui.Card>
  );
}
```

- The card has `onPress={{ action: "openDetail" }}`, a press **(SDK 1.1.0, publishing soon)**. No function of Calendar runs on the tap.
- Each `Row` has a `swatch` fed by `calendarColor`.
- Every visible string goes through `t`, including the accessibility label and "+N more".

## Step 3: the pure logic

The widget keeps at most three events. `events.ts` holds that rule and the overlap rule:

```ts
export const WIDGET_EVENT_CAP = 3;

/** Half-open overlap: an event ending at the start, or starting at the end, is outside. */
export const overlaps = (e: Span, w: Span): boolean => e.startMs < w.endMs && e.endMs > w.startMs;

export function eventsInFragment(raw: unknown, fragment: Span): WidgetData {
  const all = timedEvents(raw).filter((e) => overlaps(e, fragment));
  return { events: all.slice(0, WIDGET_EVENT_CAP), more: Math.max(0, all.length - WIDGET_EVENT_CAP) };
}
```

`timedEvents` checks each row: it drops all-day events (the engine already does, so this is a safety net), rows without finite times, and blank titles become `null`, which the component shows as the untitled label.

## Step 4: the detail sheet and `dayOffset`

The sheet's params are `{ dayOffset }`, a number of days from the hour's day. The extension uses the SDK's own clamp, so the sheet and the engine agree on the day:

```ts
export const AGENDA_DAYS = CAPABILITY_MAX_DAYS["calendar.events"]; // 7
export const MIN_DAY_OFFSET = -(AGENDA_DAYS - 1);                  // -6
export const MAX_DAY_OFFSET = 0;

export function clampDayOffset(v: unknown): number {
  return sdkClampDayOffset(v, CAPABILITY_MAX_DAYS["calendar.events"]);
}

/** The params one step away, clamped; the same params when the step would leave the clamp. */
export function stepDay(p: unknown, delta: -1 | 1): AgendaParams {
  return { dayOffset: clampDayOffset(normalizeParams(p).dayOffset + delta) };
}
```

The sheet's `request` passes the offset to the engine, and `select` builds the agenda:

```tsx
export const agendaSheet: ExtensionDetailSheet<AgendaData, AgendaParams | undefined> = {
  key: "agenda",
  request: (params) => [{ capability: "calendar.events", params: { dayOffset: normalizeParams(params).dayOffset } }],
  select: (results, ctx, params) => {
    // Absent means not granted or unavailable: say nothing rather than "no events".
    const rows = results["calendar.events"];
    if (rows === undefined) return { status: "empty", reason: reasonKey("detail.agenda.none") };
    return { status: "ready", data: agendaForDay(rows, { startMs: ctx.windowStartMs, endMs: ctx.windowEndMs }, params) };
  },
  fixtures: agendaFixtures,
  Component: AgendaSheet,
};
```

The two buttons are `setParams` presses, and they disable themselves at the limit:

```tsx
<ui.Button label={t("detail.agenda.previous")} onPress={{ action: "setParams", params: stepDay(params, -1) }} disabled={!state.data.canStepBack} />
<ui.Text role="title">{date}</ui.Text>
<ui.Button label={t("detail.agenda.next")} onPress={{ action: "setParams", params: stepDay(params, 1) }} disabled={!state.data.canStepForward} />
```

When the user presses "Previous day", the engine replaces the params with `{ dayOffset: -1 }`, re-runs `request`, reads that day (the `day` `detailWindow`), and calls `select` again. The rows for the chosen day are drawn with a `swatch`, and the hour's own events get `color="accent"` and the label "This hour".

## Test it on the fake host

The tests use `createFakeHost` with `sources` and a fixed `now`, so they run the same window rules as the app:

```tsx
const h = () => createFakeHost(calendar, { now: NOW, sources: { calendarEvents: src } });

it("a tap on the card opens the agenda for the fragment's day; previous and next step it", async () => {
  const { detail } = h().pressWidget("calendar", ctx);
  expect(rows(await render(detail!.element())).map((r) => r.title)).toEqual(["Before", "In the hour"]);
  const prev = all(await render(detail!.element()), "sdk-Button").find((b) => b.props.label === "Previous day")!.props;
  expect(detail!.press(prev.onPress)).toEqual({ kind: "setParams", params: { dayOffset: -1 } });
  expect(rows(await render(detail!.element())).map((r) => r.title)).toEqual(["Yesterday"]);
});
```

The suite also checks:

- the overlap is half-open at both edges;
- the widget caps at three, in start order, and says how many more;
- all-day events and rows without a time are dropped;
- a missing title shows a dash;
- the widget is absent when `calendar.events` is not granted;
- the sheet steps back six days and stops, and never goes past the hour's day, whatever `dayOffset` it is given, including `NaN` and strings;
- a manifest test runs the checker's `validateManifest`, `scanSources` and `checkPackageJson` on the package.

## Versioning

Calendar versions on its own, outside the SDK's fixed group, starting at `0.x`. The app pins the manifest's `version`, so a Calendar change never bumps the SDK. `manifest.json` follows `package.json`. Every change carries a changeset. See [Contributing and release](./contributing-and-release.md).
