import assert from 'node:assert/strict'
import test from 'node:test'
import { cards } from '../src/data/cards/index.ts'
import { createQuizQuestion, createQuizSession } from '../src/lib/quizQuestions.ts'

test('a generated question has one correct choice and unique distractors', () => {
  const target = cards[0]
  const question = createQuizQuestion(cards, target, 'code-to-meaning', () => 0.42)

  assert.equal(question.cardId, target.id)
  assert.equal(question.choices.length, 3)
  assert.equal(new Set(question.choices.map((choice) => choice.text)).size, 3)
  assert.equal(
    question.choices.filter((choice) => choice.id === question.correctChoiceId).length,
    1,
  )
})

test('reverse questions use existing card details instead of inventing content', () => {
  const target = cards[1]
  const question = createQuizQuestion(cards, target, 'meaning-to-code', () => 0.24)

  assert.equal(question.stem, target.details[0]?.meaning ?? target.oneLineExplanation)
  assert.equal(
    question.choices.find((choice) => choice.id === target.id)?.text,
    target.details[0]?.code || target.code.split('\n')[0],
  )
})

test('a five-question session does not repeat cards and mixes both question directions', () => {
  const session = createQuizSession(cards, cards, 5, () => 0.37)

  assert.equal(session.length, 5)
  assert.equal(new Set(session.map((question) => question.cardId)).size, 5)
  assert.deepEqual(session.map((question) => question.kind), [
    'code-to-meaning',
    'meaning-to-code',
    'code-to-meaning',
    'meaning-to-code',
    'code-to-meaning',
  ])
})

test('new cards automatically join sessions because the pool is derived from card data', () => {
  const newCard = cards.at(-1)!
  const session = createQuizSession(cards, [newCard], 5, () => 0.5)

  assert.equal(session.length, 1)
  assert.equal(session[0].cardId, newCard.id)
})
