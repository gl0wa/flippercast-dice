import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { compatibility, parse, verifyPackage } from '../.sdk/dist/sdk.js';

const bytes = readFileSync('dice.fcp.json');
const release = parse('release', readFileSync('release.json'));
const catalog = parse('catalog', readFileSync('catalog.json'));

test('the catalogue contains exactly the verified Dice Roller release', async () => {
  assert.deepEqual(catalog.releases, [release]);
  assert.equal(release.path, 'dice.fcp.json');
  const app = await verifyPackage(bytes, release);
  assert.equal(app.manifest.id, 'io.github.gl0wa.dice');
  assert.deepEqual(app.manifest.permissions, []);
  assert.deepEqual(app.main, {
    type: 'action', label: 'Roll', action: { type: 'roll', sides: 6, count: 1 },
  });
});

for (const mode of ['local', 'hybrid']) {
  test(mode + ' mode needs no host permissions', () => {
    const host = {
      schemaVersion: '1.0.0', sdk: '1.0.0', runtime: '1.0.0',
      mode, board: 'esp32-s2', permissions: [],
    };
    assert.deepEqual(compatibility(release.manifest, host), []);
  });
}

test('reject modified package bytes and a substituted manifest', async () => {
  const changed = Buffer.from(bytes.toString().replace('"sides": 6', '"sides": 8'));
  await assert.rejects(verifyPackage(changed, release), /SHA-256 mismatch/);
  await assert.rejects(verifyPackage(Buffer.concat([bytes, Buffer.from(' ')]), release), /Size mismatch/);
  const renamed = structuredClone(release);
  renamed.manifest.name = 'Another App';
  await assert.rejects(verifyPackage(bytes, renamed), /Manifest mismatch/);
});
