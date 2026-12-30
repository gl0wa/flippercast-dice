# Dice Roller

Press **OK** (select or Enter) in a compatible [FlipperCast](https://github.com/gl0wa/flippercast)
host to roll one six-sided die. Press again to reroll. The host performs the
roll. The app is a single declarative JSON file with no scripts, external
assets, permissions, telemetry or backend.

## Add a second catalogue

Keep your existing catalogue and add this independent source in a host that
supports custom catalogues.

```text
https://gl0wa.github.io/flippercast-dice/catalog.json
```

Check the publisher (`gl0wa`) and app ID (`io.github.gl0wa.dice`) before
installing. The [catalogue](https://gl0wa.github.io/flippercast-dice/)
also links to the [package](https://gl0wa.github.io/flippercast-dice/dice.fcp.json)
and its [release metadata](https://gl0wa.github.io/flippercast-dice/release.json).
For offline verification, save all three JSON files together without reformatting.

The manifest targets SDK and runtime `^1.0.0` in local and hybrid mode.
Local use needs no network after installation. Hybrid hosts use proprietary
Google Cast services. This example is experimental. SDK validation covers the
package and host requirements. Physical input, casting and device support
remain unverified.

## Reproduce the checks

Use Git, npm and Node.js 24.24.0 (see [.node-version](.node-version)).
Run from the repository root. The first command downloads and builds the
[pinned public SDK](https://github.com/gl0wa/flippercast-sdk/tree/e9b390d730b293a6a51ec455b77d7724843baa74)
with its lockfile. The remaining commands work offline.

```sh
sh scripts/setup-sdk.sh
node scripts/catalog.mjs
node --test scripts/catalog.test.mjs
node .sdk/bin/flippercast.js verify catalog.json
```

See the [author guide](AUTHORING.md) to change the die, publish a separate
catalogue and check the deployed bytes.

[MIT license](LICENSE) · [SDK contract](https://github.com/gl0wa/flippercast-sdk/blob/e9b390d730b293a6a51ec455b77d7724843baa74/CONTRACT.md)

## Phone import

Save the [catalogue QR image](catalog-qr.png) or enter `https://gl0wa.github.io/flippercast-dice/catalog.json` manually. The QR contains only the public index URL. In the paired phone companion choose **Catalogues → + Add** and decode the image locally. Compare the address and publisher before enabling web import. For a disconnected network transfer the actual index and packages by file.

Forks should replace the QR image and printed URL together. Encode the new index URL as a plain QR Code with error correction level M, four quiet modules and a white background. This image was generated offline with ZXing Core 3.5.4. No generator script or hosted QR service runs on a device.
