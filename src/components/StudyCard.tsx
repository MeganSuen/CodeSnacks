import type { PointerEventHandler } from 'react'
import type { Card } from '../data/cards'
import type { Understanding } from '../hooks/useStudyState'
import { CodeBlock } from './CodeBlock'

interface StudyCardProps {
  card: Card
  expanded: boolean
  favorite: boolean
  status?: Understanding
  onExpand: () => void
  onFavorite: () => void
  onStatus: (status: Understanding) => void
  onPointerDown: PointerEventHandler<HTMLElement>
  onPointerUp: PointerEventHandler<HTMLElement>
}

export function StudyCard({
  card,
  expanded,
  favorite,
  status,
  onExpand,
  onFavorite,
  onStatus,
  onPointerDown,
  onPointerUp,
}: StudyCardProps) {
  return (
    <article
      className="study-card"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div className="card-heading">
        <div>
          <span className="category-label">{card.category}</span>
          <h2>{card.title}</h2>
        </div>
        <button
          aria-label={favorite ? '取消收藏' : '收藏这张卡'}
          aria-pressed={favorite}
          className={`icon-button favorite-button${favorite ? ' is-active' : ''}`}
          onClick={onFavorite}
          type="button"
        >
          <span aria-hidden="true">{favorite ? '★' : '☆'}</span>
        </button>
      </div>

      <CodeBlock code={card.code} />

      <p className="one-line">{card.oneLineExplanation}</p>

      <button
        aria-expanded={expanded}
        className="expand-button"
        onClick={onExpand}
        type="button"
      >
        <span>{expanded ? '先看到这里' : '看懂这段代码'}</span>
        <span aria-hidden="true" className={expanded ? 'chevron is-open' : 'chevron'}>
          ↓
        </span>
      </button>

      {expanded ? (
        <div className="explanation">
          <section aria-labelledby={`details-${card.id}`}>
            <h3 id={`details-${card.id}`}>这几行怎么读</h3>
            <dl className="detail-list">
              {card.details.map((detail) => (
                <div className="detail-item" key={`${card.id}-${detail.code}`}>
                  <dt><code>{detail.code || '缩进'}</code></dt>
                  <dd>{detail.meaning}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="project-example" aria-labelledby={`project-${card.id}`}>
            <h3 id={`project-${card.id}`}>实际代码里会怎么用？</h3>
            <p>{card.realWorldUse}</p>
          </section>
        </div>
      ) : null}

      <div className="status-group" aria-label="这张卡的熟悉程度">
        <button
          aria-pressed={status === 'understood'}
          className={status === 'understood' ? 'status-button understood is-active' : 'status-button understood'}
          onClick={() => onStatus('understood')}
          type="button"
        >
          <span aria-hidden="true" className="status-symbol">✓</span>
          看懂了
        </button>
        <button
          aria-pressed={status === 'learning'}
          className={status === 'learning' ? 'status-button learning is-active' : 'status-button learning'}
          onClick={() => onStatus('learning')}
          type="button"
        >
          <svg aria-hidden="true" className="status-icon" viewBox="0 0 24 24">
            <path d="M4.5 8h15l-1 11h-13l-1-11Z" />
            <path d="M3.5 5h17v3h-17z" />
            <path d="M9 12h6" />
          </svg>
          还不熟
        </button>
      </div>
    </article>
  )
}
