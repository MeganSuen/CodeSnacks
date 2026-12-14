import { useEffect, useState } from 'react'
import {
  parseStoredProgress,
  STUDY_STORAGE_KEY,
  type StudyProgress,
  type Understanding,
} from '../lib/studyProgress'

export type { Understanding } from '../lib/studyProgress'

function readProgress(): StudyProgress {
  return parseStoredProgress(localStorage.getItem(STUDY_STORAGE_KEY))
}

export function useStudyState() {
  const [progress, setProgress] = useState<StudyProgress>(readProgress)

  useEffect(() => {
    localStorage.setItem(STUDY_STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const toggleFavorite = (cardId: string) => {
    setProgress((current) => ({
      ...current,
      favoriteIds: current.favoriteIds.includes(cardId)
        ? current.favoriteIds.filter((id) => id !== cardId)
        : [...current.favoriteIds, cardId],
    }))
  }

  const setUnderstanding = (cardId: string, status: Understanding) => {
    setProgress((current) => {
      const nextUnderstanding = { ...current.understanding }

      if (nextUnderstanding[cardId] === status) {
        delete nextUnderstanding[cardId]
      } else {
        nextUnderstanding[cardId] = status
      }

      return { ...current, understanding: nextUnderstanding }
    })
  }

  const setLastCardId = (cardId: string) => {
    setProgress((current) => ({ ...current, lastCardId: cardId }))
  }

  return {
    progress,
    setLastCardId,
    setUnderstanding,
    toggleFavorite,
  }
}

