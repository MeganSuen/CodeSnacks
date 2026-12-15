import { useMemo, useState } from 'react'
import type { Card } from '../data/cards'
import type { Understanding } from '../hooks/useStudyState'
import { searchCards } from '../lib/searchCards'
import { StudyCard } from './StudyCard'

interface SearchPanelProps {
  cards: Card[]
  favoriteIds: string[]
  understanding: Record<string, Understanding>
  onClose: () => void
  onFavorite: (cardId: string) => void
  onStatus: (cardId: string, status: Understanding) => void
}

const emptySearchPrompts = [
  {
    title: 'Cache miss.',
    detail: '搜一下，让记忆重新命中。',
  },
  {
    title: '忘了很正常。',
    detail: '搜索是程序员的第二记忆。',
  },
  {
    title: '>>> recall(query)',
    detail: '输入一个线索，继续运行。',
  },
  {
    title: '先 grep，再猜。',
    detail: '关键词、代码和符号都可以。',
  },
  {
    title: 'Debug 一下记忆。',
    detail: '从一个关键词开始排查。',
  },
  {
    title: '不背语法，随用随查。',
    detail: '这也是程序员的正常工作流。',
  },
] as const

export function SearchPanel({
  cards,
  favoriteIds,
  understanding,
  onClose,
  onFavorite,
  onStatus,
}: SearchPanelProps) {
  const [query, setQuery] = useState('')
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null)
  const [expanded, setExpanded] = useState(true)
  const [emptyPrompt] = useState(
    () => emptySearchPrompts[Math.floor(Math.random() * emptySearchPrompts.length)],
  )
  const results = useMemo(() => searchCards(cards, query), [cards, query])
  const selectedCard = cards.find((card) => card.id === selectedCardId)

  const openCard = (cardId: string) => {
    setSelectedCardId(cardId)
    setExpanded(true)
  }

  return (
    <section aria-label="搜索知识卡" aria-modal="true" className="search-overlay" role="dialog">
      <div className="search-shell">
        <header className="search-header">
          <button
            aria-label={selectedCard ? '返回搜索结果' : '关闭搜索'}
            className="search-back-button"
            onClick={selectedCard ? () => setSelectedCardId(null) : onClose}
            type="button"
          >
            <span aria-hidden="true">←</span>
          </button>
          <strong>{selectedCard ? '知识卡' : '搜索知识卡'}</strong>
          <button className="search-close-button" onClick={onClose} type="button">
            关闭
          </button>
        </header>

        {selectedCard ? (
          <div className="search-card-view" key={selectedCard.id}>
            <StudyCard
              card={selectedCard}
              expanded={expanded}
              favorite={favoriteIds.includes(selectedCard.id)}
              status={understanding[selectedCard.id]}
              onExpand={() => setExpanded((value) => !value)}
              onFavorite={() => onFavorite(selectedCard.id)}
              onStatus={(status) => onStatus(selectedCard.id, status)}
              onPointerDown={() => undefined}
              onPointerUp={() => undefined}
            />
          </div>
        ) : (
          <>
            <label className="search-field">
              <span aria-hidden="true" className="search-field-icon">⌕</span>
              <span className="sr-only">搜索关键词或代码符号</span>
              <input
                autoFocus
                inputMode="search"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="输入 dict、返回值、{ 或 []"
                type="search"
                value={query}
              />
            </label>

            <div aria-live="polite" className="search-results">
              {query.trim() ? (
                results.length > 0 ? (
                  <>
                    <p className="search-count">找到 {results.length} 张相关卡片</p>
                    <ul>
                      {results.map(({ card }) => (
                        <li key={card.id}>
                          <button onClick={() => openCard(card.id)} type="button">
                            <span className="search-result-heading">
                              <strong>{card.title}</strong>
                              <small>{card.category}</small>
                            </span>
                            <code>{card.code.split('\n')[0]}</code>
                            <span>{card.oneLineExplanation}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <div className="search-empty">
                    <strong>没有找到相关卡片</strong>
                    <p>可以换一个英文词、中文说法或代码符号。</p>
                  </div>
                )
              ) : (
                <div className="search-empty">
                  <strong>{emptyPrompt.title}</strong>
                  <p>{emptyPrompt.detail}</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
