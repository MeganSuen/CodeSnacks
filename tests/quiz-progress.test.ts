import assert from 'node:assert/strict'
import test from 'node:test'
import {
  createEmptyQuizProgress,
  getQuizCounts,
  getQuizStatus,
  parseStoredQuizProgress,
  QUIZ_STORAGE_KEY,
  recordQuizAnswer,
} from '../src/lib/quizProgress.ts'

test('quiz progress uses a separate versioned localStorage key', () => {
  assert.equal(QUIZ_STORAGE_KEY, 'codesnacks-quiz-v1')
})

test('new cards stay untested until the user answers a quiz question', () => {
  const progress = createEmptyQuizProgress()

  assert.equal(getQuizStatus(progress, 'new-card'), 'untested')
  assert.deepEqual(getQuizCounts(['new-card', 'another-card'], progress), {
    mastered: 0,
    wrong: 0,
    untested: 2,
  })
})

test('a wrong answer is resolved by a later correct answer', () => {
  const wrong = recordQuizAnswer(createEmptyQuizProgress(), 'dict', false, 100)
  const mastered = recordQuizAnswer(wrong, 'dict', true, 200)

  assert.equal(getQuizStatus(wrong, 'dict'), 'wrong')
  assert.equal(getQuizStatus(mastered, 'dict'), 'mastered')
  assert.equal(mastered.byCardId.dict.attempts, 2)
  assert.equal(mastered.byCardId.dict.correctAnswers, 1)
  assert.equal(mastered.byCardId.dict.wrongAnswers, 1)
  assert.equal(mastered.byCardId.dict.updatedAt, 200)
})

test('a later wrong answer moves a mastered card back to the unresolved set', () => {
  const mastered = recordQuizAnswer(createEmptyQuizProgress(), 'return', true, 100)
  const wrongAgain = recordQuizAnswer(mastered, 'return', false, 200)

  assert.equal(getQuizStatus(wrongAgain, 'return'), 'wrong')
})

test('stored quiz progress restores valid card-id records without affecting unknown cards', () => {
  const restored = parseStoredQuizProgress(JSON.stringify({
    byCardId: {
      dict: {
        status: 'mastered',
        attempts: 3,
        correctAnswers: 2,
        wrongAnswers: 1,
        updatedAt: 500,
      },
      broken: { status: 'something-else' },
    },
  }))

  assert.equal(getQuizStatus(restored, 'dict'), 'mastered')
  assert.equal(getQuizStatus(restored, 'new-card'), 'untested')
  assert.equal(restored.byCardId.broken, undefined)
  assert.deepEqual(parseStoredQuizProgress('{not json'), createEmptyQuizProgress())
})
