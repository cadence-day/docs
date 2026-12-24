<div class="legal-bg">

# Privacy Policy for Cadence Visual Time Tracking App

<!-- Owner, before publishing: set the effective date on the next line, and change 24.12.2026 ("Last updated" and "What changed") if you publish on another day. This comment is not shown on the page. -->

_Effective Date: [EFFECTIVE DATE]_

_Last updated: 24.12.2026_

Cadence ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy describes what information the Cadence app (the "App", distributed via the Apple App Store) and the Cadence web app collect, where it is stored, who processes it, and the choices you have. We take a conservative approach: we collect only what the App needs to work and to be improved.

## Summary

- Your time slices, activities, notes and trackers are stored **on your iPhone**. Copying them to your Cadence account ("Cloud sync") is **off by default** and you can turn it on or off at any time.
- You can use the App **without an account**. With an account, your sign-in, account and encryption keys use our servers, even when Cloud sync is off.
- **Activity names, note text and pictures in notes are encrypted on your device** before they are saved or uploaded. Other data, such as the times you log, is not end-to-end encrypted.
- **Extensions are optional.** What Calendar, Location and Apple Health read stays on your iPhone and is **never uploaded** to us.
- **Linear is an optional extension that connects your Linear account.** Your iPhone asks Linear for your issues directly. Signing in to Linear passes through our server, which does not store the sign-in.
- We use a small number of service providers (listed below). We do not sell your data, use it for advertising, or track you across other apps and websites.

## Where your data is stored

### On your iPhone

The App keeps your data in a database on your iPhone. This includes your activities, time slices (the hours you log), notes, trackers and tracker entries. Like other app data on your iPhone, this database is included in your iPhone's own backups (for example iCloud Backup, if you use it), which Apple manages under your Apple account.

If you turn them on, your **location history and Health readings** are kept in a separate database on your iPhone that is **excluded from iCloud and device backups**. A new or restored iPhone therefore starts without them, unless you move them yourself with **Export all extension data** (see "Your rights and choices").

### Using Cadence without an account

You can choose **Continue without account** when you start the App. Your data then stays on your iPhone only: nothing you record is sent to our servers, and there is no sign-in. If you lose or erase your iPhone, we cannot recover that data. The extensions (Calendar, Location, Apple Health and Linear) need an account. Crash reports, product analytics and performance measurements (described below) also apply without an account; they never contain the content you record. You can create an account later in Settings.

### In your Cadence account (Cloud sync)

**Cloud sync** (Settings > General) decides whether your activities, time slices, notes, pictures in notes, trackers and tracker entries are also copied to your Cadence account on our servers.

- **Off (the default, "local mode").** That data stays on your iPhone. It is not uploaded. Your account, sign-in and encryption keys still use our servers (see below). Some insights that are computed on our servers need Cloud sync to be on.
- **Turning it on.** Before anything is uploaded, the App asks you to confirm. It then uploads everything you recorded while sync was off and copies your account's existing history onto your iPhone. A "Syncing your data" screen shows the progress. Afterwards, new changes are uploaded in the background.
- **Turning it off again.** Syncing stops. Nothing is deleted, either on your iPhone or in your account: what was already uploaded stays in your account until you delete it or delete your account.
- **Using the web app.** The Cadence web app only shows data that is in your Cadence account. If you sign in to the web app with the same account, the App turns Cloud sync on and tells you so. You can turn it off again in Settings > General; the web app then stops receiving new data from your iPhone.
- **Several devices.** Cloud sync is still being completed. Do not rely on it to keep several devices perfectly in step yet; if you edit the same data on two devices, one change may not appear on the other.

### Data that always goes to our servers when you have an account

Even in local mode, the App uses our servers for:

- signing in and managing your account (through Clerk, see below);
- your encryption **public keys**, which other devices you link need in order to read your encrypted data (private keys never leave your devices);
- linking a new device to your encryption keys (we cannot read the keys);
- connecting Linear, keeping the connection working and disconnecting it, if you use that extension (see "Linear" below);
- account deletion requests.

## Information we collect

### Account information

