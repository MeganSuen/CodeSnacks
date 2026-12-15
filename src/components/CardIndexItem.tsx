import type { Card } from '../data/cards'
import type { Understanding } from '../hooks/useStudyState'

interface CardIndexItemProps {
  card: Card
  favorite: boolean
  status?: Understanding
  onOpen: (cardId: string) => void
}

const statusLabels: Record<Understanding, string> = {
  understood: '看懂了',
  learning: '还不熟',
}

export function CardIndexItem({ card, favorite, status, onOpen }: CardIndexItemProps) {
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
            <span className={`record-badge ${status ?? 'unseen'}`}>
              {status ? statusLabels[status] : '未记录'}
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
