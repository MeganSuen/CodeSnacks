import { useEffect, useState } from 'react'
import {
  parseStoredQuizProgress,
  QUIZ_STORAGE_KEY,
  recordQuizAnswer,
} from '../lib/quizProgress'

function readQuizProgress() {
  return parseStoredQuizProgress(localStorage.getItem(QUIZ_STORAGE_KEY))
}

export function useQuizState() {
  const [quizProgress, setQuizProgress] = useState(readQuizProgress)

  useEffect(() => {
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(quizProgress))
  }, [quizProgress])

  const recordAnswer = (cardId: string, correct: boolean) => {
    setQuizProgress((current) => recordQuizAnswer(current, cardId, correct))
  }

  return { quizProgress, recordAnswer }
}
