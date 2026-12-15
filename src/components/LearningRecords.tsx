import { useMemo, useState } from 'react'
import type { Card } from '../data/cards'
import type { Understanding } from '../hooks/useStudyState'
import { CardIndexItem } from './CardIndexItem'

type RecordFilter = 'learning' | 'understood' | 'favorites' | 'unseen'

interface LearningRecordsProps {
  cards: Card[]
  favoriteIds: string[]
  understanding: Record<string, Understanding>
  onOpenCard: (cardId: string) => void
  onSearch: () => void
}

const labels: Record<RecordFilter, string> = {
  learning: '还不熟',
  understood: '看懂了',
  favorites: '收藏',
  unseen: '未记录',
}

export function LearningRecords({
  cards,
  favoriteIds,
  understanding,
  onOpenCard,
  onSearch,
}: LearningRecordsProps) {
  const [activeFilter, setActiveFilter] = useState<RecordFilter>('learning')
  const counts = useMemo(
    () => ({
      learning: cards.filter((card) => understanding[card.id] === 'learning').length,
      understood: cards.filter((card) => understanding[card.id] === 'understood').length,
      favorites: cards.filter((card) => favoriteIds.includes(card.id)).length,
      unseen: cards.filter((card) => !understanding[card.id]).length,
    }),
    [cards, favoriteIds, understanding],
  )
  const visibleCards = useMemo(() => {
    if (activeFilter === 'favorites') {
      return cards.filter((card) => favoriteIds.includes(card.id))
    }

    if (activeFilter === 'unseen') {
      return cards.filter((card) => !understanding[card.id])
    }

    return cards.filter((card) => understanding[card.id] === activeFilter)
  }, [activeFilter, cards, favoriteIds, understanding])

  return (
    <section aria-labelledby="records-title" className="browse-view records-view">
      <header className="view-heading records-heading">
        <h2 id="records-title">学习记录</h2>
        <button aria-label="搜索知识卡" className="view-search-button" onClick={onSearch} type="button">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="10.8" cy="10.8" r="5.8" />
            <path d="m15.2 15.2 4 4" />
          </svg>
        </button>
      </header>

      <div className="record-overview">
        {(Object.keys(labels) as RecordFilter[]).map((filter) => (
          <button
            aria-pressed={activeFilter === filter}
            className={activeFilter === filter ? `record-stat ${filter} is-active` : `record-stat ${filter}`}
            key={filter}
            onClick={() => setActiveFilter(filter)}
            type="button"
          >
            <strong>{counts[filter]}</strong>
            <span>{labels[filter]}</span>
          </button>
        ))}
      </div>

      <div className="list-heading">
        <strong>{labels[activeFilter]}</strong>
        <span>{visibleCards.length} 张</span>
      </div>

      {visibleCards.length > 0 ? (
        <ul className="card-index-list">
          {visibleCards.map((card) => (
            <CardIndexItem
              card={card}
              favorite={favoriteIds.includes(card.id)}
              key={card.id}
              status={understanding[card.id]}
              onOpen={onOpenCard}
            />
          ))}
        </ul>
      ) : (
        <div className="records-empty">
          <span aria-hidden="true">○</span>
          <strong>这里还没有卡片</strong>
          <p>只有主动点击学习状态或收藏后，卡片才会出现在相应记录里。</p>
        </div>
      )}
    </section>
  )
}
