import { useState, useRef } from 'react'

// ─── Цвета (Apple dark) ─────────────────────────────────
const C = {
  accent:   '#2997ff',
  pink:     '#ff375f',
  green:    '#30d158',
  orange:   '#ff9f0a',
  purple:   '#bf5af2',
  bg:       '#000000',
  card:     '#1c1c1e',
  border:   'rgba(255,255,255,0.08)',
  muted:    '#6e6e73',
  text:     '#f5f5f7',
}

// ─── Шаги визуализации ──────────────────────────────────
const STEPS = [
  {
    id: 0,
    label: '1. Первый рендер',
    desc: 'React вызывает функцию компонента. useState(0) создаёт ячейку в памяти React и возвращает [0, setter].',
    state: 0,
    phase: 'mount',
    highlight: 'init',
    log: 'Компонент монтируется → useState(0) → state = 0',
  },
  {
    id: 1,
    label: '2. Пользователь нажимает +',
    desc: 'Вызывается setCount(1). React ставит обновление в очередь, но компонент ЕЩЁ НЕ перерисован.',
    state: 0,
    nextState: 1,
    phase: 'queue',
    highlight: 'setter',
    log: 'setCount(1) вызван → обновление в очереди → state всё ещё 0',
  },
  {
    id: 2,
    label: '3. React планирует ре-рендер',
    desc: 'React батчует обновления и планирует ре-рендер. Старый UI остаётся на экране пока идёт подготовка.',
    state: 0,
    nextState: 1,
    phase: 'schedule',
    highlight: 'schedule',
    log: 'React.scheduler → ре-рендер запланирован',
  },
  {
    id: 3,
    label: '4. Функция вызывается снова',
    desc: 'React снова вызывает Counter(). Теперь useState возвращает новое значение [1, setter]. Функция строит новое дерево JSX.',
    state: 1,
    phase: 'rerender',
    highlight: 'rerender',
    log: 'Counter() вызван повторно → useState → state = 1 → новый JSX',
  },
  {
    id: 4,
    label: '5. Diffing (сравнение деревьев)',
    desc: 'React сравнивает старый Virtual DOM с новым. Находит только изменившийся текст внутри <span>.',
    state: 1,
    phase: 'diff',
    highlight: 'diff',
    log: 'Virtual DOM diff: <span>0</span> → <span>1</span> (1 изменение)',
  },
  {
    id: 5,
    label: '6. Обновление реального DOM',
    desc: 'React применяет минимальный патч к реальному DOM. Только текст "0" меняется на "1". Всё остальное не трогается.',
    state: 1,
    phase: 'commit',
    highlight: 'commit',
    log: 'DOM patch: textContent "0" → "1" ✓ Рендер завершён',
  },
]

