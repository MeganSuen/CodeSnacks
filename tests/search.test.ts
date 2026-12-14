import assert from 'node:assert/strict'
import test from 'node:test'
import { cards } from '../src/data/cards/index.ts'
import { normalizeSearchText, searchCards } from '../src/lib/searchCards.ts'

function resultIds(query: string): string[] {
  return searchCards(cards, query).map(({ card }) => card.id)
}

test('normalization treats full-width code symbols like their half-width form', () => {
  assert.equal(normalizeSearchText('｛'), '{')
  assert.equal(normalizeSearchText(' ＤＩＣＴ '), 'dict')
})

test('dict is the highest-ranked result for its title, Chinese term, and brace aliases', () => {
  for (const query of ['dict', '字典', '{', '｛']) {
    assert.equal(resultIds(query)[0], 'dict', query)
  }
})

test('English terms and code symbols find the expected cards', () => {
  assert.equal(resultIds('return')[0], 'return')
  assert.equal(resultIds('try')[0], 'try-except')
  assert.equal(resultIds('[]')[0], 'list')
  assert.equal(resultIds('.')[0], 'attribute-method')
})

test('search reads card body and code without mutating card data', () => {
  const before = JSON.stringify(cards)

  assert.ok(resultIds('自动关闭').includes('with-open'))
  assert.ok(resultIds('display_name').includes('and-or'))
  assert.equal(JSON.stringify(cards), before)
})
