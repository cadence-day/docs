# Connected AI apps

[Open Connected AI apps in Cadence](https://app.cadence.day/settings/connected-apps) ([how these links work](/docs/intro#open-cadence))

**From version 0.15.0**, you can let an AI app such as Claude or ChatGPT read part of your Cadence data, so you can ask it things like "how did I spend last week?". You decide what each app may see, and you can pause or disconnect it at any time.

AI apps can only **read**. They can't change anything in Cadence, and they never see your notes, pictures, modules or moments.

## What you need

- A Cadence account. Without one there is nothing to connect.
- [Cloud sync](/docs/faq/sync-and-devices) turned on. An AI app reads what is on Cadence's servers, so without Cloud sync, what you log stays on your device and the app has nothing to read. Cadence shows **Turn on cloud sync first**.
- An internet connection to change anything on this screen. Offline, it shows what was last known and you can't change it.

## Connect an app

1. In Claude, ChatGPT or another AI app, add a connector.
2. Paste this address:

   ```text
   https://app.cadence.day/mcp
   ```

3. Sign in with your Cadence account when the app asks.

Only apps on Cadence's list can connect. You can copy the address from **Settings → Privacy → Connected AI apps → Connect an app**.

The next time you open Cadence, a message tells you which app is now connected, with **Review** to choose what it may see. A new app starts with your logged time and your activities, without their names.

## What an app can see

Each app has its own settings. Open it from **Settings → Privacy → Connected AI apps**.

| Setting | What the app sees when it is on |
| --- | --- |
| **Logged time** | When each thing you logged starts and ends, with a code in place of the activity's name |
| **Activities** | The colours and icons of your activities, without names |
| **Activity names** | Only the names you choose to share. See below |
| **How far back** | 30 days, 90 days, 1 year or everything. On the free plan, at most the last 6 months |

Your activity names are encrypted. **Activity names** is off until you turn it on. Then you pick the activities to share and can reword each name for that app; in Cadence the name stays as it is. A name you share is not encrypted: it is sent to Cadence and kept on its servers as readable text, and the app can read it. Share only names you are fine with others reading. An AI app may have other tools that can pass on what it reads, and Cadence can't stop that. If you rename an activity later, the shared name doesn't change with it.

The shared names are yours, not the app's: every app with **Activity names** on sees the same ones. Cadence keeps them as readable text until no app may see names.

## Pause, disconnect, and see what happened

- **Allow AI apps to read my data** pauses every app at once. Turn it off and none of them can read anything until you turn it on again.
- **Pause** stops one app and keeps its settings. Cadence also pauses an app that hasn't been used for 90 days. **Resume** it when you want it back.
- **Hold to disconnect** cuts an app off. It can't read anything afterwards, but **data it already received is not deleted**. You can allow it again later, and it then reads again what you allowed before, but no activity names.
- **Recent activity** lists the last 20 requests from the app, when it asked and whether it was allowed or refused. Cadence keeps this list for 90 days. It doesn't keep the questions or the answers.

## Common questions

**Can an AI app change or delete my data?** No. It can only read.

**Can it read my notes?** No. Notes, pictures, modules and moments are never shared.

**Is my data still end-to-end encrypted?** Your notes and activity names stay encrypted. What you share with an app is different: logged times and activity colours and icons are readable on the server, and so are any names you choose to share. See [Privacy & Security](/docs/features/privacy-security#connected-ai-apps).