// ─── Мини-компонент "Counter" для визуализации ──────────
function FakeCounter({ state, phase, nextState }) {
  const isQueued = phase === 'queue' || phase === 'schedule'
  const isRerender = phase === 'rerender'
  const isDiff = phase === 'diff'
  const isCommit = phase === 'commit'

  return (
    <div style={{
      background: C.card,
      border: `2px solid ${isRerender || isDiff || isCommit ? C.accent : C.border}`,
      borderRadius: 12,
      padding: '1rem 1.25rem',
      fontFamily: "'Cascadia Code','Fira Code',monospace",
      fontSize: '0.78rem',
      transition: 'border-color 0.3s',
      position: 'relative',
      minWidth: 220,
    }}>
      {/* Метка фазы */}
      <div style={{
        position: 'absolute', top: -11, left: 12,
        background: C.bg, padding: '0 6px',
        fontSize: '0.65rem', fontWeight: 700,
        color: isRerender || isDiff || isCommit ? C.accent : C.muted,
        letterSpacing: '0.05em',
      }}>
        {isRerender ? 'RE-RENDER' : isDiff ? 'DIFF' : isCommit ? 'COMMIT' : 'КОМПОНЕНТ'}
      </div>

      <div style={{ color: C.muted, marginBottom: 6 }}>function <span style={{ color: C.accent }}>Counter</span>() {'{'}</div>

      {/* useState строка */}
      <div style={{
        padding: '4px 8px', borderRadius: 6, marginBottom: 6,
        background: isRerender ? 'rgba(97,218,251,0.12)' : 'transparent',
        border: isRerender ? `1px solid rgba(97,218,251,0.3)` : '1px solid transparent',
        transition: 'all 0.3s',
      }}>
        <span style={{ color: C.muted }}>{'  '}const [</span>
        <span style={{ color: C.orange }}>count</span>
        <span style={{ color: C.muted }}>, </span>
        <span style={{ color: C.purple }}>setCount</span>
        <span style={{ color: C.muted }}>] = </span>
        <span style={{ color: C.pink }}>useState</span>
        <span style={{ color: C.muted }}>(</span>
        <span style={{ color: isRerender ? C.green : C.orange, fontWeight: 700 }}>
          {state}
        </span>
        <span style={{ color: C.muted }}>)</span>
      </div>

      {/* return */}
      <div style={{ color: C.muted, marginBottom: 4 }}>{'  '}<span style={{ color: '#ff7b72' }}>return</span> (</div>
      <div style={{ color: C.muted, paddingLeft: 16, marginBottom: 2 }}>
        {'  <'}
        <span style={{ color: C.orange }}>div</span>
        {'>'}
      </div>

      {/* span с числом */}
      <div style={{
        paddingLeft: 32, marginBottom: 2,
        padding: '3px 8px 3px 32px',
        borderRadius: 6,
        background: isDiff
          ? 'rgba(233,30,99,0.15)'
          : isCommit ? 'rgba(76,175,80,0.15)' : 'transparent',
        border: isDiff
          ? `1px solid rgba(233,30,99,0.4)`
          : isCommit ? `1px solid rgba(76,175,80,0.4)` : '1px solid transparent',
        transition: 'all 0.3s',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ color: C.muted }}>{'<'}<span style={{ color: C.accent }}>span</span>{'>'}</span>
        <span style={{
          color: isCommit ? C.green : isDiff ? C.pink : C.text,
          fontWeight: 700,
          fontSize: '0.85rem',
          transition: 'color 0.3s',
        }}>{state}</span>
        {isDiff && (
          <span style={{ color: C.pink, fontSize: '0.65rem' }}>← было 0</span>
        )}
        <span style={{ color: C.muted }}>{'</>'}<span style={{ color: C.accent }}>span</span>{'>'}</span>
      </div>

      {/* button */}
      <div style={{ paddingLeft: 32, marginBottom: 2 }}>
        <span style={{ color: C.muted }}>{'  <'}</span>
        <span style={{ color: C.orange }}>button</span>
        <span style={{
          color: isQueued ? C.pink : C.purple,
          fontWeight: isQueued ? 700 : 400,
          transition: 'color 0.3s',
        }}>{' onClick={setCount}'}</span>
        <span style={{ color: C.muted }}>{'>'}</span>
        <span style={{ color: C.text }}>+</span>
        <span style={{ color: C.muted }}>{'</'}</span>
        <span style={{ color: C.orange }}>button</span>
        <span style={{ color: C.muted }}>{'>'}</span>
      </div>

      <div style={{ color: C.muted }}>{'  </div>'}</div>
      <div style={{ color: C.muted }}>{'  )'}</div>
      <div style={{ color: C.muted }}>{'}'}</div>
    </div>
  )
}

// ─── Ячейка памяти React ─────────────────────────────────
function MemoryCell({ step }) {
  const { state, nextState, phase } = step
  const hasQueue = phase === 'queue' || phase === 'schedule'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
      <div style={{ fontSize: '0.7rem', color: C.muted, fontWeight: 700, letterSpacing: '0.08em' }}>
        ПАМЯТЬ REACT
      </div>

      {/* Fiber ячейка */}
      <div style={{
        background: C.card,
        border: `2px solid ${C.purple}`,
        borderRadius: 10,
        padding: '0.75rem 1rem',
        minWidth: 160,
        fontFamily: 'monospace',
        fontSize: '0.78rem',
      }}>
        <div style={{ color: C.muted, fontSize: '0.65rem', marginBottom: 6 }}>Fiber Node</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <span style={{ color: C.muted }}>memoizedState:</span>
          <span style={{
            color: C.orange, fontWeight: 700,
            transition: 'color 0.3s',
          }}>{state}</span>
        </div>
        {hasQueue && (
          <div style={{
            marginTop: 8, padding: '4px 8px',
            background: 'rgba(233,30,99,0.15)',
            border: '1px solid rgba(233,30,99,0.4)',
            borderRadius: 6,
            animation: 'pulse 1s infinite',
          }}>
            <div style={{ color: C.muted, fontSize: '0.65rem' }}>updateQueue:</div>
            <div style={{ color: C.pink, fontWeight: 700 }}>→ {nextState}</div>
          </div>
        )}
        {phase === 'rerender' && (
          <div style={{ marginTop: 8, borderTop: `1px solid ${C.border}`, paddingTop: 6 }}>
            <div style={{ color: C.muted, fontSize: '0.65rem' }}>baseState:</div>
            <div style={{ color: C.green, fontWeight: 700 }}>{state} ✓ применено</div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── DOM блок ───────────────────────────────────────────
function DOMBlock({ step }) {
  const { state, phase } = step
  const isCommit = phase === 'commit'
  const isDiff = phase === 'diff'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
      <div style={{ fontSize: '0.7rem', color: C.muted, fontWeight: 700, letterSpacing: '0.08em' }}>
        РЕАЛЬНЫЙ DOM
      </div>
      <div style={{
        background: C.card,
        border: `2px solid ${isCommit ? C.green : isDiff ? C.pink : C.border}`,
        borderRadius: 10,
        padding: '0.75rem 1rem',
        minWidth: 160,
        fontFamily: 'monospace',
        fontSize: '0.78rem',
        transition: 'border-color 0.3s',
      }}>
        <div style={{ color: C.muted, fontSize: '0.65rem', marginBottom: 6 }}>
          {isCommit ? '✓ обновлён' : isDiff ? '⚡ патч готов' : 'без изменений'}
        </div>
        <div style={{ color: C.muted }}>{'<div>'}</div>
        <div style={{ paddingLeft: 12 }}>
          <span style={{ color: C.muted }}>{'<span>'}</span>
          <span style={{
            color: isCommit ? C.green : C.text,
            fontWeight: 700,
            transition: 'color 0.4s',
          }}>{isCommit ? state : step.id === 0 ? 0 : step.id <= 3 ? 0 : state}</span>
          <span style={{ color: C.muted }}>{'</span>'}</span>
        </div>
        <div style={{ paddingLeft: 12, color: C.muted }}>{'<button>+</button>'}</div>
        <div style={{ color: C.muted }}>{'</div>'}</div>
      </div>
    </div>
  )
}

// ─── Лог событий ────────────────────────────────────────
function EventLog({ logs }) {
  const ref = useRef(null)
  return (
    <div style={{
      background: C.bg,
      border: `1px solid ${C.border}`,
      borderRadius: 10,
      padding: '0.75rem 1rem',
      fontFamily: 'monospace',
      fontSize: '0.73rem',
      maxHeight: 120,
      overflowY: 'auto',
    }} ref={ref}>
      <div style={{ color: C.muted, marginBottom: 6, fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.08em' }}>
        LOG
      </div>
      {logs.map((log, i) => (
        <div key={i} style={{
          color: i === logs.length - 1 ? C.green : C.muted,
          padding: '1px 0',
          opacity: i === logs.length - 1 ? 1 : 0.5,
        }}>
          <span style={{ color: C.border }}>{'>'} </span>
          {log}
        </div>
      ))}
    </div>
  )
}

// ─── Главный слайд ───────────────────────────────────────
export default function UseStateVizSlide() {
  const [stepIdx, setStepIdx] = useState(0)
  const step = STEPS[stepIdx]
  const logs = STEPS.slice(0, stepIdx + 1).map(s => s.log)

  const phaseColors = {
    mount:    C.accent,
    queue:    C.pink,
    schedule: C.orange,
    rerender: C.purple,
    diff:     C.pink,
    commit:   C.green,
  }
  const phaseColor = phaseColors[step.phase]

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.5rem 2.5rem', height: '100%', gap: '1rem',
    }}>
      {/* Заголовок */}
      <div>
        <h2 style={{
          fontSize: '1.6rem', fontWeight: 800, marginBottom: 4,
          position: 'relative', paddingBottom: '0.6rem',
        }}>
          Как работает useState: шаг за шагом
          <div style={{
            position: 'absolute', bottom: 0, left: 0,
            width: 60, height: 3, background: C.accent, borderRadius: 2,
          }}/>
        </h2>
        <p style={{ color: C.muted, fontSize: '0.85rem' }}>
          Нажимай кнопки ниже — смотри что происходит внутри React
        </p>
      </div>

      {/* Навигация по шагам */}
      <div style={{ display: 'flex', gap: 6 }}>
        {STEPS.map((s, i) => (
          <button key={i} onClick={() => setStepIdx(i)} style={{
            flex: 1,
            padding: '0.35rem 0.25rem',
            borderRadius: 8,
            border: `1px solid ${i === stepIdx ? phaseColor : C.border}`,
            background: i === stepIdx ? `${phaseColor}22` : C.card,
            color: i === stepIdx ? phaseColor : C.muted,
            cursor: 'pointer',
            fontSize: '0.68rem',
            fontWeight: i === stepIdx ? 700 : 400,
            transition: 'all 0.2s',
            fontFamily: 'inherit',
            lineHeight: 1.3,
            textAlign: 'center',
          }}>
            {s.label}
          </button>
        ))}
      </div>

      {/* Описание шага */}
      <div style={{
        background: `${phaseColor}18`,
        border: `1px solid ${phaseColor}44`,
        borderRadius: 10,
        padding: '0.75rem 1rem',
        fontSize: '0.85rem',
        color: C.text,
        lineHeight: 1.5,
        display: 'flex', alignItems: 'center', gap: '0.75rem',
      }}>
        <div style={{
          width: 10, height: 10, borderRadius: '50%',
          background: phaseColor, flexShrink: 0,
          boxShadow: `0 0 8px ${phaseColor}`,
        }}/>
        {step.desc}
      </div>

      {/* Главная диаграмма */}
      <div style={{ display: 'flex', gap: '1.5rem', flex: 1, alignItems: 'center' }}>
        {/* Компонент */}
        <div style={{ flex: 2 }}>
          <FakeCounter state={step.state} phase={step.phase} nextState={step.nextState} />
        </div>

        {/* Стрелки */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', color: C.muted, fontSize: '0.75rem' }}>
          {(step.phase === 'queue' || step.phase === 'schedule') && (
            <div style={{ color: C.pink, fontWeight: 700, textAlign: 'center', animation: 'pulse 1s infinite' }}>
              ─── setState ───→
            </div>
          )}
          {(step.phase === 'rerender' || step.phase === 'diff' || step.phase === 'commit') && (
            <div style={{ color: C.accent, fontWeight: 700, textAlign: 'center' }}>
              ←── new state ───
            </div>
          )}
          {step.phase === 'mount' && (
            <div style={{ color: C.muted, textAlign: 'center' }}>─── ─── ───</div>
          )}
        </div>

        {/* Память + DOM */}
        <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <MemoryCell step={step} />
          <DOMBlock step={step} />
        </div>
      </div>

      {/* Лог */}
      <EventLog logs={logs} />

      {/* Кнопки prev/next */}
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
        <button
          onClick={() => setStepIdx(i => Math.max(0, i - 1))}
          disabled={stepIdx === 0}
          style={{
            background: 'rgba(97,218,251,0.1)',
            border: '1px solid rgba(97,218,251,0.3)',
            color: '#61dafb', padding: '0.45rem 1.5rem',
            borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit',
            fontWeight: 600, fontSize: '0.9rem',
            opacity: stepIdx === 0 ? 0.3 : 1,
          }}
        >← Назад</button>

        <div style={{
          display: 'flex', alignItems: 'center',
          color: C.muted, fontSize: '0.85rem', minWidth: 70, justifyContent: 'center',
        }}>
          {stepIdx + 1} / {STEPS.length}
        </div>

        <button
          onClick={() => setStepIdx(i => Math.min(STEPS.length - 1, i + 1))}
          disabled={stepIdx === STEPS.length - 1}
          style={{
            background: `${phaseColor}22`,
            border: `1px solid ${phaseColor}55`,
            color: phaseColor, padding: '0.45rem 1.5rem',
            borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit',
            fontWeight: 600, fontSize: '0.9rem',
            opacity: stepIdx === STEPS.length - 1 ? 0.3 : 1,
            transition: 'all 0.2s',
          }}
        >Далее →</button>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}
