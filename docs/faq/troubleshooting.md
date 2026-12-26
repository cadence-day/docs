# Troubleshooting

## My data isn't on my other device

Check three things:

1. **Cloud sync** is on, on both devices (Settings → General). With it off, data stays on the iPhone it was recorded on.
2. Both devices are signed in to the **same account**.
3. The new device is **linked**, so it can read activity names and notes (Settings → Encryption → Link new device).

Multi-device sync is still being finished, so a change made on two devices at once may not show up on both. See [Cloud Sync & Devices](/docs/faq/sync-and-devices).

## Sync could not finish

Settings → General shows how many items are still waiting. Check your connection and tap **Sync again**. Your data is safe on your iPhone in the meantime.

## I see "Unable to decrypt"

This device doesn't have the key the text was encrypted with. Link it to a device that has your data. See [Encryption & Security](/docs/faq/encryption#why-do-i-see-unable-to-decrypt).

## I can't sign in

- Use the same method you signed up with (Apple, Google or email).
- For email, ask for a code and enter the code we email you.
- Check your connection: signing in always needs one.

## The map or Health readings are empty

- Check that **Location** or **Health** is on in Settings → Extensions.
- Location is saved only for hours you log while it is on and allowed.
- For Health, check **Health → Sharing → Apps → Cadence**.

See [Location & Health](/docs/faq/location-health).

## Times look wrong

Check **Settings → General → Time style** and **Start week on**.

## I can't delete my account

Delete it in **Settings → Account → Delete account**, with a connection. If it fails, email [admin@cadence.day](mailto:admin@cadence.day).

## Export doesn't contain everything

**Export all data** (Settings → General) exports what is on this iPhone. With Cloud sync on, history that is still downloading may be missing; the file says which tables are incomplete. Location and Health history are exported separately from **Settings → Extensions → Export all extension data**.

## Getting help in the app {#getting-help-in-the-app}

From version 0.14.0, signed-in users have **Settings → Help** with two options. Both are up to you.

**Send a report.** Tap **Prepare a report**. You see the whole report before you tap **Send to support**: app and system details, the state of Cloud sync, whether each activity name was visible (never the name) and recent error messages. Read the error messages before you send. You get a report code to give to support. The report is deleted after 30 days.

**Support access.** If you ask for help, support may ask to view your app. The request appears in the app, and nothing is shown unless you tap **Allow for 1 hour**. You can extend it to 4 or 24 hours, or tap **Stop now**, under **Settings → Help → Support access**. The view is read-only and redacted: support sees your activities' colors and icons, the times you logged in the last 14 days and technical details such as sync status. They can't see activity names, notes or what you entered in modules, and they can't change anything. The [Privacy Policy](/docs/legal/privacy) has the full list.

**Get a notification when support asks.** In iPhone versions that offer it, tap **Turn on** under **Tell me when support asks**, in **Settings → Help → Support access** or right after you send a report. The notification only says that support has a question for you. Tapping it opens the request, and you decide there. Without it, the request still appears when you open the app.

## Some older days or features are locked

See [Cadence Pro](./cadence-pro.md) for the free plan's limits (from version 0.14.0). If you subscribed and still see them, tap **Settings → Subscription → Restore purchases**.

## How do I report a bug?

Email [admin@cadence.day](mailto:admin@cadence.day) with what happened, what you expected, your iPhone model and the app version (Settings → About & Legal), or post in the [Cadence Discord](https://discord.gg/cW9gCRA6Kn).
