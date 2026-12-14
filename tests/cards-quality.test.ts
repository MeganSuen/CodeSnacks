import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import test from 'node:test'
import { cards, categories } from '../src/data/cards/index.ts'

const privateVocabulary = [
  'govwriter',
  'screen_plan',
  'screen plan',
  'model_response',
  'host_script',
  'source_files',
  'validate_plan',
  'build_prompt',
  'pipeline',
  'validator',
]

test('the open-source library contains 120 complete cards', () => {
  assert.equal(cards.length, 120)
  assert.equal(new Set(cards.map((card) => card.id)).size, cards.length)

  for (const card of cards) {
    assert.match(card.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.ok(categories.includes(card.category))
    assert.ok(card.title.trim())
    assert.ok(card.code.trim())
    assert.ok(card.oneLineExplanation.trim())
    assert.ok(card.realWorldUse.trim())
    assert.ok(card.details.length >= 2)
    assert.ok(card.keywords.length >= 3)
  }
})

test('every category currently shown in the UI contains at least one card', () => {
  for (const category of categories) {
    assert.ok(cards.some((card) => card.category === category), category)
  }
})

test('the 120-card library keeps its reviewed category distribution', () => {
  const expectedCounts = new Map([
    ['基础语法', 16],
    ['字符串', 15],
    ['数据结构', 20],
    ['控制流程', 20],
    ['函数', 18],
    ['错误与文件', 16],
    ['模块与对象', 15],
  ])

  for (const category of categories) {
    assert.equal(
      cards.filter((card) => card.category === category).length,
      expectedCounts.get(category),
      category,
    )
  }
})

test('card content no longer contains private project vocabulary', () => {
  const content = JSON.stringify(cards).toLocaleLowerCase('en-US')

  for (const term of privateVocabulary) {
    assert.equal(content.includes(term), false, term)
  }
})

test('all code examples are valid Python syntax', () => {
  const validation = spawnSync(
    'python3',
    [
      '-c',
      [
        'import ast, json, sys',
        'for card in json.load(sys.stdin):',
        '    ast.parse(card["code"], filename=card["id"])',
      ].join('\n'),
    ],
    {
      encoding: 'utf8',
      input: JSON.stringify(cards.map(({ id, code }) => ({ id, code }))),
    },
  )

  assert.equal(validation.status, 0, validation.stderr)
})
