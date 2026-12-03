# Guest mode: privacy policy text and App Store Connect drafts

Draft for the owner (cadence-day/cadence-app#1933, epic #1638). This file is **not part of the docs site**: it sits outside `docs/`, so Docusaurus does not build or publish it. Nothing here is live until you paste it.

Checked against `cadence-app` branch `epic/1638-guest-mode` (see the PR body for the commit). English only. `docs/legal/**` was **not** changed; section 1 is text for you to paste into `docs/legal/privacy.md`.

**Owner decision 2026-12-03:** PostHog and expo-observe stay ON for guests and are declared. Guests send crash, performance and usage data, not "crash data only". Open owner decisions are in section 5.

---

## 1. Privacy policy: text to paste into `docs/legal/privacy.md`

Suggested place: a new section "Using Cadence without an account (guest mode)" after "Where your data is stored".

> ## Using Cadence without an account (guest mode)
>
> On iPhone you can use Cadence without creating an account. Then:
>
> - **Your data stays on your iPhone.** Your activities, time slices, notes, modules and moments are stored in a database on your iPhone. They are not uploaded, and Cloud sync does not exist for a guest. Like other app data, the database can be part of your iPhone's own backups (for example iCloud Backup, if you use it), which Apple manages under your Apple account.
> - **Activity names and note text are encrypted on your device**, with a key that is created on your iPhone and stored in its Keychain. The key is never sent to us. If you lose or replace your iPhone, or delete the app, we cannot recover your data or the key, because we never had them.
> - **We hold no account for you.** The app does not contact our sign-in provider (Clerk) and does not sign you in to our database. We do not know who you are.
> - **What the app still requests from our servers.** The app downloads public reference data: the list of module and moment types and the activity presets. This request contains no account information and none of your data. Like any internet request, it exposes your IP address to our server provider (Supabase).
> - **What we may receive.** Even without an account, the app can send three kinds of technical data: crash and diagnostic reports (Sentry), performance measurements such as start-up time (Expo), and usage events such as that the app was opened and which screens were viewed (PostHog, EU cloud, with a random identifier created on your device). They do not contain your name, email, account identifier, activity names or notes. Each is sent only when the build includes that service's configuration. We do not use them for advertising and do not track you across other apps.
> - **Free-tier limits.** Free use is limited to 9 activities, 3 modules, 4 moments and 4 widgets. The limits are counted on your iPhone.
> - **Not available to a guest.** Cloud sync, the web app, export, Location and Apple Health extensions, and Analytics.
> - **Delete your data.** Settings > **Delete data on this iPhone** removes your activities, time slices, notes, modules and moments from your iPhone. It cannot be undone. The encryption key stays on your iPhone.
> - **Creating an account later.** If you create an account from Settings, the app first explains what will happen. It then creates your account (Clerk processes your sign-up details as described under "Account information"), encrypts your data again for that account, and copies it to your Cadence account on our servers. Nothing on your iPhone is deleted. From then on, the rest of this policy applies to you as an account holder, including Cloud sync.
> - **Signing in to an account that already has data.** You first link your iPhone to that account's encryption keys; nothing is uploaded before that. The app never overwrites data the account already holds. Where your iPhone and the account both have an entry for the same hour, both are kept and you choose which to keep. Entries that overlap in a way the app cannot settle are not moved.

Legal bases for the guest bullets (owner and counsel to confirm): the guest's own on-device storage involves no processing by us; the one server request is legitimate interest in providing reference data; Sentry and Expo as in the existing "Legal bases" section.

### Existing policy text that the code no longer matches (not guest specific)

Found while checking. Needs the owner, because `legal/` is off limits to docs-sync:

- **Sentry.** `legal/privacy.md` says "No other crashes or errors are sent to Sentry, and crash reporting at the operating-system level is turned off." On `origin/dev` and on the epic, `initSentry()` runs at start-up with `enableNativeCrashHandling: true`, `enableAutoSessionTracking: true` and `sendDefaultPii: false` (`shared/utils/sentry/sentryClient.ts`, `app/_layout.tsx`). So native crashes and unhandled JS errors can be sent, scrubbed of notes, emails, ids and ciphertext (`sentryScrub.ts`). It only runs when a DSN is set in the build, which could not be checked (unverified for production). `docs/docs/features/privacy-security.md` has the same stale sentence ("only when encryption or decryption fails").
- **PostHog.** The policy says usage events (app opened, screens viewed) can be sent. See section 5: that applies to guests too.

---

## 2. App Store Connect: App Privacy answers

App Privacy is **one answer set per app**, not per mode. App Store Connect cannot say "data not collected for guests" separately. The label must cover the union of guests and account holders, so the account data types (email, name, user ID, photos, user content) stay declared. The guest statement goes in the description and review notes (sections 3 and 4).

What a guest sends, as the code stands today (all "not linked to the user", no tracking):

| Data type | Guest sends it? | Source | Status |
| --- | --- | --- | --- |
| Crash data | Yes, when the build has a Sentry DSN | `sentryClient.ts` | Verified in code; DSN in production unverified |
| Performance data | Yes | `expo-observe` (`app/_layout.tsx`, `ObserveRoot`) | Verified in code; not gated for guests |
| Product interaction / other usage data | Yes, if the build has the PostHog key and host | `PostHogProvider` in `Providers` (`app/_layout.tsx`), not gated for guests | Verified in code; what the SDK captures by default is unverified here |
| Device ID (random PostHog id, Sentry install id) | Possibly | same SDKs | Unverified |
| Email, name, user ID, photos, user content (activities, notes, times) | **No** | no Clerk, no sync | Verified in code |
| Location, health | **No** | extensions hidden for guests | Verified in code |

Owner decision 2026-12-03: guests are **not** crash-data-only; PostHog and expo-observe stay on for guests and are declared. Answer for the union of guests and accounts, and declare all three kinds below. Linked or not linked: for a guest none of these carries an account id, a name or an email, so they are **not linked to identity** (verified: no `setUser`/`identify` call, `sendDefaultPii: false`; PostHog still uses a random device-created id, which App Review may treat as Device ID: unverified).

Tracking: **No.** Nothing in the code uses data to track across other companies' apps (existing policy statement, unchanged).

---

## 3. App Store description paragraph (draft)

> **No account needed on iPhone.** Start using Cadence right away and keep everything on your iPhone. Your activities and notes are encrypted on your device, and your content is not uploaded unless you choose to create an account later. The app does send crash reports, performance measurements and anonymous usage events, without your name, email, activities or notes. Free use has limits (9 activities, 3 modules, 4 moments and 4 widgets). If you lose or replace your phone without an account, your data can't be recovered.

Claims removed because the code does not back them: "no data collected" and "crash data only" (guests send crash, performance and usage data, see section 5), "works offline from the first launch" (the public module list is downloaded once; logging works offline, but a first launch offline has no module list: the PRD says Modules shows "Connect once to load modules", unverified in the final UI).

---

## 4. App Review notes (draft, to paste in App Store Connect)

> Cadence works without an account on iPhone, so no demo login is needed to review the main features.
>
> **Reviewer path:** open the app, tap **Start using Cadence** (no sign-up). Pick a few activities, finish the short setup, and use the **Log** and **Calendar** tabs. **Settings** has **Delete data on this iPhone** and **Create an account**.
>
> **Guest data:** stored only on the device, in an on-device database. Activity names and notes are encrypted with a key kept in the Keychain. The app makes no sign-in or account request in guest mode. It downloads public module and activity reference data. Guests still send crash reports (Sentry), performance measurements (expo-observe) and usage events (PostHog), none tied to an account, name or email; this is declared in App Privacy.
>
> **Free limits:** 9 activities, 3 modules, 4 moments, 4 widgets. In this version a limit shows an informational message and does not block the action. There is no in-app purchase yet.
>
> **Accounts:** an account is optional and is created from Settings > Create an account (or "I already have an account" on the first screen). Sign in with Apple is offered next to Sign in with Google (Guideline 4.8). Guest data is copied to the account after the user confirms. Account deletion for accounts is in Settings > Account.
>
> **Not in guest mode:** sync, web, export, Location, Apple Health, Analytics.
>
> [Owner: keep any existing demo-account credentials from the current review notes. Those live in the Apple-review epic #1904 store config, which this PR does not touch.]

---

## 5. Owner decisions and things that do not match the code

1. **Decided 2026-12-03: guests are not "crash data only".** `app/_layout.tsx` mounts `PostHogProvider` and `expo-observe` for guests (only `ClerkProvider` is skipped), and the owner keeps them on and declares them (cadence-app#1967 closed, not planned, no app change). So the description, App Review notes, App Privacy answers and the privacy text say guests send crash, performance and usage data. Still unverified: whether production builds have the Sentry DSN and PostHog key set, and what the PostHog SDK captures by default.
2. **Sentry for guests (OQ5, ruled 2026-12-02: crash reports with no user id).** Verified: no `Sentry.setUser` call anywhere, `sendDefaultPii: false`, events scrubbed of user ids. Unverified: what Sentry's server stores, such as the sender IP. Also the PRD's wording "as for a signed-out user today" conflicts with the live policy sentence in section 1.
3. **Existing policy text** about Sentry and OS-level crash reporting is out of date (section 1). Needs counsel and you.
4. **Backup and restore.** The guest key is stored with `WHEN_UNLOCKED` accessibility (`identityStore.ts`), not "this device only". Whether it returns on restore to a new iPhone was **not tested** (unverified). This page says only "we have not confirmed" and "can't be recovered"; do not promise restore.
5. **The public module and preset download needs a server policy** (`cadence-app-database` PR #26 per `shared/publicCatalog/publicCatalog.ts`). Whether it is applied on the remote project was not checked (unverified, and no remote access was used). Until it is, a guest sees an empty list.
6. **Guideline 4.8.** The PRD rules Sign in with Apple stays beside Google. Verified: `SignIn.tsx` offers Apple and Google. Whether 4.8 applies at all is an App Review judgement that this file cannot settle.
7. **Release gate.** The privacy policy and App Store text must go live before a build with guest mode ships. `LIMITS_START_DATE` (2026-12-15) in `shared/config/limits.ts` is set by you; this text says nothing about the date.

## 6. Claims checked against the code

| Claim | Where | Result |
| --- | --- | --- |
| Guest chooses "Start using Cadence", no sign-up | `shared/auth/guestChooser.ts`, locale `chooser.start` | Verified |
| No Clerk for a guest | `app/_layout.tsx` (`guest ? ApolloProvider : ClerkProvider`), `GuestContent.tsx` | Verified |
| Data in on-device database, local id `guest_<uuid>` | `shared/auth/authMode.ts`, `GuestContent.tsx` | Verified |
| Device-held key, never published | `shared/crypto/social/identityStore.ts` (guest identity, SecureStore) | Verified by reading; no run |
| Only network call: anonymous public catalog | `shared/publicCatalog/publicCatalog.ts` (`apikey` only, no `Authorization`), `GuestContent.tsx` comment | Verified by reading; a network guard test exists per PRD (not run) |
| Hardcoded starter activities | `features/onboarding/utils/seedGuestStarters.ts`, `data/starterPresets.ts` | Verified |
| Limits 9/3/4/4, soft alert, allowed | `shared/config/limits.ts` (`ENFORCE_LIMITS = false`), locale alert text; guests never exempt | Verified |
| No sync, export, extensions for a guest | `GuestSettingsRoot.tsx`, `GeneralTab.tsx` (guest has no cloud sync or server export), PRD section 6 | Verified (settings rows); extension gates by PRD only |
| "Delete data on this iPhone" keeps the key | `GuestSettingsRoot.tsx`, `useDeleteLocalData.ts`, `deleteLocalData.ios.ts` (SQLite rows only, never a key) | Verified |
| Upgrade explainer, then Clerk sign-up, re-keys and uploads | locale `guest-upgrade.*`, `features/account-upgrade/*`, PRD section 4 | Verified in copy and structure; end-to-end run **unverified on device** |
| Existing account: link keys first, conflicts recorded, no overwrite | locale `guest-upgrade.link-*`/`collisions-*`, `collisionResolve.ts` header | Verified by reading |
| Sentry has no user id | no `setUser` found; `sendDefaultPii: false` | Verified; server-side storage unverified |
