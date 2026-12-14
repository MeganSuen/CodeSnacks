import type { Understanding } from './studyProgress'

export const RANDOM_WEIGHTS = {
  unselected: 4,
  learning: 5,
  understood: 1,
} as const

type StatusById = Record<string, Understanding | undefined>

function shuffle<T>(items: T[], random: () => number): T[] {
  const shuffled = [...items]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]]
  }

  return shuffled
}

function buildWeightedCoverageOrder(
  cardIds: string[],
  statuses: StatusById,
  random: () => number,
): string[] {
  const remaining = [...cardIds]
  const ordered: string[] = []

  while (remaining.length > 0) {
    const totalWeight = remaining.reduce(
      (total, cardId) => total + getRandomWeight(statuses[cardId]),
      0,
    )
    let target = random() * totalWeight
    let selectedIndex = 0

    for (let index = 0; index < remaining.length; index += 1) {
      target -= getRandomWeight(statuses[remaining[index]])
      if (target < 0) {
        selectedIndex = index
        break
      }
    }

    const [selectedId] = remaining.splice(selectedIndex, 1)
    ordered.push(selectedId)
  }

  return ordered
}

export function getRandomWeight(status?: Understanding): number {
  if (status === 'learning') return RANDOM_WEIGHTS.learning
  if (status === 'understood') return RANDOM_WEIGHTS.understood
  return RANDOM_WEIGHTS.unselected
}

export function buildWeightedBag(
  cardIds: string[],
  statuses: StatusById,
  random: () => number = Math.random,
): string[] {
  const coverage = buildWeightedCoverageOrder(cardIds, statuses, random)
  const extraTickets = cardIds.flatMap((cardId) =>
    Array.from({ length: getRandomWeight(statuses[cardId]) - 1 }, () => cardId),
  )

  return [...coverage, ...shuffle(extraTickets, random)]
}

interface DrawWeightedCardOptions {
  bag: string[]
  cardIds: string[]
  statuses: StatusById
  currentCardId: string
  recentCardIds: string[]
  random?: () => number
}

export interface WeightedCardDraw {
  cardId: string
  bag: string[]
  recentCardIds: string[]
}

export function drawWeightedCard({
  bag,
  cardIds,
  statuses,
  currentCardId,
  recentCardIds,
  random = Math.random,
}: DrawWeightedCardOptions): WeightedCardDraw | null {
  if (cardIds.length < 2) return null

  let availableTickets = bag.filter((cardId) => cardIds.includes(cardId))
  if (availableTickets.length === 0) {
    availableTickets = buildWeightedBag(cardIds, statuses, random)
  }

  let ticketIndex = availableTickets.findIndex(
    (cardId) => cardId !== currentCardId && !recentCardIds.includes(cardId),
  )

  if (ticketIndex < 0) {
    ticketIndex = availableTickets.findIndex((cardId) => cardId !== currentCardId)
  }

  if (ticketIndex < 0) {
    availableTickets = buildWeightedBag(cardIds, statuses, random)
    ticketIndex = availableTickets.findIndex((cardId) => cardId !== currentCardId)
  }

  if (ticketIndex < 0) return null

  const nextBag = [...availableTickets]
  const [cardId] = nextBag.splice(ticketIndex, 1)

  return {
    cardId,
    bag: nextBag,
    recentCardIds: [cardId, ...recentCardIds.filter((id) => id !== cardId)].slice(0, 2),
  }
}
