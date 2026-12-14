import type { Card } from '../data/cards'

export interface CardSearchResult {
  card: Card
  score: number
}

export function normalizeSearchText(value: string): string {
  return value.normalize('NFKC').toLocaleLowerCase('zh-CN').replace(/\s+/g, ' ').trim()
}

function includesQuery(values: string[], query: string): boolean {
  return values.some((value) => normalizeSearchText(value).includes(query))
}

export function searchCards(cards: Card[], rawQuery: string): CardSearchResult[] {
  const query = normalizeSearchText(rawQuery)

  if (!query) return []

  return cards
    .map((card) => {
      const title = normalizeSearchText(card.title)
      const keywords = card.keywords.map(normalizeSearchText)
      const code = normalizeSearchText(card.code)
      const body = [
        card.oneLineExplanation,
        card.realWorldUse,
        ...card.details.flatMap((detail) => [detail.code, detail.meaning]),
      ]

      let score: number | null = null

      if (title === query) score = 0
      else if (keywords.includes(query)) score = 10
      else if (title.startsWith(query)) score = 20
      else if (title.includes(query)) score = 30
      else if (keywords.some((keyword) => keyword.includes(query))) score = 40
      else if (code.includes(query)) score = 50
      else if (includesQuery(body, query)) score = 60

      return score === null ? null : { card, score }
    })
    .filter((result): result is CardSearchResult => result !== null)
    .sort((left, right) => left.score - right.score || left.card.title.localeCompare(right.card.title, 'zh-CN'))
}
