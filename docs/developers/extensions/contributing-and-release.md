---
sidebar_position: 6
title: Contributing and release
---

# Contributing and release

This page covers how a change gets from your fork into the app: the sign-off, the changeset, the reviews, and the release.

## Licence and sign-off (DCO)

Everything in the extensions repository is Apache-2.0. There is no CLA. Instead, every commit carries a `Signed-off-by` line. It certifies the [Developer Certificate of Origin 1.1](https://developercertificate.org/): you wrote the change, or you have the right to send it under Apache-2.0.

```bash
git commit -s -m "Add the hour-steps widget"   # adds: Signed-off-by: Your Name <you@example.com>
git rebase --signoff origin/main               # fixes a branch that is missing it
```

The name and email must be yours and match the commit's author or committer. CI fails a pull request with any unsigned commit.

Do not copy in code under a licence that is not compatible with Apache-2.0. Name every new dependency and its licence in the pull request.

## Rules for the code

These are enforced by the checker and by review:

- Import only `react`, `@cadence-day/extensions-sdk` and relative files inside your package. No runtime dependency beyond the SDK and the React peer.
- No `require`, dynamic `import()`, `eval`, `Function`, `globalThis`, `window`, `global`, `process`, `fetch`, `XMLHttpRequest` or `WebSocket`.
- Declare every capability, metric and window in `manifest.json`, with a reason. Ask for the least you need.
- No network, secrets, writes or native access. These are not capabilities in version 1, and requests to add them are declined.
- No secret and no real personal data in the repository. Fixtures are synthetic.

### New capabilities, primitives and manifest fields

A new capability, SDK primitive or manifest field needs a change in the closed app's engine. A pull request alone cannot add one. Open an issue that describes your use case first. A maintainer decides.

## Open a pull request

1. Fork, branch from `main`, and keep the change small: one extension, or one topic.
2. From the repository root, run:

   ```bash
   npm ci --ignore-scripts && npm run build
   npm run lint && npm run typecheck && npm test && npm run check:manifest && npm run check:scan
   ```

3. **Add a changeset** (see below).
4. Open the pull request and fill in the template. CI runs lint, `tsc`, the manifest validator, the source scan, tests on the fake host, a secret scan and the DCO check. CI never receives a secret, and never runs on a fork with elevated rights.
5. A human maintainer reviews every pull request. Automated tools may post check results as comments. Only a maintainer approves or merges.

### Changesets

Run `npm run changeset`. Choose the packages you changed, choose `patch` or `minor`, and write one line for the changelog. Commit the `.changeset/*.md` file.

- The three SDK packages stay on `0.x`, so a breaking change there is a `minor`. A `major` is refused.
- An extension versions on its own, outside the SDK's group. Calendar, the first one, started at `0.x`.
- A pull request that changes package or extension source without a changeset fails CI. A docs-only or CI-only pull request takes the `no-changeset` label, which a maintainer adds.

## Capability widening needs the owner's review

Asking for more data is the one change that gets extra care. These count as a **widening**:

- a new capability, or a capability that was optional and is now required;
- a bigger `window` or `detailWindow`. The two count separately, and a `detailWindow` that is wider than the old `window` counts even if `window` did not change;
- more `metrics` or `fields`, a finer `precision` (`place` to `path`), or a larger `quotaKb`.

Narrowing is not a widening: any window to `fragment`, the same kind with a smaller `lastDays` `max`, or `day` to `day`.

The checker exports `capabilityWidenings(previous, next)`, which lists everything a manifest asks for beyond the one approved before **(SDK 1.1.0, publishing soon)**. The app uses it for its own review. Mention a widening in your pull request. The owner reviews it, and a brand-new extension is always reviewed once, the first time it lands in the app.

## How a release happens

Releases in the extensions repository are automatic. Nobody runs `npm publish` by hand.

1. **Your pull request merges to `main`** after review. Its changeset stays on `main`.
2. **The release workflow opens, or updates, one pull request** called **Version packages**. It bumps versions and writes the changelogs. For an extension, it also copies the new version into `manifest.json`.
3. **The owner reviews and merges the Version PR.** Only the owner merges into `main`.
4. **The workflow publishes to npm with provenance.** It builds, then publishes the three SDK packages and every extension with a new version, using `--provenance --access public`. It tags the release and creates the GitHub releases.
5. **It tells the app repository** that a release is out, when the dispatch token for that repository is set up.

Provenance means the package on npm carries a signed record of the workflow that built it from this repository. You can verify it with `npm audit signatures`.

To rehearse a release, a maintainer can run the **Release** workflow by hand. It only builds and runs `npm publish --dry-run`.

## How the app picks up a release

:::note This part is a plan
The library side above is in place. The app side below is the agreed design, and the app is still being built to match. Details such as times may change.
:::

An extension is not live when it reaches npm. The app bundles it at build time, and never downloads it later. So an extension fix costs an app release.

1. **A "Bump extensions" pull request** opens in the app repository. It pins the exact new versions, records what each extension may read in the app's approved list, and checks the package's provenance.
2. **A capability diff** compares each new manifest with the previous approved one. It also looks for new native needs, such as a new permission string.
   - **No widening:** the pull request merges on its own once every check is green.
   - **Any widening, a new extension, or anything native:** the owner reviews it by hand. A red check always blocks it.
3. **The next Monday release.** Every Monday at 18:00 Copenhagen time, `dev` is promoted, built once, and sent to App Store review. A bump that merged before then ships in that build.
4. **Availability.** A new extension is on by default in the gallery for every account. Nothing is switched on for a user. They still read the consent screen, switch it on and answer any system prompt.
5. **Kill switch.** The owner can turn off one extension, or one version, for every user without a release. The app then shows "Turned off by Cadence for now".

In short: pull request review, then the Version PR review, then the app bump (reviewed by hand only when it widens), then the Monday release.

## Reporting a vulnerability

Do not open a public issue for a security problem, or for something that looks like an attack on the review process. Use the repository's private security advisory form: the **Security** tab, then **Report a vulnerability**.

## Conduct

Be kind and be concrete. Maintainers may close a thread that is neither.
