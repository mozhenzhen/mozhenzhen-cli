import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

function run(...args) {
  const {status, stderr, error} = spawnSync(process.execPath, [
    '--require', './test/fixtures/offline.cjs', 'bin/mzz.mjs', ...args,
  ], {
    cwd: fileURLToPath(new URL('../', import.meta.url)),
    encoding: 'utf8', timeout: 5000,
    env: { OPENAI_BASE_URL: 'https://relay.invalid', OPENAI_API_KEY: 'offline-fixture-only' },
  });
  assert.ifError(error);
  assert.doesNotMatch(stderr, /offline-fixture-only/);
  return {status, stderr};
}

const compare = ['compare', '--url-a', 'https://a.invalid', '--key-a', 'fixture-a',
  '--url-b', 'https://b.invalid', '--key-b', 'fixture-b', '--model', 'example'];

test('non-interactive runs without consent never send a request, even for discovery', () => {
  for (const args of [['verify', '--from-env'], ['verify', '--from-env', '--model', 'example'], compare,
    ['verify', '--from-env', '--model', 'example', '--yes=false']]) {
    const {status, stderr} = run(...args);
    assert.equal(status, 1);
    assert.doesNotMatch(stderr, /REQUEST/);
    assert.match(stderr, /--yes/);
  }
});

test('billing notice precedes every authorized run and identifies both comparison targets', () => {
  for (const args of [['verify', '--from-env', '--model', 'example', '--full', '--extended-context'], compare]) {
    const {status, stderr} = run(...args, '--yes');
    assert.equal(status, 0);
    const preview = stderr.split('REQUEST')[0];
    assert.match(preview, /charge/i);
    assert.equal(stderr.match(/REQUEST verification-jobs$/gm)?.length, args === compare ? 2 : 1);
    if (args === compare) {
      assert.match(preview, /a\.invalid/);
      assert.match(preview, /b\.invalid/);
    } else {
      assert.match(preview, /extended context/i);
    }
  }
});

test('explicit discovery consent lists models without starting a billable verification', () => {
  const {status, stderr} = run('verify', '--from-env', '--yes', '--site', 'https://service.invalid');
  assert.equal(status, 1);
  assert.match(stderr, /model lookup to https:\/\/service\.invalid/);
  assert.match(stderr, /Model lookup sends your key/);
  assert.match(stderr, /REQUEST verification-models/);
  assert.doesNotMatch(stderr, /REQUEST verification-jobs/);
});
