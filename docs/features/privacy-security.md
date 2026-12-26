# Privacy & Security

[Open Encryption settings in Cadence](https://app.cadence.day/settings/encryption) ([how these links work](../intro.md#open-cadence))

How Cadence stores and protects your data, in plain words. The [Privacy Policy](/docs/legal/privacy) is the full, binding version.

## Your data lives on your iPhone

Cadence is local-first. Your activities, hours, notes and trackers are saved in a database on your iPhone. Copying them to your Cadence account is optional: that's **Cloud sync** (Settings → General), and it's **off by default**.

Even with Cloud sync off, your account, sign-in and encryption keys use Cadence servers. See [Cloud Sync & Devices](/docs/faq/sync-and-devices).

## What is encrypted

**End-to-end encrypted** (encrypted on your device, readable only on your devices):

- activity names;
- note text.

**Not end-to-end encrypted**:

- the times of the hours you log, and which activity each belongs to;
- activity colors and icons;
- module and moment entries (for example mood, or a film title and rating);
- your account details (name, email, profile photo).

When Cloud sync is on, this data is sent over an encrypted connection (TLS) and stored by our database provider, which encrypts it at rest. Only the end-to-end encrypted fields are unreadable to us.

### How the encryption works

- Each device has its own keys, kept in the iPhone's Keychain.
- Text is encrypted with **AES-256-GCM**. The key for each piece of text is wrapped for each of your devices with **X25519** key agreement, so every linked device can read it.
- Your devices publish only their **public** keys to Cadence. Private keys are never sent to us in a form we can read.
- Older formats from earlier versions of the app are still read, and upgraded when possible.

You can see your keys, this device's fingerprint and how it works in **Settings → Privacy → Encryption**.

![Settings, Encryption: the "This device" section with Link new device](/img/app/settings-encryption.webp)

### Linking a new device

A new device can't read your encrypted names and notes until you link it:

1. On the new device, sign in. Cadence shows **Link this device** with a QR code.
2. On a device that already has your data, go to **Settings → Encryption → Link new device** and scan the code.
3. Check that the code shown on both devices matches, then tap **Confirm & link**.

![Link new device: paste the code or scan the QR code shown on the new device](/img/app/encryption-link-new-device.webp)

If you skip linking (**Continue without linking**), encrypted names and notes from your other devices may show as "Unable to decrypt" on the new device until you link it.

## Extensions

Extensions are optional and need an account.

**Calendar, Location and Apple Health** read data on your iPhone. What they read **stays on your iPhone and is never uploaded**.

- **Calendar** shows your iPhone's calendar events next to your hours. Cadence does not save or change them.
- **Location** saves where you were when you log an hour.
- **Apple Health**: Cadence can read heart rate, resting heart rate, heart rate variability, steps, walking and running distance, cycling distance, flights climbed, exercise minutes, stand hours, active energy, sleep, workouts and mindful minutes. You choose which in the iOS permission sheet. It never writes to Apple Health.

**Linear** connects your Linear account, read only, and shows the issues assigned to you that you started or completed in an hour. Your iPhone asks Linear directly; signing in passes through a Cadence server, which does not store the sign-in.

**Strava, GitHub and Spotify** are connected the same way, read only; what your iPhone gets from them is shown to you and not stored. See [Extensions](/docs/features/extensions) and the [Privacy Policy](/docs/legal/privacy).

## Support access

From version 0.14.0, our support can view your app only after you allow it, for a limited time. The view is read-only and redacted: no activity names, notes or module entries. You can also send a report that you see in full first. See [Getting help in the app](../faq/troubleshooting.md#getting-help-in-the-app).

The [Privacy Policy](/docs/legal/privacy) has the details. See also [Location & Apple Health](/docs/features/extensions).

## Connected AI apps {#connected-ai-apps}

From version 0.15.0, you can let an AI app such as Claude or ChatGPT read part of your data. It is off until you connect an app, and the app can only read. See [Connected AI apps](./connected-ai-apps.md).

What an app reads comes from Cadence's servers, so it needs [Cloud sync](/docs/faq/sync-and-devices). Your **logged times** and the **colours and icons** of your activities are not encrypted on the servers, so an app you allow can see them. Your **notes, pictures, modules and moments** are never shared, and your **activity names stay encrypted** unless you choose to share a name. A name you share is kept on Cadence's servers as readable text. You can pause an app, or all apps, or disconnect an app, in **Settings → Privacy → Connected AI apps**. Data an app already received is not deleted when you disconnect it.

## Analytics and diagnostics

- **PostHog** receives anonymous usage events from the iPhone app (for example app opened, screen viewed) with device and app version information. It never receives your content, name or email.
- **Sentry** receives a report when the app crashes or hits an error, including a failure to encrypt or decrypt, without keys, encrypted data or your content.
- **RevenueCat** (from version 0.14.0) receives your account identifier and purchase information to tell whether Cadence Pro is active.
- **Expo** receives app performance measurements, such as start-up time.
- **Resend** delivers our emails and receives your email address and the email. Guides, videos and journal articles are sent only if you opt in.

We don't sell your data, show ads, or track you across other apps.

## Your controls

- **Cloud sync**: on or off, any time (Settings → General).
- **Connected AI apps**: choose what each app sees, pause or disconnect it (Settings → Privacy → Connected AI apps).
- **Calendar, Location and Apple Health**: turn them off (Settings → Extensions). You can delete location and Health history there too.
- **Linear**: disconnect it (Settings → Extensions → Linear). Do this before you delete the app, which alone may not remove the Linear sign-in.
- **Export**: **Export all data** (Settings → General) saves your activities, hours, notes and trackers from your iPhone as a file (a ZIP if your notes have pictures). **Export all extension data** (Settings → Extensions) saves your location and Health history to a passphrase-protected file.
- **Delete your account**: Settings → Account → **Delete account**. Your sign-in is removed immediately and the data in your Cadence account is permanently deleted 7 days later. This can't be undone. Data on your iPhone is removed when you delete the app.

## Reporting a security issue

Found a vulnerability? Please email [admin@cadence.day](mailto:admin@cadence.day) rather than posting it publicly, with a description and steps to reproduce.
