import { useMemo, useState } from 'react'
import { categories, type Card, type Category } from '../data/cards'
import type { Understanding } from '../hooks/useStudyState'
import { CardIndexItem } from './CardIndexItem'

type LibraryFilter = '全部' | Category

interface CardLibraryProps {
  cards: Card[]
  favoriteIds: string[]
  understanding: Record<string, Understanding>
  onOpenCard: (cardId: string) => void
  onSearch: () => void
}

const filters: LibraryFilter[] = ['全部', ...categories]

export function CardLibrary({
  cards,
  favoriteIds,
  understanding,
  onOpenCard,
  onSearch,
}: CardLibraryProps) {
  const [activeFilter, setActiveFilter] = useState<LibraryFilter>('全部')
  const visibleCards = useMemo(
    () =>
      activeFilter === '全部'
        ? cards
        : cards.filter((card) => card.category === activeFilter),
    [activeFilter, cards],
  )

  return (
    <section aria-labelledby="library-title" className="browse-view">
      <header className="view-heading">
        <h2 id="library-title">卡片库</h2>
        <button aria-label="搜索知识卡" className="view-search-button" onClick={onSearch} type="button">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="10.8" cy="10.8" r="5.8" />
            <path d="m15.2 15.2 4 4" />
          </svg>
        </button>
      </header>

      <nav aria-label="卡片库分类" className="library-filter-list">
        {filters.map((filter) => (
          <button
            aria-pressed={activeFilter === filter}
            className={activeFilter === filter ? 'is-active' : undefined}
            key={filter}
            onClick={() => setActiveFilter(filter)}
            type="button"
          >
            {filter}
          </button>
        ))}
      </nav>

      <div className="list-heading">
        <strong>{activeFilter}</strong>
        <span>{visibleCards.length} 张</span>
      </div>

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
    </section>
  )
}
