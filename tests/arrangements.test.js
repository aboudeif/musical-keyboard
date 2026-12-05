import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arrangements = JSON.parse(readFileSync(join(root, 'ARRANGEMENTS.json'), 'utf-8'));

test('ARRANGEMENTS.json has exactly 30 styles numbered 1-30', () => {
  assert.equal(Array.isArray(arrangements), true);
  assert.equal(arrangements.length, 30);
  arrangements.forEach((entry, i) => {
    const n = entry.number ?? entry.id ?? i + 1;
    assert.equal(n, i + 1, `entry ${i} should be number ${i + 1}`);
  });
});

test('every style has names, a BPM in the UI tempo range, and 4 tracks', () => {
  for (const entry of arrangements) {
    assert.equal(typeof entry.name_ar, 'string');
    assert.ok(entry.name_ar.length > 0);
    assert.equal(typeof entry.name_en, 'string');
    assert.ok(entry.name_en.length > 0);
    assert.equal(typeof entry.bpm, 'number');
    assert.ok(entry.bpm >= 60 && entry.bpm <= 190, `${entry.name_en} BPM ${entry.bpm} outside 60-190`);
    assert.equal(Array.isArray(entry.tracks), true);
    assert.equal(entry.tracks.length, 4, `${entry.name_en} should have 4 tracks`);
    for (const track of entry.tracks) {
      assert.ok(track, `${entry.name_en} has an empty track`);
    }
  }
});

test('every style has a matching MIDI file in public/rhythms', () => {
  for (const entry of arrangements) {
    const n = entry.number ?? entry.id ?? arrangements.indexOf(entry) + 1;
    const midi = typeof entry.midi === 'string' ? entry.midi : `${String(n).padStart(2, '0')}.mid`;
    assert.ok(existsSync(join(root, 'public', 'rhythms', midi)), `missing MIDI file ${midi} for ${entry.name_en}`);
  }
});