When you create an account, our authentication provider Clerk processes your email address, your name (if you provide one, or it comes from Apple or Google when you sign in with them), your username, your profile photo (if you add one, or the one Google provides when you sign in with Google), and the identifier of the Apple or Google account you sign in with. You can sign in with **Sign in with Apple**, **Sign in with Google**, or **your email address**: we email you a one-time code to sign in (accounts that already have a password can also use it). Sign in with Apple lets you hide your email address from us. We do not receive your Apple or Google password. We also store small account settings with Clerk, such as whether you finished onboarding, the App version you last used, and whether you use the web app.

### Your time-tracking content

- **Activities**: name, color and order. **Activity names are encrypted on your device.**
- **Time slices**: the start and end time of each logged hour and which activity it belongs to. These are **not** end-to-end encrypted.
- **Notes**: **note text is encrypted on your device.** The time a note belongs to is not.
- **Pictures in notes** (up to four per note, chosen from your photo library): **encrypted on your device before they leave it**, with a key only your linked devices hold. The location and camera details stored inside a photo are removed first. The App uploads the encrypted file to a private storage area in your Cadence account only when Cloud sync is on; we cannot open it. What we can see is technical: the file sizes, the picture's width and height, its position in the note and when it was added. The picture's description (alt text) is encrypted like note text.
- **Trackers and tracker entries**, including modules (for example mood or energy) and moments (for example a film title, rating and what you wrote about it): **not** end-to-end encrypted.

This content stays on your iPhone unless Cloud sync is on (or you use the web app, which reads it from your account).

### Extensions: Calendar, Location, Apple Health and Linear (optional)

Extensions add information next to the hours you log. Each one does nothing until you turn it on or connect it in **Settings > Extensions**, and needs an account. For Calendar, Location and Apple Health, iOS also asks for your permission the first time. Each extension's page in Settings shows what it can read, where its data is kept, and how to delete it. What Calendar, Location and Apple Health read stays on your iPhone and is **never uploaded** to our servers; it is not part of Cloud sync. Linear works differently, because it reads from your Linear account over the internet.

#### Calendar

