import { useMemo, useState, type CSSProperties } from 'react'
import type { Card } from '../data/cards'
import type { Understanding } from '../hooks/useStudyState'
import { useQuizState } from '../hooks/useQuizState'
import { createQuizSession, type QuizQuestion } from '../lib/quizQuestions'
import {
  getQuizCounts,
  getQuizStatus,
  type QuizStatus,
} from '../lib/quizProgress'
import { CodeBlock } from './CodeBlock'
import { QuizCardIndexItem } from './QuizCardIndexItem'

type QuizScope = 'all' | 'understood' | 'learning'
type QuizView = 'home' | 'quiz' | 'summary' | 'list'

interface SelfTestProps {
  cards: Card[]
  favoriteIds: string[]
  understanding: Record<string, Understanding>
  onOpenCard: (cardId: string) => void
  onSearch: () => void
}

const scopeLabels: Record<QuizScope, string> = {
  all: '全库随机',
  understood: '看懂了',
  learning: '还不熟',
}

const listLabels: Record<QuizStatus, string> = {
  mastered: '已掌握',
  wrong: '错题集',
  untested: '待测试',
}

function SearchButton({ onSearch }: { onSearch: () => void }) {
  return (
    <button aria-label="搜索知识卡" className="view-search-button" onClick={onSearch} type="button">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="10.8" cy="10.8" r="5.8" />
        <path d="m15.2 15.2 4 4" />
      </svg>
    </button>
  )
}

