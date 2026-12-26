<div class="legal-bg">

# Privacy Policy for Cadence Visual Time Tracking App

_Effective Date: 24.12.2026_

_Last updated: 26.12.2026_

Cadence ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy describes what information the Cadence app (the "App", distributed via the Apple App Store) and the Cadence web app collect, where it is stored, who processes it, and the choices you have. We take a conservative approach: we collect only what the App needs to work and to be improved.

Cadence is run by Oleg Moshkovich, Danziger Str. 2, 10435 Berlin, Germany, who is responsible for your personal data (the "controller" under the GDPR). Contact: [admin@cadence.day](mailto:admin@cadence.day).

## Summary

- Your time slices, activities, notes and trackers are stored **on your iPhone**. Copying them to your Cadence account ("Cloud sync") is **off by default** and you can turn it on or off at any time.
- You can use the App **without an account**. With an account, your sign-in, account and encryption keys use our servers, even when Cloud sync is off.
- **Activity names, note text and pictures in notes are encrypted on your device** before they are saved or uploaded. Other data, such as the times you log, is not end-to-end encrypted.
- **Calendar, Location and Apple Health are optional extensions.** What they read stays on your iPhone and is **never uploaded** to us.
- **You can connect GitHub, Linear, Spotify or Strava, if you want to.** Your iPhone then reads from your account there directly. Cadence can't change anything in it, and what it reads is **shown to you, never stored, and never sent to us**.
- **If you subscribe to Cadence Pro**, Apple takes the payment. We never receive your card details. RevenueCat tells the App whether your subscription is active.
- **Our support can see a limited view of your account only if you allow it**, for a limited time, and never your activity names or notes.
- **With an account, you get one welcome email. We email you guides, videos or journal articles only if you opt in**, and you can unsubscribe at any time. Resend delivers these emails.
- We use a small number of service providers (listed below). We do not sell your data, share it for advertising, or track you across other apps and websites.

## Where your data is stored

### On your iPhone

The App keeps your data in a database on your iPhone. This includes your activities, time slices (the hours you log), notes, trackers and tracker entries. Like other app data on your iPhone, this database is included in your iPhone's own backups (for example iCloud Backup, if you use it), which Apple manages under your Apple account.

If you turn them on, your **location history and Health readings** are kept in a separate database on your iPhone that is **excluded from iCloud and device backups**. A new or restored iPhone therefore starts without them, unless you move them yourself with **Export all extension data** (see "Your rights and choices").

### Using Cadence without an account

You can choose **Continue without account** when you start the App. Your data then stays on your iPhone only: nothing you record is sent to our servers, and there is no sign-in. If you lose or erase your iPhone, we cannot recover that data. The extensions need an account. Crash reports, product analytics and performance measurements (described below) also apply without an account; they never contain the content you record. You can create an account later in Settings.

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
- account deletion requests;
- from version 0.14.0, your Cadence Pro status, and support access or a support report if you allow or send one (see below);
- the welcome email, your email choices and the emails you opt in to (see "Email from us" below).

## Information we collect

### Account information

When you create an account, our authentication provider Clerk processes your email address, your name (if you provide one, or it comes from Apple or Google when you sign in with them), your username, your profile photo (if you add one, or the one Google provides when you sign in with Google), and the identifier of the Apple or Google account you sign in with. You can sign in with **Sign in with Apple**, **Sign in with Google**, or **your email address**: we email you a one-time code to sign in (accounts that already have a password can also use it). Sign in with Apple lets you hide your email address from us. We do not receive your Apple or Google password. We also store small account settings with Clerk, such as whether you finished onboarding, the App version you last used, and whether you use the web app.

**Email from us**

This applies if you have an account, whichever version of the App you use. App version 0.14.0 has no email controls of its own: the box at sign-up and the switches in Settings come in a later release.