- The App **reads** the events of the calendars on your iPhone (title, start and end time, and the calendar's color) to show them next to the hour you open and in that day's agenda.
- Events are read live from your iPhone each time they are shown and kept in memory only. They are **never stored, synced or uploaded** by the App, and the App never creates, changes or deletes calendar events. It does not access Reminders.
- Turn it off in Settings > Extensions > Calendar, and withdraw access in iOS Settings > Privacy & Security > Calendars.

#### Location

- The App asks for location access **While Using the App** only. It never asks for "Always" access and does not record your location in the background.
- When you log an hour, the App reads your current position **once**, with approximate precision (roughly 100 metres, not navigation-grade; iOS's "Precise Location" switch is respected), and saves it as the place for that hour, so the App can show where your hours happened on a map.
- **Location history is stored only on your iPhone**, in the database that is excluded from backups. It is **never uploaded** to our servers. The map itself is drawn on your iPhone with Apple Maps.
- Turning Location off stops recording and keeps the history. **Settings > Extensions > Location > Delete location history** deletes it. Location history is kept until you delete it or delete the App.

#### Apple Health

- The App **reads** these types from Apple Health, as hourly totals: heart rate, resting heart rate, heart rate variability, steps, walking and running distance, cycling distance, flights climbed, exercise minutes, stand hours, active energy, sleep, workouts and mindful minutes. You choose which ones in the iOS permission sheet. It reads nothing else, and no clinical health records.
- **It never writes anything to Apple Health.** iOS requires the App to include a description for writing to Health because the App holds the HealthKit entitlement, but the App does not use it.
- **Health data is stored only on your iPhone**, in the database that is excluded from backups. It is **never uploaded** to our servers and is not part of Cloud sync.
- Health data is **not used for advertising, marketing or data mining, not sold, not shared with any third party**, and not used for any purpose other than showing it to you in the App.
- **Settings > Extensions > Health > Delete health history** deletes it. You can also withdraw access at any time in the Health app (Sharing > Apps > Cadence). Health readings are kept until you delete them or delete the App.

#### Linear

- **What the App reads.** When you open an hour, the App asks Linear for the issues **assigned to you** that were started or completed in that hour: each issue's identifier (such as ABC-123), title, link, and the times it was started and completed. It does not ask for descriptions or comments.
- **Read only.** The App asks Linear for read access only, and cannot create, change or delete anything in Linear. Read access as Linear grants it is wider than what the App asks for: it also covers, for example, your projects and teams.
- **Directly between your iPhone and Linear.** These requests go from your iPhone to Linear. They contain your Linear sign-in and the start and end time of the hour. The issues do not pass through our servers. The App does not save them or sync them; it keeps them in memory while it shows them.
- **Signing in.** You sign in on Linear's own page; the App does not see your Linear password. To finish signing in, the App sends the one-time code from Linear to a server function of ours, which exchanges it for your sign-in tokens using our app's secret and returns them to your iPhone. The tokens pass through the same function when they are renewed, and the access token passes through it when you disconnect. The function **does not store** the tokens or the code.
- **What our server sees and records.** The function checks that the request comes from your Cadence account and, to limit abuse, keeps a count of these requests per account in memory. Its log entry for each request records the step (for example sign-in or renewal), that it was for Linear, the result, Linear's response status and how long it took. It does not record your account, the tokens or the code.
- **Where the sign-in is kept.** On your iPhone, in the Keychain. It is not included in backups or iCloud Keychain and does not move to another iPhone.
- **Disconnecting.** **Settings > Extensions > Linear > Disconnect** asks Linear to cancel the App's access and erases the sign-in from your iPhone, even if Linear cannot be reached. You can also remove Cadence's access in your Linear account settings. **Signing out** of Cadence erases the sign-in from your iPhone but does not cancel the access at Linear. **Deleting the App** can leave the sign-in in your iPhone's Keychain (the App erases it if you install it again and use extensions), so disconnect first.
- **Linear's own terms.** Linear is a separate company. It receives these requests, and handles them under your (or your organisation's) agreement with Linear and [Linear's Privacy Policy](https://linear.app/privacy). Opening an issue from the App shows Linear's website.

### Camera and photos

- **Camera**: to scan the QR code when you link a new device to your encryption keys, and to take a profile photo if you choose to.
- **Photo library**: to choose a profile photo and to add pictures to your notes. The App only reads the pictures you pick; it does not save anything to your photo library.

The App does not access your contacts or microphone, and it does not record audio.

### Notifications

The optional daily reminder is scheduled on your iPhone. The App does not use push notifications and does not request a push token.

### Product analytics (PostHog)

To understand how the App is used and improve it, the iPhone App sends usage events to PostHog whenever it runs, with or without an account: for example that the App was installed, updated, opened or moved to the background, and which screens were viewed, together with device and app information (device model, operating system and version, app version, language, and a random identifier created by PostHog on your device). This random identifier is **not linked to your account or your identity**: the App never tells PostHog who you are, and the events are not used to track you across other companies' apps or websites or for advertising. The App does not send your name, email, Cadence account identifier, activity names, notes, pictures, calendar events, location, Health data or any content you record, and it does not record your screen. Links that open the App are stripped of their private parts before any event is sent. These analytics are not used in the web app. We use PostHog's EU cloud, which stores this data in the EU (Frankfurt, Germany).

### Crash reports and diagnostics (Sentry)

When the App crashes or hits an error, including a failure to encrypt or decrypt your data, it sends a report to Sentry so we can fix the problem. A report contains technical details: the error type and message, where in the App's code it happened, the App and operating system versions and the device model, and a short list of the App's recent technical steps. Before a report leaves your iPhone, the App removes email addresses, account and record identifiers, sign-in tokens, encrypted data, and fields such as note text, names, titles and locations. Reports **never** contain your encryption keys, screenshots of the App, or the content you record, and they are not linked to your account.

### App performance (Expo)

The App sends performance measurements to Expo, the platform it is built on: for example how long the App takes to start and to show a screen, with the screen name, device model, operating system and app version. These measurements do not contain your content.

## How we use your information

We use your information to:

- provide the App and your account, including sign-in, Cloud sync, the web app and device linking;
- show your activities, time, notes, pictures, trackers, insights and, if you turn them on, your calendar events, map, Health readings and Linear issues;
- find and fix problems, and improve the App.

We do not sell, rent or share your personal data for advertising or marketing, and we do not track you across other companies' apps or websites. We may disclose data only when legally required (for example, to comply with a valid court order).

## Legal bases

Under the EU General Data Protection Regulation (GDPR), we rely on these legal bases:

- **To provide the service you signed up for (performance of a contract):** your account and sign-in, encryption keys and device linking, Cloud sync, pictures in notes and the web app, data export, and account deletion.
- **Our legitimate interest in keeping Cadence working and improving it:** crash reports and diagnostics (Sentry), product analytics (PostHog) and performance measurements (Expo). These never include the content you record.
- **Your consent:** Calendar, Location and Apple Health. You turn them on yourself, iOS asks for your permission, and you can withdraw it at any time in Settings > Extensions, iOS Settings or the Health app. Withdrawing doesn't affect what was recorded before; use the delete options to remove it.
- **Legal obligations:** where we must keep or disclose information by law.

## Service providers

We rely on the following providers to run Cadence. Each processes data only to provide its service to us, under its own privacy policy:

- **Clerk**: sign-in and account management (email, name, username, profile photo, Apple or Google account identifier, account settings). [Clerk Privacy Policy](https://clerk.com/privacy)
- **Supabase**: our database, file storage and server functions (your account's synced data and encrypted pictures when Cloud sync is on, encryption public keys, account deletion, Linear sign-in). [Supabase Privacy Policy](https://supabase.com/privacy)
- **PostHog**: product analytics, as described above, in its EU cloud. [PostHog Privacy Policy](https://posthog.com/privacy)
- **Sentry**: crash reports and diagnostics, as described above. [Sentry Privacy Policy](https://sentry.io/privacy/)
- **Expo**: app updates and performance measurements, as described above. [Expo Privacy Policy](https://expo.dev/privacy)
- **Apple**: the App Store, Sign in with Apple, Calendar, Apple Health, Apple Maps and iCloud Backup, under your agreement with Apple.
- **Google**: Sign in with Google, if you use it, under your agreement with Google.

If you connect the Linear extension, your iPhone and our sign-in function also send requests to **Linear**, as described under "Linear" above.

## International data transfers

We aim to have your data processed in the European Union, which is our main market. For example, our product analytics are stored in PostHog's EU cloud in Frankfurt, Germany. Some of our providers are based in, or use infrastructure in, other countries. Clerk, Sentry and Expo, for instance, are United States companies. We also serve users in the United States and in Asia (Singapore), so your data may also be processed there.

Where personal data from the EU is transferred outside the EU, our providers state in their own public documentation that they protect the transfer as follows:

- **Clerk**: EU Standard Contractual Clauses, and self-certification under the EU-U.S. Data Privacy Framework ([Clerk DPA](https://clerk.com/legal/dpa)).
- **Supabase**: EU Standard Contractual Clauses ([Supabase DPA](https://supabase.com/legal/dpa)).
- **Sentry**: the EU-U.S. Data Privacy Framework, with EU Standard Contractual Clauses as a fallback ([Sentry DPA](https://sentry.io/legal/dpa/)).
- **Expo**: the EU-U.S. Data Privacy Framework, and Standard Contractual Clauses or other appropriate mechanisms where required ([Expo Privacy Policy](https://expo.dev/privacy)).
- **PostHog**: data is stored in its EU cloud ([PostHog GDPR guide](https://posthog.com/docs/privacy/gdpr-compliance)).

You can ask us for more information about these safeguards at [admin@cadence.day](mailto:admin@cadence.day).

## Data security

- All traffic between the App and our servers is encrypted in transit with TLS.
- Our database provider encrypts stored data at rest.
- **Activity names, note text and pictures in notes are end-to-end encrypted** with AES-256-GCM: they are encrypted on your device before they are saved or uploaded, and only your devices hold the private keys needed to read them. We cannot read them.
- **Other data is not end-to-end encrypted**: this includes the times of your time slices, activity colors, tracker entries, your account details, and any other data not listed above as encrypted. On our servers, it is protected by access controls and the encryption at rest described above. Location history and Health readings never reach our servers; on your iPhone they are protected by iOS's own file protection.
- Your private encryption keys are stored in your iPhone's secure storage (the Keychain). To use your data on another device, you link it: the new device shows a QR code, a device that already has your keys scans it, and you confirm that both devices show the same safety number. Keys are never sent to us in a form we can read.

## Your rights and choices

You can:

- **See and correct** your data in the App at any time.
- **Keep your data on your iPhone** by leaving Cloud sync off, or stop syncing at any time.
- **Turn off Calendar, Location or Health** in Settings > Extensions, and withdraw permission in iOS Settings or the Health app.
- **Disconnect Linear** in Settings > Extensions > Linear, or remove Cadence's access in your Linear account.
- **Delete** individual entries and pictures, your location history or your health history in the App.
- **Export** your data:
  - **Settings > General > Export all data** saves your activities, time slices, notes, trackers and tracker entries from your iPhone, readable (the App decrypts them on your iPhone for the file). If you have pictures in notes, the file is a ZIP that also holds the pictures, decrypted on your iPhone, and a list of any picture that could not be included (for example one not yet downloaded to this iPhone). The file is created on your iPhone and handed to the iOS share sheet; we do not receive a copy.
  - **Settings > Extensions > Export all extension data** saves your location and Health history to a file protected with a passphrase you choose, which you can import on another iPhone. We cannot recover the passphrase.
- **Delete your account** (see below).
- **Ask us** to access, correct, export or delete your data, or to restrict or object to its use. You also have the right to lodge a complaint with a data protection authority.

To exercise any of these rights, contact us at: [admin@cadence.day](mailto:admin@cadence.day) or [dev@cadence.day](mailto:dev@cadence.day).

Office Address: 2 Danziger Str, Berlin 10435, Germany

## Account deletion

You can delete your account in the App: **Settings > Account > Delete account** (this needs a connection). When you confirm:

1. Your sign-in account, including your profile photo, is deleted from our servers and from Clerk **immediately**, so you can no longer sign in.
2. Your files in our storage, including **pictures you added to notes**, are **deleted immediately** and cannot be recovered.
3. The rest of the data stored in your Cadence account is **scheduled for permanent deletion 7 days later**.
4. The App signs you out.

If you connected Linear, the App first asks Linear to cancel its access and erases the sign-in from your iPhone.

Account deletion cannot be undone from the App. Data stored only on your iPhone (including location and Health history) is not on our servers; to remove it from your iPhone, delete the App. Copies in your own iPhone backups are managed by Apple under your Apple account. Without an account, **Settings > Delete data on this iPhone** removes your data from the App.

## Data retention

- **Data on your iPhone** stays there until you delete it, delete the App, or erase the device.
- **Data in your Cadence account** is kept while your account exists, and is deleted as described under Account deletion. A picture you delete in the App is removed from storage when the deletion reaches our servers.
- **Calendar events** are not stored by the App at all.
- **Linear**: issues are not saved. The sign-in stays on your iPhone until you disconnect, sign out or delete your account, or Linear refuses to renew it. Deleting the App alone may not remove it (see "Linear" above).
- **Analytics, crash reports and performance data** are kept by PostHog, Sentry and Expo for the retention period set for our account with each provider, and then deleted.
- We may keep information longer where the law requires it.

## Children's Privacy

The App is not intended for children under 16. We do not knowingly collect or store personal information from children.

## Jurisdiction

This Privacy Policy is governed by the laws of Germany. All disputes shall be subject to the exclusive jurisdiction of the courts in Berlin, Germany.

## Changes to This Policy

We update this policy when the App changes how it handles data. The "Last updated" date at the top shows when it last changed. When a change is significant (for example, a new kind of data or a new service provider), we will tell you in the App or by email before it takes effect. Earlier versions are available on request at [admin@cadence.day](mailto:admin@cadence.day).

**What changed on 24.12.2026:** this version adds the Linear extension as it ships in Cadence 0.13.0: what it reads from your Linear account, how signing in passes through our server, where the sign-in is kept and how to disconnect.

**What changed on 15.12.2026:** this version adds the Calendar, Location and Apple Health extensions as they ship in Cadence 0.12.0 (Location now reads your position once when you log an hour, While Using the App only; Apple Health reads the listed types; location and Health history are excluded from backups); pictures in notes, their encryption and their place in your export and in account deletion; using Cadence without an account; sign-in with an emailed code and with Google; usage analytics through PostHog described as they run; crash reports through Sentry; and an export that is created on your iPhone and includes your pictures.

**What changed on 14.11.2026:** this version describes local storage and Cloud sync, Location and Apple Health, camera and photo access, PostHog, Sentry and Expo, which data is end-to-end encrypted, account deletion, the legal bases we rely on and international data transfers; and removes RevenueCat, which the App does not use.

</div>
