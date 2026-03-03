import { useState, useEffect } from 'react'

const QUESTIONS = [
  {
    q: 'Что возвращает useState(0)?',
    options: [
      'Просто число 0',
      'Массив [value, setter]',
      'Объект { value, setValue }',
      'undefined до первого рендера',
    ],
    correct: 1,
    explanation: 'useState всегда возвращает кортеж [текущее значение, функция обновления]',
  },
  {
    q: 'Когда запускается useEffect(() => fn, [])?',
    options: [
      'При каждом ре-рендере',
      'Только при изменении пропсов',
      'Только один раз — после первого рендера',
      'Никогда не запускается',
    ],
    correct: 2,
    explanation: 'Пустой массив зависимостей [] означает запуск только при монтировании компонента',
  },
  {
    q: 'Почему нельзя вызывать хуки внутри if/for?',
    options: [
      'Это синтаксическая ошибка JS',
      'React считает хуки по порядку вызова — он должен быть стабильным',
      'Хуки работают только в классах',
      'Это можно делать с React 18+',
    ],
    correct: 1,
    explanation: 'React хранит состояние по порядку вызова хуков. Если порядок меняется — стейт перепутается',
  },
  {
    q: 'Что такое Virtual DOM?',
    options: [
      'Реальный DOM браузера',
      'Библиотека для работы с DOM',
      'JS-объект — копия реального DOM для быстрого сравнения',
      'Альтернативный браузерный движок',
    ],
    correct: 2,
    explanation: 'VDOM — lightweight JS-объект. React сравнивает старый и новый VDOM (diffing) и патчит только изменения',
  },
  {
    q: 'Что из этого НЕ является хуком React?',
    options: [
      'useEffect',
      'useState',
      'useDOM',
      'useRef',
    ],
    correct: 2,
    explanation: 'useDOM не существует. Стандартные хуки: useState, useEffect, useRef, useMemo, useCallback, useContext...',
  },
]

const TIMER_SEC = 15

