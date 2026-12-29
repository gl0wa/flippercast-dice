import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { makeRelease, parse } from '../.sdk/dist/sdk.js';

const write = process.argv[2] === '--write';
assert(process.argv.length === (write ? 3 : 2), 'Usage: node scripts/catalog.mjs [--write]');

const path = 'dice.fcp.json';
const release = await makeRelease(readFileSync(path), path);
const catalog = {
  schemaVersion: '1.0.0',
  id: 'io.github.gl0wa.dice.catalog',
  name: 'Dice Roller Catalogue',
  publisher: release.manifest.author,
  source: release.manifest.source,
  releases: [release],
};

for (const [kind, value] of Object.entries({ catalog, release })) {
  const file = kind + '.json';
  const contents = JSON.stringify(value, null, 2) + '\n';
  parse(kind, Buffer.from(contents));
  if (write) writeFileSync(file, contents);
  assert.equal(readFileSync(file, 'utf8'), contents,
    file + ' is stale. Run node scripts/catalog.mjs --write');
  console.log(file + ' verified');
}
