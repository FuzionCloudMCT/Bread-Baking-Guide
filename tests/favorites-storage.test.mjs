import assert from 'node:assert/strict';
import test from 'node:test';
import { FAVORITES_KEY, MAX_COMMENTS, readComments, writeComments } from '../src/scripts/favorites-storage.ts';

function memoryStorage(initial = null) {
  const values = new Map(initial === null ? [] : [[FAVORITES_KEY, initial]]);
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

const comment = {
  id: 'test-comment-1', name: 'A Baker', bread: 'Sourdough',
  message: 'A crisp crust is my favorite.', createdAt: '2026-12-13T04:00:00.000Z',
};

test('comments persist across separate reads, including plain-text markup and line breaks', () => {
  const storage = memoryStorage();
  assert.deepEqual(readComments(storage), []);
  const saved = [{ ...comment, message: '<img src=x onerror=alert(1)>\nStill plain text.' }];
  writeComments(storage, saved);
  assert.deepEqual(readComments(storage), saved);
  writeComments(storage, []);
  assert.deepEqual(readComments(storage), []);
});

test('malformed, unsupported, or duplicate saved comments are rejected without overwriting data', () => {
  for (const raw of [
    '{broken',
    JSON.stringify({ version: 2, comments: [] }),
    JSON.stringify({ version: 1, comments: [{ ...comment, bread: 'Unknown' }] }),
    JSON.stringify({ version: 1, comments: [{ ...comment, createdAt: 'not-a-date' }] }),
    JSON.stringify({ version: 1, comments: [comment, comment] }),
  ]) {
    const storage = memoryStorage(raw);
    assert.throws(() => readComments(storage));
    assert.equal(storage.getItem(FAVORITES_KEY), raw);
  }
});

test('invalid input and over-capacity comments are not persisted', () => {
  const storage = memoryStorage();
  for (const invalid of [
    { ...comment, name: '   ' },
    { ...comment, message: '  ' },
    { ...comment, message: 'a'.repeat(1001) },
  ]) assert.throws(() => writeComments(storage, [invalid]));
  const full = Array.from({ length: MAX_COMMENTS }, (_, i) => ({ ...comment, id: `comment-${i}` }));
  writeComments(storage, full);
  assert.equal(readComments(storage).length, MAX_COMMENTS);
  assert.throws(() => writeComments(storage, [{ ...comment, id: 'one-too-many' }, ...full]), /Remove one/);
  assert.equal(readComments(storage).length, MAX_COMMENTS);
});

test('storage access and quota failures propagate instead of reporting success', () => {
  const denied = new Error('Storage access denied');
  assert.throws(() => readComments({ getItem() { throw denied; } }), (error) => error === denied);
  const quota = new Error('Quota exceeded');
  assert.throws(() => writeComments({ setItem() { throw quota; } }, [comment]), (error) => error === quota);
});
