import type { Card } from '../data/cards'

export type QuizQuestionKind = 'code-to-meaning' | 'meaning-to-code'

export interface QuizChoice {
  id: string
  text: string
}

export interface QuizQuestion {
  cardId: string
  category: Card['category']
  kind: QuizQuestionKind
  prompt: string
  stem: string
  choices: QuizChoice[]
  correctChoiceId: string
  explanation: string
  detail: string
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const result = [...items]

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }

  return result
}

function choiceText(card: Card, kind: QuizQuestionKind): string {
  if (kind === 'code-to-meaning') return card.oneLineExplanation
  return card.details[0]?.code || card.code.split('\n')[0]
}

function uniqueCandidates(cards: Card[], target: Card, kind: QuizQuestionKind): Card[] {
  const ordered = [
    ...cards.filter((card) => card.id !== target.id && card.category === target.category),
    ...cards.filter((card) => card.id !== target.id && card.category !== target.category),
  ]
  const seen = new Set([choiceText(target, kind)])

  return ordered.filter((card) => {
    const text = choiceText(card, kind)
    if (!text || seen.has(text)) return false
    seen.add(text)
    return true
  })
}

export function createQuizQuestion(
  cards: Card[],
  target: Card,
  kind: QuizQuestionKind,
  random: () => number = Math.random,
): QuizQuestion {
  const distractors = shuffled(uniqueCandidates(cards, target, kind), random).slice(0, 2)
  const choiceCards = shuffled([target, ...distractors], random)
  const firstDetail = target.details[0]

  return {
    cardId: target.id,
    category: target.category,
    kind,
    prompt: kind === 'code-to-meaning' ? '这段代码最接近哪个意思？' : '哪段代码最符合这个意思？',
    stem:
      kind === 'code-to-meaning'
        ? target.code
        : firstDetail?.meaning || target.oneLineExplanation,
    choices: choiceCards.map((card) => ({ id: card.id, text: choiceText(card, kind) })),
    correctChoiceId: target.id,
    explanation: target.oneLineExplanation,
    detail: firstDetail?.meaning ?? target.realWorldUse,
  }
}

export function createQuizSession(
  allCards: Card[],
  pool: Card[],
  count = 5,
  random: () => number = Math.random,
): QuizQuestion[] {
  return shuffled(pool, random)
    .slice(0, Math.min(count, pool.length))
    .map((card, index) =>
      createQuizQuestion(
        allCards,
        card,
        index % 2 === 0 ? 'code-to-meaning' : 'meaning-to-code',
        random,
      ),
    )
}
