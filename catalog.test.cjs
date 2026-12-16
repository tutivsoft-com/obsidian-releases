const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const test = require('node:test');

const read = file => readFileSync(file, 'utf8');

test('all root JSON files parse', () => {
  for (const file of readdirSync('.').filter(name => name.endsWith('.json'))) {
    assert.doesNotThrow(() => JSON.parse(read(file)), file);
  }
});

for (const [file, key, fields] of [
  ['community-plugins.json', 'id', ['id', 'description']],
  ['community-css-themes.json', 'name', ['screenshot']],
]) {
  test(file, () => {
    const entries = JSON.parse(read(file));
    assert.ok(Array.isArray(entries) && entries.length > 0);
    const seen = new Set();
    for (const [index, entry] of entries.entries()) {
      const label = file + ' entry ' + (index + 1);
      for (const field of ['name', 'author', 'repo', ...fields]) {
        assert.ok(typeof entry[field] === 'string' && entry[field].trim(), label + ' missing ' + field);
      }
      assert.match(entry.repo, /^[\w.-]+\/[\w.-]+$/, label);
      assert.ok(!seen.has(entry[key]), label + ' duplicate ' + key);
      seen.add(entry[key]);
      if (key === 'name') {
        assert.ok(Array.isArray(entry.modes) && entry.modes.length, label);
        assert.ok(entry.modes.every(mode => ['light', 'dark'].includes(mode)), label);
        assert.equal(new Set(entry.modes).size, entry.modes.length, label);
        if ('publish' in entry) assert.equal(typeof entry.publish, 'boolean', label);
      }
    }
  });
}

test('submission instructions link to the tracked catalogs', () => {
  const guide = read('README.md');
  for (const file of ['community-plugins.json', 'community-css-themes.json']) {
    assert.ok(guide.includes('[' + file + '](' + file + ')'), file);
    assert.ok(read(file).length);
  }
});

test('stable and beta download filenames match their declared versions', () => {
  const stable = JSON.parse(read('desktop-releases.json'));
  for (const channel of [stable, stable.beta]) {
    const url = new URL(channel.downloadUrl);
    assert.equal(url.protocol, 'https:');
    assert.equal(url.pathname.split('/').pop(), 'obsidian-' + channel.latestVersion + '.asar.gz');
  }
});
