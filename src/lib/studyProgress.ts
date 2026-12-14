export type Understanding = 'understood' | 'learning'

export interface StudyProgress {
  favoriteIds: string[]
  understanding: Record<string, Understanding>
  lastCardId: string | null
}

export const STUDY_STORAGE_KEY = 'codesnacks-progress-v1'

export function createEmptyProgress(): StudyProgress {
  return {
    favoriteIds: [],
    understanding: {},
    lastCardId: null,
  }
}

export function parseStoredProgress(stored: string | null): StudyProgress {
  if (!stored) return createEmptyProgress()

  try {
    const parsed = JSON.parse(stored) as Partial<StudyProgress>

    return {
      favoriteIds: Array.isArray(parsed.favoriteIds) ? parsed.favoriteIds : [],
      understanding:
        parsed.understanding && typeof parsed.understanding === 'object'
          ? parsed.understanding
          : {},
      lastCardId: typeof parsed.lastCardId === 'string' ? parsed.lastCardId : null,
    }
  } catch {
    return createEmptyProgress()
  }
}
