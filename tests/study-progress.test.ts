import assert from 'node:assert/strict'
import test from 'node:test'
import { parseStoredProgress, STUDY_STORAGE_KEY } from '../src/lib/studyProgress.ts'

test('study progress continues to use the established localStorage key', () => {
  assert.equal(STUDY_STORAGE_KEY, 'codesnacks-progress-v1')
})

test('stored favorites, learning states, and last position are restored by card id', () => {
  const restored = parseStoredProgress(
    JSON.stringify({
      favoriteIds: ['dict', 'try-except'],
      understanding: {
        'variable-assignment': 'understood',
        'try-except': 'learning',
      },
      lastCardId: 'try-except',
    }),
  )

  assert.deepEqual(restored.favoriteIds, ['dict', 'try-except'])
  assert.equal(restored.understanding['variable-assignment'], 'understood')
  assert.equal(restored.understanding['try-except'], 'learning')
  assert.equal(restored.lastCardId, 'try-except')
})

test('empty or unreadable storage creates an empty state', () => {
  const emptyProgress = {
    favoriteIds: [],
    understanding: {},
    lastCardId: null,
  }

  assert.deepEqual(parseStoredProgress(null), emptyProgress)
  assert.deepEqual(parseStoredProgress('{not json'), emptyProgress)
})
