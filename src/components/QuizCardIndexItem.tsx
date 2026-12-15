import type { Card } from '../data/cards'
import type { QuizStatus } from '../lib/quizProgress'

interface QuizCardIndexItemProps {
  card: Card
  favorite: boolean
  quizStatus: QuizStatus
  onOpen: (cardId: string) => void
}

const quizLabels: Record<QuizStatus, string> = {
  mastered: '已掌握',
  wrong: '待修复',
  untested: '待测试',
}

export function QuizCardIndexItem({
  card,
  favorite,
  quizStatus,
  onOpen,
}: QuizCardIndexItemProps) {
  return (
    <li>
      <button className="card-index-item" onClick={() => onOpen(card.id)} type="button">
        <span className="card-index-topline">
          <span>
            <small>{card.category}</small>
            <strong>{card.title}</strong>
          </span>
          <span className="card-index-badges">
            {favorite ? <span className="favorite-badge">★ 收藏</span> : null}
            <span className={`quiz-record-badge ${quizStatus}`}>
              {quizLabels[quizStatus]}
            </span>
          </span>
        </span>
        <code>{card.code.split('\n')[0]}</code>
        <span className="card-index-summary">{card.oneLineExplanation}</span>
        <span aria-hidden="true" className="card-index-arrow">→</span>
      </button>
    </li>
  )
}
