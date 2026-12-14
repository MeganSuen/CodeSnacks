import assert from 'node:assert/strict'
import test from 'node:test'
import {
  buildWeightedBag,
  drawWeightedCard,
  getRandomWeight,
  RANDOM_WEIGHTS,
} from '../src/lib/randomSelection.ts'

test('unselected and learning cards have more tickets than understood cards', () => {
  assert.equal(getRandomWeight(), RANDOM_WEIGHTS.unselected)
  assert.equal(getRandomWeight('learning'), RANDOM_WEIGHTS.learning)
  assert.equal(getRandomWeight('understood'), RANDOM_WEIGHTS.understood)
  assert.ok(RANDOM_WEIGHTS.learning > RANDOM_WEIGHTS.understood)
  assert.ok(RANDOM_WEIGHTS.unselected > RANDOM_WEIGHTS.understood)
})

test('the finite bag preserves weights and gives every card an early coverage ticket', () => {
  const ids = ['new-card', 'learning-card', 'understood-card']
  const bag = buildWeightedBag(
    ids,
    {
      'learning-card': 'learning',
      'understood-card': 'understood',
    },
    () => 0.42,
  )

  const count = (id: string) => bag.filter((cardId) => cardId === id).length

  assert.equal(count('new-card'), RANDOM_WEIGHTS.unselected)
  assert.equal(count('learning-card'), RANDOM_WEIGHTS.learning)
  assert.equal(count('understood-card'), RANDOM_WEIGHTS.understood)
  assert.equal(new Set(bag.slice(0, ids.length)).size, ids.length)
})

test('a draw avoids the current and two recent random cards when another choice exists', () => {
  const draw = drawWeightedCard({
    bag: ['current', 'recent-one', 'recent-two', 'next'],
    cardIds: ['current', 'recent-one', 'recent-two', 'next'],
    statuses: {},
    currentCardId: 'current',
    recentCardIds: ['recent-one', 'recent-two'],
    random: () => 0.5,
  })

  assert.equal(draw?.cardId, 'next')
  assert.deepEqual(draw?.recentCardIds, ['next', 'recent-one'])
})
