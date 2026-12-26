import HowItWorksClip from './_HowItWorksClip';

# Extensions

[Open Extensions in Cadence](https://app.cadence.day/settings/extensions) ([how these links work](../intro.md#open-cadence))

<HowItWorksClip scene="extensions" label="How it works: opening Extensions in Settings, turning on Calendar and seeing its events on an hour">
  Turn on an extension in Settings, then tap an hour to see what it adds.
</HowItWorksClip>

Extensions add context to the hours you log: your calendar, where you were, what your body was doing, or what you did in another service. They run on your iPhone, each one is optional, and none does anything until you turn it on or connect it. **Extensions need an account**: without one there are none. From version 0.14.0 they are part of [Cadence Pro](../faq/cadence-pro.md); accounts that already existed keep them free. On the free plan each card reads **Pro**.

## The gallery

Open **Settings → Extensions**. Every extension has its own card with its state, and you can search the list.

| Extension | What it adds to an hour |
| --- | --- |
| [Calendar](#calendar) | Your calendar events |
| [Apple Health](#apple-health) | Your Apple Health readings |
| [Location](#location) | Where you were, on a map |
| [Strava](#strava) | Your activities |
| [Linear](#linear) | Your issues |
| [GitHub](#github) | Your commits and pull requests |
| [Spotify](#spotify) | The music you played |

A card can read:

- **On** or **Off**: an extension that uses your iPhone. You turn it on with a switch.
- **Connect**: an extension that needs your account at another service.
- **Needs permission**: iOS access is missing.

The seal marks an extension **Certified by Cadence**. Before version 0.14.0, a **Preview** label marks an extension that belongs to Cadence Pro and is still free; that is Linear.

## One page per extension

Tap a card to open its page. It has the switch or the **Connect** button, **What it reads**, **Privacy**, **What it collects** and, where the extension keeps data you can export or delete, **Data**. Extensions with a detail view also offer **Preview**, which opens that view with sample data, so you can look before you turn anything on.

What an extension adds appears when you tap an hour. Use **Edit widgets** there to choose what shows and in what order ([details of an hour](./activity-tracking.md#details-of-an-hour)).

## Calendar

Turn it on and iOS asks for access to your calendars. Cadence then shows the events of the hour you open, and an agenda of that day.

- **Reads:** each event's title, time and calendar colour. It doesn't add or change events.
- **Kept:** nowhere. Events are read live from your iPhone and held in memory only.

## Apple Health

Turn it on and iOS asks what Cadence may read. An hour then shows your readings, and tapping one opens the last 7 days.

- **Reads:** heart rate, resting heart rate, heart rate variability, steps, distance walked and run, distance cycled, flights climbed, exercise minutes, stand hours, active energy, sleep, workouts and mindful minutes. It **never writes** to Apple Health.
- **Kept:** as hourly totals on your iPhone only, out of iCloud and device backups, until you delete them. Cadence copies your existing history too, back to your earliest reading.
- **Choose what shows:** the **Metrics** switches hide a reading. They don't stop Cadence reading it; to do that, change access in the Apple Health app.

## Location

Turn it on and iOS asks for access **While Using the App**. Cadence never asks for **Always** and doesn't record in the background. When you log an hour, it reads your position once and saves it as that hour's place. Tap the map on an hour for that day's journey and a full-screen map.

- **Reads:** your approximate position, at the moment you log an hour.
- **Kept:** on your iPhone only, out of iCloud and device backups, until you delete it.
- **Show the map on a fragment** hides or shows the map on an hour.

Hours logged while Location was off have no place.

## Extensions that connect to a service

Strava, Linear, GitHub and Spotify need your account there. Open the extension and tap **Connect**.

- Your sign-in is kept in your iPhone's Keychain, never on Cadence's servers. For Linear and GitHub, the sign-in passes through a Cadence server, which stores nothing. Strava and Spotify sign in directly from your iPhone.
- When you open an hour, your iPhone asks the service directly. What comes back is shown to you and **not stored**.
- They only read: they can't change anything in your account there.

### Strava

You connect with your own Strava app, which needs a Strava subscription. The extension's page lists the steps; your Client ID and Client Secret stay on your iPhone and go only to Strava.

**Reads:** your activities' name, sport, start time, moving time and distance. An hour shows the activities you started in it, and the detail view the seven days up to it.

### Linear

**Reads:** issues assigned to you that you started or completed: identifier, title, link and the times they were started and completed.

### GitHub

After signing in, choose which repositories Cadence can see. An organization may need to approve it first.

**Reads:** your commits (id, title, times) and pull requests you opened, merged or reviewed (number, title, link, times), with their repository and organization. It never asks for code, although GitHub's **Contents** permission would allow reading it. **Hide private names** hides the names of private work.

### Spotify

You connect with the Client ID of your own Spotify app, which needs Spotify Premium. The extension's page lists the steps.

**Reads:** the tracks you played recently: title, artist, link, length and time. Spotify only shares your latest tracks, so older hours may show none or only some.

## Turning off, deleting and moving

- **Turning Calendar, Apple Health or Location off** stops it and keeps any history.
- **Delete location history** and **Delete health history**, on those extensions' pages, delete it. While Apple Health is on, Cadence reads your Health history again the next time it opens; turn it off first if you want it gone.
- **Disconnect** signs a service out on this iPhone. **Disconnect and delete data** also removes your own Strava or Spotify app details.
- Signing out of Cadence removes these sign-ins and app details from your iPhone.
- **Export all extension data** saves your **location and Health history** to a file protected with a passphrase you choose, and **Import extension data** brings it back on another iPhone. Sign-ins are not in the file. Cadence can't recover the passphrase if you forget it.

See also: [Location & Health FAQ](/docs/faq/location-health) and the [Privacy Policy](/docs/legal/privacy).