- **Welcome email.** A new account gets one welcome email, with a link to a short overview video, first steps and a link to your email choices. It is a service message about your account and contains no promotion, so you don't need to opt in to receive it.
- **Promotional email, only if you opt in.** There are two topics, **Guides and videos** and **Journal** (new articles). Both are off unless you turn them on: on the email preferences page linked from our emails or, in a later App release, with a box at sign-up, which is not ticked for you, and with switches in Settings.
- **Unsubscribing.** Every promotional email has a one-click unsubscribe link. You can also turn a topic off on the preferences page (and, in a later App release, in Settings), or ask us at [admin@cadence.day](mailto:admin@cadence.day).
- **Record of your choice.** As proof of what you agreed to, we keep on our servers, with your account, your current choice for each topic and a history of each opt-in and opt-out, with its date and where you made it. We also keep which emails we queued or sent to you, and when, so that you don't get the same one twice.
- **Links.** The preferences and unsubscribe links contain a random code made for your account. It is not your email address or your account identifier.
- **Delivery.** **Resend** delivers these emails for us. It receives your email address and the email itself, including those links, and keeps logs of its delivery. Resend stores this data in the United States ([Resend and GDPR](https://resend.com/security/gdpr)).

### Your time-tracking content

- **Activities**: name, color and order. **Activity names are encrypted on your device.**
- **Time slices**: the start and end time of each logged hour and which activity it belongs to. These are **not** end-to-end encrypted.
- **Notes**: **note text is encrypted on your device.** The time a note belongs to is not.
- **Pictures in notes** (up to four per note, chosen from your photo library): **encrypted on your device before they leave it**, with a key only your linked devices hold. The location and camera details stored inside a photo are removed first. The App uploads the encrypted file to a private storage area in your Cadence account only when Cloud sync is on; we cannot open it. What we can see is technical: the file sizes, the picture's width and height, its position in the note and when it was added. The picture's description (alt text) is encrypted like note text.
- **Trackers and tracker entries**, including modules (for example mood or energy) and moments (for example a film title, rating and what you wrote about it): **not** end-to-end encrypted.

This content stays on your iPhone unless Cloud sync is on (or you use the web app, which reads it from your account).

### Cadence Pro subscription

This applies from version 0.14.0 of the App.

- **Apple** sells the subscription and takes the payment, under your agreement with Apple. We do not receive your card or bank details.
- **RevenueCat** checks the purchase with Apple and tells the App and our servers whether Cadence Pro is active. It receives your **Cadence account identifier** and your **purchase information** from Apple: the product, price, currency and App Store country, the dates of purchase, renewal, expiry, cancellation or refund, and whether you are in a free trial. As with any internet connection, it also receives your IP address and technical details such as the App and operating system versions. When you are signed in without an active subscription, the App still asks RevenueCat whether there is a purchase, so RevenueCat receives your account identifier then too.
- We do **not** send RevenueCat your name, your email address or anything you record in Cadence, and we don't use it for advertising.
- **On our servers** we keep, with your account identifier, the state of your subscription: the product, the store, whether it is active, a trial, renewing or cancelled, the related dates, and the link for managing it. We also keep the messages RevenueCat sends us about changes to it. They don't include the price.
- If you use the App without an account, you can't subscribe, and the App doesn't contact RevenueCat.

### Support access and support reports (optional)

This applies from version 0.14.0 of the App, and only if you have an account. It is there so that we can help you with a problem.

**Support access.** Our support can ask to view your account, with a reason such as sync or missing names. The request appears in the App. **Nothing is shown to support unless you allow it.**

- **How long:** 1 hour. You can extend it to 4 or 24 hours, counted from when you allowed it, and you can stop it at any time in **Settings > Help > Support access**. After that, support has to ask again.
- **What support can see**, from the data in your Cadence account: your activities' colors, icons, order and status; the times you logged in the last 14 days and which activity they belong to; whether each activity name is encrypted, unencrypted or empty; and technical details, such as how many notes, module entries and linked devices you have, which built-in modules you use, whether you have Cadence Pro, and when data last arrived. If you sent a support report, they can see that too.
- **What support can't see:** activity names, note text, pictures, what you entered in modules and moments, the names of modules you made, and your encryption keys. The view is **read-only**: support can't change anything.
- **What you can check:** the App lists past requests and each time support opened something.

**Support reports.** You can send a report yourself in **Settings > Help**. The App shows you the whole report before you send it. It contains the App version, operating system, language and time zone, the state of Cloud sync, whether this device holds encryption keys, whether each activity name was visible, blank or unreadable (never the name), and recent error messages. The App removes activity names from error messages, but please read them before you send. Sending the report lets support open it, without a separate request.

### Extensions: Calendar, Location and Apple Health (optional)

Extensions add information next to the hours you log. Each one is **off until you turn it on** in **Settings > Extensions**, needs an account, and iOS asks for your permission the first time. Each extension's page in Settings shows what it can read, where its data is kept, and how to delete it. What the three built-in extensions read stays on your iPhone and is **never uploaded** to our servers; it is not part of Cloud sync.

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

### Connected services: GitHub, Linear, Spotify and Strava (optional)

These extensions show what you did in another service next to the hours you log. They work only after you **connect your own account** in **Settings > Extensions**, on that service's sign-in page. They are available in the iPhone App only.

| Service | What the App reads | What it is for |
| --- | --- | --- |
| **GitHub** | Your account identifier and name; your commits (identifier, title and time); pull requests you opened, merged or reviewed (number, title, link and times); and their repository and organization, including whether the repository is private. **Never your code.** | The commits and pull requests of an hour |
| **Linear** | Issues assigned to you: identifier, title, link, when they were started and completed, points, and the names of the project and team | The issues you started or completed in an hour or a day |
| **Spotify** | The tracks you played most recently (up to 50): title, artist, link, length and when you played them | The music you played in an hour |
| **Strava** | Your activities around the hour you open: name, sport, start time, moving time and distance. **Not your routes or heart rate.** | The activities you started in an hour |

- **Reading only.** The App can't create, change or delete anything in these services.
- **The permission can be wider than what the App reads.** GitHub's permission for commits also covers the files in the repositories you choose, and Linear's covers everything you can read there. The App asks these services only for what the table lists.
- **Not stored.** The App reads this information when it shows it to you. It keeps it in your iPhone's memory while it is on screen and for up to two minutes, so that it doesn't have to ask twice, and never saves it. It is not part of Cloud sync, exports, analytics or crash reports, and we never receive it.
- **Your sign-in** to each service is kept in your iPhone's secure storage (the Keychain), only on that iPhone and not in backups. For **Spotify and Strava** you use an app that you register with them yourself. Its Client ID and, for Strava, its Client Secret are kept in the same place and are sent only to that service.
- **Signing in to GitHub and Linear goes through our server.** These services require a secret that can't be kept in an app. Our server passes your sign-in on to the service and back to your iPhone when you connect, when the sign-in is renewed and when you disconnect. It does not store it or write it to its logs, which note only which service it was and whether the step worked. We don't use it to read your account. Spotify and Strava sign-ins don't pass through our server.
- **What the service learns.** Your iPhone contacts the service directly, so the service receives your IP address and sees which app asks for what. It handles this, and your account, under its own privacy policy: [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Linear](https://linear.app/privacy), [Spotify](https://www.spotify.com/legal/privacy-policy/), [Strava](https://www.strava.com/legal/privacy).
- **Disconnecting.** **Settings > Extensions**, then the service, then **Disconnect** deletes the sign-in from your iPhone. For GitHub, Linear and Strava, the App also asks the service to cancel it. Spotify offers no way to do that from the App, so you can also remove the access in your Spotify account. **Disconnect and delete data** deletes the Client ID and Client Secret you entered as well. Signing out of Cadence deletes all of these from your iPhone, and so does deleting your account.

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
- show your activities, time, notes, pictures, trackers, insights and, if you turn them on, your calendar events, map, Health readings and information from the services you connect;
- provide Cadence Pro if you subscribe, and apply the limits of the free plan;
- help you when you ask support, with the access you allow or the report you send;
- send you the welcome email and, if you opt in, guides, videos and journal articles;
- find and fix problems, and improve the App.

We do not sell, rent or share your personal data with others for their advertising or marketing, and we do not track you across other companies' apps or websites. Resend sends our own email on our behalf, as our service provider. We may disclose data only when legally required (for example, to comply with a valid court order).

## Legal bases

Under the EU General Data Protection Regulation (GDPR), we rely on these legal bases:

- **To provide the service you signed up for (performance of a contract):** your account and sign-in, encryption keys and device linking, Cloud sync, pictures in notes and the web app, Cadence Pro and its subscription status, the welcome email, data export, and account deletion.
- **Our legitimate interest in keeping Cadence working and improving it:** crash reports and diagnostics (Sentry), product analytics (PostHog) and performance measurements (Expo). These never include the content you record.
- **Your consent:** Calendar, Location and Apple Health. You turn them on yourself, iOS asks for your permission, and you can withdraw it at any time in Settings > Extensions, iOS Settings or the Health app. Withdrawing doesn't affect what was recorded before; use the delete options to remove it.
- **Your consent, also for connected services:** GitHub, Linear, Spotify and Strava. You connect each one yourself and can disconnect it at any time in Settings > Extensions.
- **Your consent, for support access and support reports:** you allow each request, or send each report, yourself. You can stop support access at any time in Settings > Help > Support access.
- **Your consent, for promotional email:** guides, videos and journal articles. You opt in to each topic and can withdraw at any time, as described under "Email from us". Withdrawing doesn't affect emails sent before.
- **Legal obligations:** where we must keep or disclose information by law, including being able to show that you consented to email.

## Service providers

We rely on the following providers to run Cadence. Each processes data only to provide its service to us, under its own privacy policy:

- **Clerk**: sign-in and account management (email, name, username, profile photo, Apple or Google account identifier, account settings). [Clerk Privacy Policy](https://clerk.com/privacy)
- **Supabase**: our database, file storage and server functions (your account's synced data and encrypted pictures when Cloud sync is on, encryption public keys, Cadence Pro status, support access and reports, email choices and sending, account deletion). [Supabase Privacy Policy](https://supabase.com/privacy)
- **PostHog**: product analytics, as described above, in its EU cloud. [PostHog Privacy Policy](https://posthog.com/privacy)
- **Sentry**: crash reports and diagnostics, as described above. [Sentry Privacy Policy](https://sentry.io/privacy/)
- **Expo**: app updates and performance measurements, as described above. [Expo Privacy Policy](https://expo.dev/privacy)
- **RevenueCat** (from version 0.14.0): subscription status, as described above (account identifier and purchase information). [RevenueCat Privacy Policy](https://www.revenuecat.com/privacy)
- **Resend**: email delivery, as described under "Email from us" (your email address and the emails we send you). [Resend Privacy Policy](https://resend.com/legal/privacy-policy)
- **Apple**: the App Store and In-App Purchase, Sign in with Apple, Calendar, Apple Health, Apple Maps and iCloud Backup, under your agreement with Apple.
- **Google**: Sign in with Google, if you use it, under your agreement with Google.

**GitHub, Linear, Spotify and Strava** are not our service providers. If you connect one, your iPhone reads from your account there, under your own agreement with that service. We send them nothing you record in Cadence. Our server function for signing in to GitHub and Linear runs at Supabase.

## International data transfers

We aim to have your data processed in the European Union, which is our main market. For example, our product analytics are stored in PostHog's EU cloud in Frankfurt, Germany. Some of our providers are based in, or use infrastructure in, other countries. Clerk, Sentry, Expo, RevenueCat and Resend, for instance, are United States companies. We also serve users in the United States and in Asia (Singapore), so your data may also be processed there.

Where personal data from the EU is transferred outside the EU, our providers state in their own public documentation that they protect the transfer as follows:

- **Clerk**: EU Standard Contractual Clauses, and self-certification under the EU-U.S. Data Privacy Framework ([Clerk DPA](https://clerk.com/legal/dpa)).
- **Supabase**: EU Standard Contractual Clauses ([Supabase DPA](https://supabase.com/legal/dpa)).
- **Sentry**: the EU-U.S. Data Privacy Framework, with EU Standard Contractual Clauses as a fallback ([Sentry DPA](https://sentry.io/legal/dpa/)).
- **Expo**: the EU-U.S. Data Privacy Framework, and Standard Contractual Clauses or other appropriate mechanisms where required ([Expo Privacy Policy](https://expo.dev/privacy)).
- **RevenueCat**: EU Standard Contractual Clauses ([RevenueCat DPA](https://www.revenuecat.com/dpa)).
- **Resend**: EU Standard Contractual Clauses, and certification under the EU-U.S. Data Privacy Framework ([Resend and GDPR](https://resend.com/security/gdpr), [Resend DPA](https://resend.com/legal/dpa)).
- **PostHog**: data is stored in its EU cloud ([PostHog GDPR guide](https://posthog.com/docs/privacy/gdpr-compliance)).

If you connect GitHub, Linear, Spotify or Strava, your iPhone contacts that service directly. It may process the request outside the EU, for example in the United States, under its own privacy policy.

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
- **Disconnect GitHub, Linear, Spotify or Strava** in Settings > Extensions, and remove Cadence's access in your account there.
- **Stop promotional email** with the unsubscribe link in any such email or on the email preferences page (and, in a later App release, with switches in Settings).
- **Delete** individual entries and pictures, your location history or your health history in the App.
- **Export** your data:
  - **Settings > General > Export all data** saves your activities, time slices, notes, trackers and tracker entries from your iPhone, readable (the App decrypts them on your iPhone for the file). If you have pictures in notes, the file is a ZIP that also holds the pictures, decrypted on your iPhone, and a list of any picture that could not be included (for example one not yet downloaded to this iPhone). The file is created on your iPhone and handed to the iOS share sheet; we do not receive a copy.
  - **Settings > Extensions > Export all extension data** saves your location and Health history to a file protected with a passphrase you choose, which you can import on another iPhone. We cannot recover the passphrase.
- **Delete your account** (see below).
- **Ask us** to access, correct, export or delete your data, or to restrict or object to its use. You also have the right to lodge a complaint with a data protection authority.

To exercise any of these rights, contact us at: [admin@cadence.day](mailto:admin@cadence.day) or [dev@cadence.day](mailto:dev@cadence.day).

Office Address: Danziger Str. 2, 10435 Berlin, Germany

## Account deletion

You can delete your account in the App: **Settings > Account > Delete account** (this needs a connection). When you confirm:

1. Your sign-in account, including your profile photo, is deleted from our servers and from Clerk **immediately**, so you can no longer sign in.
2. Your files in our storage, including **pictures you added to notes**, are **deleted immediately** and cannot be recovered.
3. The rest of the data stored in your Cadence account is **scheduled for permanent deletion 7 days later**.
4. The App signs you out.

The data deleted after 7 days includes your subscription status, any support requests, views and reports, and your email choices, their history and our record of the emails queued or sent to you. We also ask RevenueCat to delete its record of you. **Deleting your account does not cancel a Cadence Pro subscription**: cancel it in your Apple Account settings, or Apple will continue to charge you. Apple keeps its own record of your purchases.

Account deletion cannot be undone from the App. Data stored only on your iPhone (including location and Health history) is not on our servers; to remove it from your iPhone, delete the App. Copies in your own iPhone backups are managed by Apple under your Apple account. Without an account, **Settings > Delete data on this iPhone** removes your data from the App.

## Data retention

- **Data on your iPhone** stays there until you delete it, delete the App, or erase the device.
- **Data in your Cadence account** is kept while your account exists, and is deleted as described under Account deletion. A picture you delete in the App is removed from storage when the deletion reaches our servers.
- **Calendar events** and what the App reads from **GitHub, Linear, Spotify and Strava** are not stored by the App at all.
- **Your sign-ins to connected services** stay in your iPhone's Keychain until you disconnect, sign out or delete your account. If you delete the App without doing so, iOS may keep them on the iPhone; the App deletes them the first time it uses a connected service after you install it again.
- **Your subscription status** is kept while your account exists. The messages we receive from RevenueCat are deleted after 90 days.
- **Your email choices, their history and our record of emails to you** are kept while your account exists, including after you unsubscribe, and are deleted with the rest of your account data.
- **Resend's logs** of emails are kept by Resend under its own retention periods; it states 30 days for email and log data on its Free, Pro and Scale plans ([Resend security](https://resend.com/security)).
- **Support reports** are deleted after 30 days. **Support requests, and the list of what support opened,** are deleted after 12 months.
- **Analytics, crash reports and performance data** are kept by PostHog, Sentry and Expo for the retention period set for our account with each provider, and then deleted.
- We may keep information longer where the law requires it.

## Children's Privacy

The App is not intended for children under 16. We do not knowingly collect or store personal information from children.

## Jurisdiction

This Privacy Policy is governed by the laws of Germany. All disputes shall be subject to the exclusive jurisdiction of the courts in Berlin, Germany.

## Changes to This Policy

We update this policy when the App changes how it handles data. The "Last updated" date at the top shows when it last changed. When a change is significant (for example, a new kind of data or a new service provider), we will tell you in the App or by email before it takes effect. Earlier versions are available on request at [admin@cadence.day](mailto:admin@cadence.day).

**What changed on 26.12.2026:** this version adds email: a welcome email for new accounts, promotional email that you only get if you opt in, the record we keep of your choice, and Resend as a new service provider that delivers these emails. It also names who runs Cadence and is responsible for your data.

**What changed on 25.12.2026, for version 0.14.0:** this version adds the Cadence Pro subscription, with RevenueCat as a new service provider and what it receives; support access, which you allow for a limited time; and support reports, which you send yourself. None of this applies in earlier versions of the App.

**What also changed on 25.12.2026:** this version adds GitHub, Spotify and Strava, which you can connect from the next version of the App, and says more about Linear: what it reads, how signing in works, and what each service learns. What the App reads from these services is shown to you, never stored, and never sent to us. Connecting them is optional.

**What changed on 15.12.2026:** this version adds the Calendar, Location and Apple Health extensions as they ship in Cadence 0.12.0 (Location now reads your position once when you log an hour, While Using the App only; Apple Health reads the listed types; location and Health history are excluded from backups); pictures in notes, their encryption and their place in your export and in account deletion; using Cadence without an account; sign-in with an emailed code and with Google; usage analytics through PostHog described as they run; crash reports through Sentry; and an export that is created on your iPhone and includes your pictures.

**What changed on 14.11.2026:** this version describes local storage and Cloud sync, Location and Apple Health, camera and photo access, PostHog, Sentry and Expo, which data is end-to-end encrypted, account deletion, the legal bases we rely on and international data transfers; and removes RevenueCat, which the App did not use at that time.

</div>