export function SelfTest({
  cards,
  favoriteIds,
  understanding,
  onOpenCard,
  onSearch,
}: SelfTestProps) {
  const { quizProgress, recordAnswer } = useQuizState()
  const [view, setView] = useState<QuizView>('home')
  const [scope, setScope] = useState<QuizScope>('all')
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null)
  const [results, setResults] = useState<boolean[]>([])
  const [listStatus, setListStatus] = useState<QuizStatus>('mastered')

  const cardIds = useMemo(() => cards.map((card) => card.id), [cards])
  const quizCounts = useMemo(
    () => getQuizCounts(cardIds, quizProgress),
    [cardIds, quizProgress],
  )
  const scopeCounts = useMemo(
    () => ({
      all: cards.length,
      understood: cards.filter((card) => understanding[card.id] === 'understood').length,
      learning: cards.filter((card) => understanding[card.id] === 'learning').length,
    }),
    [cards, understanding],
  )
  const visibleListCards = useMemo(
    () => cards.filter((card) => getQuizStatus(quizProgress, card.id) === listStatus),
    [cards, listStatus, quizProgress],
  )

  const total = Math.max(cards.length, 1)
  const masteredEnd = (quizCounts.mastered / total) * 360
  const wrongEnd = masteredEnd + (quizCounts.wrong / total) * 360
  const ringStyle = {
    background: `conic-gradient(var(--accent) 0deg ${masteredEnd}deg, var(--quiz-green) ${masteredEnd}deg ${wrongEnd}deg, #f2e8cd ${wrongEnd}deg 360deg)`,
  } as CSSProperties

  const poolForScope = (nextScope: QuizScope) => {
    if (nextScope === 'all') return cards
    const expected = nextScope === 'understood' ? 'understood' : 'learning'
    return cards.filter((card) => understanding[card.id] === expected)
  }

  const startQuiz = (nextScope = scope) => {
    const nextQuestions = createQuizSession(cards, poolForScope(nextScope))
    if (nextQuestions.length === 0) return

    setScope(nextScope)
    setQuestions(nextQuestions)
    setQuestionIndex(0)
    setSelectedChoiceId(null)
    setResults([])
    setView('quiz')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const openList = (status: QuizStatus) => {
    setListStatus(status)
    setView('list')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const currentQuestion = questions[questionIndex]
  const answered = selectedChoiceId !== null
  const currentCorrect = answered && selectedChoiceId === currentQuestion?.correctChoiceId

  const chooseAnswer = (choiceId: string) => {
    if (!currentQuestion || answered) return
    const correct = choiceId === currentQuestion.correctChoiceId
    setSelectedChoiceId(choiceId)
    setResults((current) => [...current, correct])
    recordAnswer(currentQuestion.cardId, correct)
  }

  const continueQuiz = () => {
    if (questionIndex >= questions.length - 1) {
      setView('summary')
    } else {
      setQuestionIndex((current) => current + 1)
      setSelectedChoiceId(null)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (view === 'quiz' && currentQuestion) {
    return (
      <section aria-labelledby="quiz-question-title" className="quiz-view quiz-session-view">
        <header className="quiz-session-header">
          <button aria-label="退出本轮自测" className="quiz-exit-button" onClick={() => setView('home')} type="button">
            <span aria-hidden="true">×</span>
          </button>
          <strong>第 {questionIndex + 1} / {questions.length} 题</strong>
          <span aria-hidden="true" />
        </header>

        <div aria-label="本轮答题进度" className="quiz-round-progress">
          {questions.map((question, index) => {
            const result = results[index]
            const className = result === undefined ? '' : result ? 'correct' : 'wrong'
            return <span className={className} key={question.cardId} />
          })}
        </div>

        <article className="quiz-question-card">
          <small>{currentQuestion.category}</small>
          <h2 id="quiz-question-title">{currentQuestion.prompt}</h2>
          {currentQuestion.kind === 'code-to-meaning' ? (
            <CodeBlock code={currentQuestion.stem} />
          ) : (
            <p className="quiz-meaning-stem">{currentQuestion.stem}</p>
          )}
        </article>

        <div className="quiz-choices">
          {currentQuestion.choices.map((choice) => {
            const isCorrectChoice = choice.id === currentQuestion.correctChoiceId
            const isSelectedWrong = answered && choice.id === selectedChoiceId && !isCorrectChoice
            const className = answered && isCorrectChoice
              ? 'quiz-choice correct'
              : isSelectedWrong
                ? 'quiz-choice wrong'
                : 'quiz-choice'

            return (
              <button
                aria-pressed={choice.id === selectedChoiceId}
                className={className}
                disabled={answered}
                key={choice.id}
                onClick={() => chooseAnswer(choice.id)}
                type="button"
              >
                {currentQuestion.kind === 'meaning-to-code' ? (
                  <code>{choice.text}</code>
                ) : (
                  <span>{choice.text}</span>
                )}
                {answered && isCorrectChoice ? <b aria-hidden="true">✓</b> : null}
                {isSelectedWrong ? <b aria-hidden="true">×</b> : null}
              </button>
            )
          })}
        </div>

        {answered ? (
          <div aria-live="polite" className={currentCorrect ? 'quiz-feedback correct' : 'quiz-feedback wrong'}>
            <strong>{currentCorrect ? '答对了' : '已收进错题集'}</strong>
            <p>{currentQuestion.explanation}</p>
            <span>{currentQuestion.detail}</span>
          </div>
        ) : null}

        {answered ? (
          <button className="quiz-primary-button" onClick={continueQuiz} type="button">
            {questionIndex === questions.length - 1 ? '查看本轮结果' : '下一题'}
          </button>
        ) : null}
      </section>
    )
  }

  if (view === 'summary') {
    const correctCount = results.filter(Boolean).length

    return (
      <section aria-labelledby="quiz-summary-title" className="quiz-view quiz-summary-view">
        <header className="view-heading">
          <h2 id="quiz-summary-title">本轮完成</h2>
          <SearchButton onSearch={onSearch} />
        </header>
        <div className="quiz-summary-card">
          <div className="quiz-summary-score">
            <strong>{correctCount}</strong>
            <span>/ {questions.length}</span>
          </div>
          <div className="quiz-summary-breakdown">
            <span><b>{correctCount}</b> 答对</span>
            <span className="wrong"><b>{questions.length - correctCount}</b> 待复习</span>
          </div>
        </div>
        <button className="quiz-primary-button" onClick={() => startQuiz()} type="button">再来一轮</button>
        <button className="quiz-secondary-button" onClick={() => openList('wrong')} type="button">查看错题集</button>
        <button className="quiz-text-button" onClick={() => setView('home')} type="button">返回自测首页</button>
      </section>
    )
  }

  if (view === 'list') {
    return (
      <section aria-labelledby="quiz-list-title" className="browse-view quiz-list-view">
        <header className="quiz-list-header">
          <button aria-label="返回自测首页" className="quiz-back-button" onClick={() => setView('home')} type="button">←</button>
          <h2 id="quiz-list-title">{listLabels[listStatus]}</h2>
          <SearchButton onSearch={onSearch} />
        </header>

        <div className="quiz-status-tabs">
          {(Object.keys(listLabels) as QuizStatus[]).map((status) => (
            <button
              aria-pressed={listStatus === status}
              className={listStatus === status ? `${status} is-active` : status}
              key={status}
              onClick={() => setListStatus(status)}
              type="button"
            >
              <strong>{quizCounts[status]}</strong>
              <span>{listLabels[status]}</span>
            </button>
          ))}
        </div>

        <div className="list-heading">
          <strong>{listLabels[listStatus]}</strong>
          <span>{visibleListCards.length} 张</span>
        </div>

        {visibleListCards.length > 0 ? (
          <ul className="card-index-list">
            {visibleListCards.map((card) => (
              <QuizCardIndexItem
                card={card}
                favorite={favoriteIds.includes(card.id)}
                key={card.id}
                quizStatus={listStatus}
                onOpen={onOpenCard}
              />
            ))}
          </ul>
        ) : (
          <div className="records-empty">
            <span aria-hidden="true">○</span>
            <strong>这里还没有卡片</strong>
          </div>
        )}
      </section>
    )
  }

  const sessionSize = Math.min(5, scopeCounts[scope])

  return (
    <section aria-labelledby="self-test-title" className="browse-view quiz-home-view">
      <header className="view-heading">
        <h2 id="self-test-title">自测</h2>
        <SearchButton onSearch={onSearch} />
      </header>

      <div className="quiz-progress-panel">
        <div aria-label={`已掌握 ${quizCounts.mastered} / ${cards.length} 张`} className="quiz-progress-ring" style={ringStyle}>
          <span><strong>{quizCounts.mastered}</strong>/ {cards.length}</span>
        </div>
        <div className="quiz-progress-stats">
          {(Object.keys(listLabels) as QuizStatus[]).map((status) => (
            <button className={status} key={status} onClick={() => openList(status)} type="button">
              <span>{listLabels[status]}</span>
              <strong>{quizCounts[status]}</strong>
            </button>
          ))}
        </div>
      </div>

      <div className="list-heading quiz-scope-heading">
        <strong>自测范围</strong>
      </div>
      <div className="quiz-scope-list">
        {(Object.keys(scopeLabels) as QuizScope[]).map((item) => (
          <button
            aria-pressed={scope === item}
            className={scope === item ? 'is-active' : undefined}
            disabled={scopeCounts[item] === 0}
            key={item}
            onClick={() => setScope(item)}
            type="button"
          >
            <span>{scopeLabels[item]}</span>
            <small>{scopeCounts[item]} 张</small>
          </button>
        ))}
      </div>
      <div className="quiz-launch-control">
        <button
          aria-label={`开始 ${sessionSize} 题自测`}
          className="quiz-primary-button quiz-start-button"
          disabled={sessionSize === 0}
          onClick={() => startQuiz()}
          type="button"
        >
          <span>开始</span>
          <span>自测</span>
        </button>
        <span className="quiz-start-caption">{sessionSize} 题一轮</span>
      </div>
    </section>
  )
}