export default function QuizSlide() {
  const [qIdx, setQIdx]           = useState(0)
  const [selected, setSelected]   = useState(null)
  const [answered, setAnswered]   = useState(false)
  const [score, setScore]         = useState(0)
  const [finished, setFinished]   = useState(false)
  const [timer, setTimer]         = useState(TIMER_SEC)
  const [timedOut, setTimedOut]   = useState(false)

  const q = QUESTIONS[qIdx]

  // Таймер
  useEffect(() => {
    if (answered || finished) return
    if (timer <= 0) {
      setTimedOut(true)
      setAnswered(true)
      return
    }
    const t = setTimeout(() => setTimer(v => v - 1), 1000)
    return () => clearTimeout(t)
  }, [timer, answered, finished])

  const choose = (idx) => {
    if (answered) return
    setSelected(idx)
    setAnswered(true)
    if (idx === q.correct) setScore(s => s + 1)
  }

  const next = () => {
    if (qIdx + 1 >= QUESTIONS.length) {
      setFinished(true)
    } else {
      setQIdx(i => i + 1)
      setSelected(null)
      setAnswered(false)
      setTimedOut(false)
      setTimer(TIMER_SEC)
    }
  }

  const restart = () => {
    setQIdx(0); setSelected(null); setAnswered(false)
    setScore(0); setFinished(false); setTimedOut(false); setTimer(TIMER_SEC)
  }

  const pct = timer / TIMER_SEC

  // Финальный экран
  if (finished) {
    const pctScore = score / QUESTIONS.length
    const emoji  = pctScore === 1 ? '🏆' : pctScore >= 0.6 ? '🎉' : '😅'
    const msg    = pctScore === 1
      ? 'Идеально! Ты React-ниндзя 🥷'
      : pctScore >= 0.6
      ? 'Отлично! Знаешь React хорошо'
      : 'Ещё немного практики — и ты справишься!'

    return (
      <div style={{
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        height: '100%', padding: '2rem', gap: '1.5rem', textAlign: 'center',
      }}>
        <div style={{ fontSize: '4rem', animation: 'popIn 0.6s cubic-bezier(0.34,1.56,0.64,1)' }}>
          {emoji}
        </div>
        <div>
          <h2 style={{
            fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.04em',
            background: 'linear-gradient(135deg, #fff 40%, rgba(255,255,255,0.4))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            {score} / {QUESTIONS.length}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '0.4rem', fontSize: '1rem' }}>{msg}</p>
        </div>

        {/* Прогресс ответов */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {QUESTIONS.map((_, i) => (
            <div key={i} style={{
              width: 40, height: 40, borderRadius: '50%',
              background: i < score ? 'rgba(48,209,88,0.2)' : 'rgba(255,55,95,0.15)',
              border: `2px solid ${i < score ? '#30d158' : '#ff375f'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem',
              animation: `popIn 0.4s ease ${i * 0.1}s both`,
            }}>
              {i < score ? '✓' : '✗'}
            </div>
          ))}
        </div>

        <button onClick={restart} style={{
          background: '#2997ff', border: 'none', color: '#fff',
          borderRadius: '980px', padding: '0.65rem 2rem',
          fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer',
          fontFamily: 'inherit',
          transition: 'opacity 0.15s',
        }}>
          Пройти снова
        </button>
        <style>{`@keyframes popIn { from{opacity:0;transform:scale(0.7)} to{opacity:1;transform:scale(1)} }`}</style>
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '2rem 4rem', height: '100%', gap: '1.25rem',
      position: 'relative',
    }}>
      {/* Ambient */}
      <div style={{
        position: 'absolute', top: '-30%', left: '50%', transform: 'translateX(-50%)',
        width: '60vw', height: '60vw',
        background: 'radial-gradient(ellipse, rgba(191,90,242,0.06) 0%, transparent 65%)',
        pointerEvents: 'none',
      }}/>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
        <div>
          <h2 style={{
            fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7',
            position: 'relative', paddingBottom: '0.6rem',
          }}>
            React Quiz
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#bf5af2', borderRadius: 1 }}/>
          </h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Прогресс вопросов */}
          <div style={{ display: 'flex', gap: '5px' }}>
            {QUESTIONS.map((_, i) => (
              <div key={i} style={{
                width: i === qIdx ? 20 : 7, height: 7, borderRadius: 3.5,
                background: i < qIdx ? '#30d158' : i === qIdx ? '#bf5af2' : 'rgba(255,255,255,0.12)',
                transition: 'all 0.3s ease',
              }}/>
            ))}
          </div>
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', fontWeight: 600 }}>
            {qIdx + 1}/{QUESTIONS.length}
          </span>
          {/* Таймер */}
          <div style={{ position: 'relative', width: 44, height: 44 }}>
            <svg width="44" height="44" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3"/>
              <circle cx="22" cy="22" r="18" fill="none"
                stroke={timer <= 5 ? '#ff375f' : '#bf5af2'}
                strokeWidth="3"
                strokeDasharray={`${2 * Math.PI * 18}`}
                strokeDashoffset={`${2 * Math.PI * 18 * (1 - pct)}`}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s' }}
              />
            </svg>
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.75rem', fontWeight: 700,
              color: timer <= 5 ? '#ff375f' : 'rgba(255,255,255,0.6)',
              fontVariantNumeric: 'tabular-nums',
            }}>
              {timer}
            </div>
          </div>
        </div>
      </div>

      {/* Вопрос */}
      <div style={{
        position: 'relative', zIndex: 1,
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.09)',
        borderRadius: 18, padding: '1.25rem 1.5rem',
        animation: 'fadeSlide 0.4s ease',
      }}>
        <div style={{ fontSize: '0.68rem', color: '#bf5af2', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
          ВОПРОС {qIdx + 1}
        </div>
        <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f5f5f7', lineHeight: 1.45 }}>
          {q.q}
        </div>
      </div>

      {/* Варианты */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', position: 'relative', zIndex: 1 }}>
        {q.options.map((opt, i) => {
          const isCorrect  = i === q.correct
          const isSelected = i === selected
          const show       = answered

          let bg     = 'rgba(255,255,255,0.04)'
          let border = 'rgba(255,255,255,0.09)'
          let color  = 'rgba(255,255,255,0.7)'

          if (show) {
            if (isCorrect) { bg = 'rgba(48,209,88,0.12)'; border = '#30d158'; color = '#30d158' }
            else if (isSelected) { bg = 'rgba(255,55,95,0.12)'; border = '#ff375f'; color = '#ff375f' }
          }

          return (
            <button key={i} onClick={() => choose(i)} style={{
              background: bg,
              border: `1.5px solid ${border}`,
              borderRadius: 14, padding: '0.85rem 1.1rem',
              cursor: answered ? 'default' : 'pointer',
              fontFamily: 'inherit', textAlign: 'left',
              color, fontSize: '0.85rem', lineHeight: 1.45,
              transition: 'all 0.25s ease',
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              fontWeight: isSelected || (show && isCorrect) ? 600 : 400,
            }}>
              <div style={{
                width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                background: show && isCorrect ? '#30d158' : show && isSelected ? '#ff375f' : 'rgba(255,255,255,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.75rem', fontWeight: 700, color: show ? '#fff' : 'rgba(255,255,255,0.4)',
                transition: 'all 0.25s',
              }}>
                {show && isCorrect ? '✓' : show && isSelected ? '✗' : String.fromCharCode(65 + i)}
              </div>
              {opt}
            </button>
          )
        })}
      </div>

      {/* Пояснение + кнопка */}
      {answered && (
        <div style={{
          position: 'relative', zIndex: 1,
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          gap: '1rem',
          animation: 'fadeSlide 0.35s ease',
        }}>
          <div style={{
            flex: 1,
            background: timedOut
              ? 'rgba(255,159,10,0.1)' : selected === q.correct
              ? 'rgba(48,209,88,0.1)' : 'rgba(255,55,95,0.1)',
            border: `1px solid ${timedOut ? 'rgba(255,159,10,0.3)' : selected === q.correct ? 'rgba(48,209,88,0.3)' : 'rgba(255,55,95,0.3)'}`,
            borderRadius: 14, padding: '0.75rem 1rem',
            fontSize: '0.8rem', lineHeight: 1.5,
            color: 'rgba(255,255,255,0.7)',
          }}>
            <span style={{ fontWeight: 700, marginRight: 6, color: timedOut ? '#ff9f0a' : selected === q.correct ? '#30d158' : '#ff375f' }}>
              {timedOut ? '⏱ Время вышло!' : selected === q.correct ? '✓ Верно!' : '✗ Неверно'}
            </span>
            {q.explanation}
          </div>
          <button onClick={next} style={{
            background: '#2997ff', border: 'none', color: '#fff',
            borderRadius: '980px', padding: '0.6rem 1.5rem',
            fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer',
            fontFamily: 'inherit', flexShrink: 0,
            transition: 'opacity 0.15s',
          }}>
            {qIdx + 1 >= QUESTIONS.length ? 'Результат →' : 'Далее →'}
          </button>
        </div>
      )}

      <style>{`
        @keyframes fadeSlide {
          from { opacity:0; transform: translateY(10px); }
          to   { opacity:1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
