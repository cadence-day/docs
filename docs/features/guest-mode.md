# Using Cadence without an account

On iPhone you can start using Cadence without signing up. On the first screen, tap **Start using Cadence**. Everything you log stays on your iPhone. You can create an account later, from Settings, if you want your data on other devices.

Guest mode is iPhone only. The web app still needs an account.

## What a guest can do

- Log hours, add notes, and see them in the **Calendar**.
- Pick a starting set of activities during setup, then add, rename and remove your own.

A guest has the **Log**, **Calendar** and **Settings** tabs, plus an **Analytics** tab that only shows a locked preview.

## Free limits

Free use is limited to 9 activities, 3 modules, 4 moments and 4 analytics widgets. These limits apply to guests too. For now, when you go over a limit the app shows a message that more is a paid feature that is coming, and then lets you carry on. Payments don't exist yet.

## What a guest doesn't have

- **No sync.** Nothing is copied to a server and nothing reaches the web app or other devices.
- **No export.** The export in Settings is for accounts.
- **No extensions.** Location and Apple Health are off for guests.
- **No modules or moments.**
- **No Analytics charts and no Profile tab.**
- **No recovery.** Your data exists only on this iPhone. If you lose or replace the phone, or delete the app, it can't be brought back. Cadence can't recover it for you, because it never had a copy.

## Where your data is

Your activities, hours, notes, modules and moments are in a database on your iPhone. Activity names and note text are encrypted before they are saved, with a key that stays on your iPhone. As with other app data, the database can be part of your iPhone's own backups (for example iCloud Backup, if you use it). Whether the key comes back when you restore a backup to a new iPhone is not something we have confirmed, so don't rely on it.

A guest doesn't sign in, so Cadence makes no sign-in or account request. The app does make one kind of request: it downloads the public list of module and moment types, and activity presets. That request carries no account and none of your data. It does reach our servers, so, like any request, it exposes your IP address to them.

## Delete your data

**Settings → Delete data on this iPhone** removes your activities, hours, notes, modules and moments from this iPhone. You are asked to confirm, and it can't be undone. Your encryption key stays on the iPhone.

## Create an account later

**Settings → Create an account** opens a short explanation first. If you go on, you sign up, then Cadence encrypts your data again for your new account and copies it to the account, so you can open it on the web and on other devices. Nothing on the iPhone is deleted. If the upload is interrupted, your data stays on the iPhone, and Settings offers **Finish setting up sync** so you can try again.

If you sign in to an account that already has data:

- Cadence asks you to **link this iPhone** to the account's encryption first. Nothing is moved until you do.
- Cadence never overwrites what the account already has. Where an hour on your iPhone overlaps an hour in the account, both versions are kept as a sync conflict and you choose. If entries overlap in a way it can't sort out, nothing is moved and Cadence says so.

For the details of what Cadence collects and shares, see [Privacy & Security](./privacy-security.md) and the [Privacy Policy](../legal/privacy.md).
