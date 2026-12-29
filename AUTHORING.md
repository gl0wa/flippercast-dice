# Publish your own FlipperCast app

This repository is a working example of a second catalogue. A host can
discover an app using just the catalogue URL. You can publish from your own
repository without changing the launcher or the primary catalogue.

## 1. Describe the app

Copy this project to your public repository, preserve the license and run
`sh scripts/setup-sdk.sh` from its root. The SDK builds under `.sdk/` and
stays out of the published site.

Edit [dice.fcp.json](dice.fcp.json). Give your app a stable lowercase dotted
ID such as `io.github.yourname.tabletop`, set the author and HTTPS repository
URL, and choose a name, description, license and inline artwork. Start with a
stable version such as `1.0.0`. Keep that ID across upgrades and increment the
version whenever the package bytes change.

For a pair of dice, replace the top-level `main` value with this object.

```json
{
  "type": "action",
  "label": "Roll two dice",
  "action": { "type": "roll", "sides": 6, "count": 2 }
}
```

The host maps OK, select or Enter to the declared action. Keep
`manifest.entry` set to `main` and `manifest.permissions` empty for roll.
Use 1–8 dice, 2–100 sides each and a label of up to 32 characters. Keep the
whole package within 16 KiB. No scripts, archives or remote assets are needed.
Declare only the modes and boards your app targets. See the [SDK contract](https://github.com/gl0wa/flippercast-sdk/blob/e9b390d730b293a6a51ec455b77d7724843baa74/CONTRACT.md)
for other built-in views and their required permissions.

## 2. Generate the release and catalogue

In [scripts/catalog.mjs](scripts/catalog.mjs), give the catalogue its own
ID and name. The script takes the publisher and source from the package.
Update the example ID, action and compatibility expectations in
[scripts/catalog.test.mjs](scripts/catalog.test.mjs). Update the landing
page and README links to point to your site. If you rename the package,
use a lowercase basename ending in `.fcp.json` and update the script, tests,
landing page and workflow together.

```sh
node .sdk/bin/flippercast.js validate package dice.fcp.json
node scripts/catalog.mjs --write
node scripts/catalog.mjs
node --test scripts/catalog.test.mjs
node .sdk/bin/flippercast.js verify catalog.json
```

Commit the package, `release.json` and `catalog.json` together. The catalogue
embeds the release, which includes the entire manifest, relative path, byte
count and SHA-256 of the original file. Even a newline changes the digest.
Regenerate the metadata after edits. Keep one release per app ID in the
catalogue, up to 64 releases and 256 KiB total.

## 3. Publish and verify

In **Settings → Pages**, choose **GitHub Actions** as the source.
[The workflow](.github/workflows/pages.yml) validates pull requests and
publishes the staged files only from `main`. Keep the three JSON files in
one directory on any static host. Preserve the bytes and allow cross-origin
reads if you serve browser clients.

After deployment, replace the URL below with your Pages URL. Compare the
downloaded catalogue to your trusted checkout before checking its package.
A digest alone cannot authenticate a publisher who controls both files.

```sh
base=https://gl0wa.github.io/flippercast-dice
out=$(mktemp -d)
curl -fsS "$base/catalog.json" -o "$out/catalog.json"
curl -fsS "$base/dice.fcp.json" -o "$out/dice.fcp.json"
cmp catalog.json "$out/catalog.json"
node .sdk/bin/flippercast.js verify "$out/catalog.json"
```

Add the new catalogue alongside another source in a compatible host. Check
the publisher, install the app, press OK twice and confirm each press
produces a roll in range. Repeated values are valid. Repeat with the network
disconnected in local mode. Record actual host versions, inputs and results
before claiming hardware support.
