export type StoredQuizStatus = 'mastered' | 'wrong'
export type QuizStatus = StoredQuizStatus | 'untested'

export interface QuizCardProgress {
  status: StoredQuizStatus
  attempts: number
  correctAnswers: number
  wrongAnswers: number
  updatedAt: number
}

export interface QuizProgress {
  byCardId: Record<string, QuizCardProgress>
}

export const QUIZ_STORAGE_KEY = 'codesnacks-quiz-v1'

export function createEmptyQuizProgress(): QuizProgress {
  return { byCardId: {} }
}

function isStoredQuizStatus(value: unknown): value is StoredQuizStatus {
  return value === 'mastered' || value === 'wrong'
}

function toNonNegativeNumber(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : 0
}

export function parseStoredQuizProgress(stored: string | null): QuizProgress {
  if (!stored) return createEmptyQuizProgress()

  try {
    const parsed = JSON.parse(stored) as { byCardId?: Record<string, Partial<QuizCardProgress>> }
    const entries = Object.entries(parsed.byCardId ?? {}).flatMap(([cardId, value]) => {
      if (!value || !isStoredQuizStatus(value.status)) return []

      return [[
        cardId,
        {
          status: value.status,
          attempts: toNonNegativeNumber(value.attempts),
          correctAnswers: toNonNegativeNumber(value.correctAnswers),
          wrongAnswers: toNonNegativeNumber(value.wrongAnswers),
          updatedAt: toNonNegativeNumber(value.updatedAt),
        },
      ] as const]
    })

    return { byCardId: Object.fromEntries(entries) }
  } catch {
    return createEmptyQuizProgress()
  }
}

export function recordQuizAnswer(
  progress: QuizProgress,
  cardId: string,
  correct: boolean,
  answeredAt = Date.now(),
): QuizProgress {
  const current = progress.byCardId[cardId]

  return {
    byCardId: {
      ...progress.byCardId,
      [cardId]: {
        status: correct ? 'mastered' : 'wrong',
        attempts: (current?.attempts ?? 0) + 1,
        correctAnswers: (current?.correctAnswers ?? 0) + (correct ? 1 : 0),
        wrongAnswers: (current?.wrongAnswers ?? 0) + (correct ? 0 : 1),
        updatedAt: answeredAt,
      },
    },
  }
}

export function getQuizStatus(progress: QuizProgress, cardId: string): QuizStatus {
  return progress.byCardId[cardId]?.status ?? 'untested'
}

export function getQuizCounts(cardIds: string[], progress: QuizProgress) {
  return cardIds.reduce(
    (counts, cardId) => {
      counts[getQuizStatus(progress, cardId)] += 1
      return counts
    },
    { mastered: 0, wrong: 0, untested: 0 },
  )
}
