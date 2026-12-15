import { useMemo, useRef, useState, type PointerEventHandler } from 'react'
import { SearchPanel } from './components/SearchPanel'
import { StudyCard } from './components/StudyCard'
import { cards, categories, type Category } from './data/cards'
import { useStudyState } from './hooks/useStudyState'
import { drawWeightedCard } from './lib/randomSelection'

type CategoryFilter = '全部' | Category

const filters: CategoryFilter[] = ['全部', ...categories]
const swipeThreshold = 52

export default function App() {
  const { progress, setLastCardId, setUnderstanding, toggleFavorite } = useStudyState()
  const initialCardId = cards.some((card) => card.id === progress.lastCardId)
    ? progress.lastCardId!
    : cards[0].id
  const [currentCardId, setCurrentCardId] = useState(initialCardId)
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('全部')
  const [expanded, setExpanded] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const randomBag = useRef<string[]>([])
  const recentRandomIds = useRef<string[]>([])
  const randomPoolKey = useRef('')

  const visibleCards = useMemo(
    () =>
      activeFilter === '全部'
        ? cards
        : cards.filter((card) => card.category === activeFilter),
    [activeFilter],
  )

  const currentIndex = Math.max(
    0,
    visibleCards.findIndex((card) => card.id === currentCardId),
  )
  const currentCard = visibleCards[currentIndex]

  const showCard = (cardId: string) => {
    setCurrentCardId(cardId)
    setLastCardId(cardId)
    setExpanded(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showRelativeCard = (offset: number) => {
    const nextIndex = (currentIndex + offset + visibleCards.length) % visibleCards.length
    showCard(visibleCards[nextIndex].id)
  }

  const showRandomCard = () => {
    const visibleIds = visibleCards.map((card) => card.id)
    const poolKey = visibleIds.join('|')

    if (randomPoolKey.current !== poolKey) {
      randomPoolKey.current = poolKey
      randomBag.current = []
      recentRandomIds.current = []
    }

    const draw = drawWeightedCard({
      bag: randomBag.current,
      cardIds: visibleIds,
      statuses: progress.understanding,
      currentCardId: currentCard.id,
      recentCardIds: recentRandomIds.current,
    })

    if (!draw) return

    randomBag.current = draw.bag
    recentRandomIds.current = draw.recentCardIds
    showCard(draw.cardId)
  }

  const changeFilter = (filter: CategoryFilter) => {
    setActiveFilter(filter)

    if (filter !== '全部' && currentCard.category !== filter) {
      const firstCard = cards.find((card) => card.category === filter)
      if (firstCard) showCard(firstCard.id)
    }
  }

  const handlePointerDown: PointerEventHandler<HTMLElement> = (event) => {
    if (!event.isPrimary) return
    swipeStart.current = { x: event.clientX, y: event.clientY }
  }

  const handlePointerUp: PointerEventHandler<HTMLElement> = (event) => {
    if (!swipeStart.current || !event.isPrimary) return

    const distanceX = event.clientX - swipeStart.current.x
    const distanceY = event.clientY - swipeStart.current.y
    swipeStart.current = null

    if (Math.abs(distanceX) < swipeThreshold || Math.abs(distanceX) <= Math.abs(distanceY)) return

    showRelativeCard(distanceX < 0 ? 1 : -1)
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="brand">
          <img
            alt=""
            aria-hidden="true"
            className="brand-mark"
            height="44"
            src="/icons/icon-192-v3.png"
            width="44"
          />
          <div>
            <h1>CodeSnacks</h1>
            <p>一次一小口，看懂 Python</p>
          </div>
        </div>
        <div className="header-actions">
          <button
            aria-label="搜索知识卡"
            className="search-button"
            onClick={() => setSearchOpen(true)}
            type="button"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="5.8" />
              <path d="m15.2 15.2 4 4" />
            </svg>
          </button>
          <button
            aria-label="随机一张"
            className="random-button"
            onClick={showRandomCard}
            type="button"
          >
            <span aria-hidden="true">✦</span>
            <span className="random-button-label">随机一张</span>
          </button>
        </div>
      </header>

      <nav className="filter-list" aria-label="卡片分类">
        {filters.map((filter) => (
          <button
            aria-pressed={activeFilter === filter}
            className={activeFilter === filter ? 'filter-chip is-active' : 'filter-chip'}
            key={filter}
            onClick={() => changeFilter(filter)}
            type="button"
          >
            {filter}
          </button>
        ))}
      </nav>

      <div className="card-stage" key={currentCard.id}>
        <StudyCard
          card={currentCard}
          expanded={expanded}
          favorite={progress.favoriteIds.includes(currentCard.id)}
          status={progress.understanding[currentCard.id]}
          onExpand={() => setExpanded((value) => !value)}
          onFavorite={() => toggleFavorite(currentCard.id)}
          onStatus={(status) => setUnderstanding(currentCard.id, status)}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        />
      </div>

      <nav className="card-navigation" aria-label="卡片翻页">
        <button onClick={() => showRelativeCard(-1)} type="button">
          <span aria-hidden="true">←</span> 上一张
        </button>
        <span className="card-position" aria-live="polite">
          <strong>{currentIndex + 1}</strong> / {visibleCards.length}
        </span>
        <button onClick={() => showRelativeCard(1)} type="button">
          下一张 <span aria-hidden="true">→</span>
        </button>
      </nav>

      <p className="swipe-hint">也可以左右滑动</p>

      {searchOpen ? (
        <SearchPanel
          cards={cards}
          favoriteIds={progress.favoriteIds}
          understanding={progress.understanding}
          onClose={() => setSearchOpen(false)}
          onFavorite={toggleFavorite}
          onStatus={setUnderstanding}
        />
      ) : null}
    </main>
  )
}

