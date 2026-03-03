import { useState, useEffect } from 'react'

const BUGS = [
  {
    title: 'Стейт не обновляется?',
    difficulty: 'easy',
    diffColor: '#30d158',
    code: `function Counter() {
  const [count, setCount] = useState(0)

  const handleClick = () => {
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
    // Ожидаем: count += 3
    // На деле: count += 1  🤔
  }

  return <button onClick={handleClick}>{count}</button>
}`,
    bugLine: 4,
    hint: 'Все три вызова используют одно и то же значение count из замыкания',
    fix: `const handleClick = () => {
  setCount(prev => prev + 1)
  setCount(prev => prev + 1)
  setCount(prev => prev + 1)
  // Теперь: count += 3 ✅
}`,
    explain: 'Batching: React берёт count=0 для всех трёх вызовов. Используй функциональный updater prev => prev + 1 для цепочки обновлений.',
  },
  {
    title: 'useEffect бесконечный цикл',
    difficulty: 'medium',
    diffColor: '#ff9f0a',
    code: `function UserList() {
  const [users, setUsers] = useState([])
  const [filter, setFilter] = useState({})

  useEffect(() => {
    fetchUsers(filter).then(setUsers)
  }, [filter]) // filter — объект!

  // При каждом рендере создаётся НОВЫЙ
  // объект {} с новым reference → effect
  // запускается снова → ре-рендер → ...
}`,
    bugLine: 5,
    hint: 'Объект {} создаётся заново при каждом рендере — reference меняется',
    fix: `// Вариант 1: примитивные зависимости
const [filterName, setFilterName] = useState('')
useEffect(() => {
  fetchUsers({ name: filterName }).then(setUsers)
}, [filterName]) // строка — стабильная ✅

// Вариант 2: useMemo для объекта
const filter = useMemo(() => ({ name }), [name])
useEffect(() => { fetchUsers(filter).then(setUsers) }, [filter])`,
    explain: 'React сравнивает зависимости через Object.is(). Два разных {} никогда не равны. Используй примитивы или useMemo.',
  },
  {
    title: 'Memory leak',
    difficulty: 'medium',
    diffColor: '#ff9f0a',
    code: `function Timer({ id }) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    fetch(\`/api/\${id}\`).then(data => {
      setSeconds(data.duration) // ❌
      // Если компонент unmount до
      // завершения fetch — setState
      // на unmounted компоненте!
    })
  }, [id])

  return <div>{seconds}s</div>
}`,
    bugLine: 4,
    hint: 'Fetch может завершиться после того как компонент уже удалён',
    fix: `useEffect(() => {
  let cancelled = false // флаг отмены

  fetch(\`/api/\${id}\`).then(data => {
    if (!cancelled) setSeconds(data.duration) // ✅
  })

  return () => { cancelled = true } // cleanup
}, [id])

// Или используй AbortController:
const controller = new AbortController()
fetch(url, { signal: controller.signal })
return () => controller.abort()`,
    explain: 'Всегда отменяй async операции в cleanup функции. Используй флаг cancelled или AbortController.',
  },
  {
    title: 'Пропс children не рендерится',
    difficulty: 'hard',
    diffColor: '#ff375f',
    code: `function Card(props) {
  return (
    <div className="card">
      <h2>{props.title}</h2>
      {props.children}
    </div>
  )
}

// Использование:
<Card title="Привет">
  <p>Этот текст не видно!</p>
</Card>

// Проблема: Card определён не так
const Card = ({ title }) => ( // ← тут!
  <div>{title}</div>
)`,
    bugLine: 16,
    hint: 'Посмотри внимательно на деструктуризацию пропсов',
    fix: `// ✅ Деструктурируй children явно:
const Card = ({ title, children }) => (
  <div className="card">
    <h2>{title}</h2>
    {children}
  </div>
)

// Или используй props:
const Card = (props) => (
  <div className="card">
    <h2>{props.title}</h2>
    {props.children}
  </div>
)`,
    explain: 'При деструктуризации `{ title }` — children просто не включается в scope. Нужно явно добавить children в список.',
  },
  {
    title: 'Key с index ломает анимацию',
    difficulty: 'hard',
    diffColor: '#ff375f',
    code: `function TodoList({ todos }) {
  const [items, setItems] = useState(todos)

  const removeFirst = () => {
    setItems(prev => prev.slice(1))
  }

  return (
    <ul>
      {items.map((item, index) => (
        <TodoItem
          key={index} // ← BUG!
          item={item}
        />
      ))}
    </ul>
  )
}`,
    bugLine: 11,
    hint: 'Что происходит с ключами после удаления первого элемента?',
    fix: `// ✅ Используй стабильный уникальный ID
{items.map(item => (
  <TodoItem
    key={item.id} // стабильный ID
    item={item}
  />
))}

// После удаления item[0]:
// key=1 → key=1 (тот же компонент ✅)
// key=2 → key=2 (тот же компонент ✅)
// Без index: React переиспользует правильно`,
    explain: 'key={index}: после удаления [0] всё сдвигается. item[1] получает key=0 — React думает это старый компонент и не обновляет его state.',
  },
]

const DIFF_LABEL = { easy: 'Легко', medium: 'Средне', hard: 'Сложно' }

export default function FindTheBugSlide() {
  const [bugIdx, setBugIdx] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [showFix, setShowFix] = useState(false)
  const bug = BUGS[bugIdx]

  useEffect(() => {
    setRevealed(false)
    setShowFix(false)
  }, [bugIdx])

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '0.85rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-20%', right: '-5%', width: '45vw', height: '45vw',
        background: `radial-gradient(ellipse, ${bug.diffColor}06 0%, transparent 70%)`,
        pointerEvents: 'none', transition: 'background 0.4s',
      }}/>

      {/* Title row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2 style={{
          fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em',
          color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem', margin: 0,
        }}>
          🐛 Найди баг
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#ff375f', borderRadius: 1 }}/>
        </h2>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          {BUGS.map((b, i) => (
            <button key={i} onClick={() => setBugIdx(i)} style={{
              width: 28, height: 28, borderRadius: '50%',
              background: i === bugIdx ? `${b.diffColor}25` : 'rgba(255,255,255,0.05)',
              border: `1px solid ${i === bugIdx ? b.diffColor + '60' : 'rgba(255,255,255,0.1)'}`,
              color: i === bugIdx ? b.diffColor : 'rgba(255,255,255,0.3)',
              fontSize: '0.72rem', fontWeight: 700,
              cursor: 'pointer', fontFamily: 'inherit',
              transition: 'all 0.2s',
            }}>{i + 1}</button>
          ))}
        </div>
      </div>

      {/* Bug header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          background: `${bug.diffColor}15`, border: `1px solid ${bug.diffColor}35`,
          borderRadius: '980px', padding: '0.2rem 0.75rem',
          fontSize: '0.7rem', fontWeight: 700, color: bug.diffColor, flexShrink: 0,
        }}>
          {DIFF_LABEL[bug.difficulty]}
        </div>
        <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f5f5f7' }}>
          {bug.title}
        </div>
      </div>

      {/* Main content */}
      <div style={{ display: 'flex', gap: '1rem', flex: 1, minHeight: 0 }}>

        {/* Code panel */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', minHeight: 0 }}>
          <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {showFix ? 'Исправленный код' : 'Найди ошибку'}
          </div>
          <div style={{
            flex: 1, background: '#0d0d0d',
            border: `1px solid rgba(255,255,255,0.06)`,
            borderTop: `2px solid ${showFix ? '#30d158' : '#ff375f'}`,
            borderRadius: 14, overflow: 'hidden',
            display: 'flex', flexDirection: 'column',
            transition: 'border-color 0.3s',
          }}>
            <div style={{ display: 'flex', gap: 5, padding: '7px 10px', borderBottom: '1px solid rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 5 }}>
                {['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} style={{ width: 9, height: 9, borderRadius: '50%', background: c }}/>)}
              </div>
              {!showFix && revealed && (
                <span style={{ fontSize: '0.6rem', color: '#ff375f', fontWeight: 700 }}>
                  строка {bug.bugLine + 1} ↑
                </span>
              )}
            </div>
            <pre style={{
              flex: 1, margin: 0, padding: '0.85rem 1rem', overflow: 'auto',
              fontFamily: "'SF Mono','Fira Code',monospace",
              fontSize: '0.69rem', lineHeight: 1.7,
              color: 'rgba(255,255,255,0.7)',
            }}>
              {(showFix ? bug.fix : bug.code).split('\n').map((line, i) => {
                const isBugLine = !showFix && revealed && i === bug.bugLine
                return (
                  <div key={i} style={{
                    background: isBugLine ? 'rgba(255,55,95,0.12)' : 'transparent',
                    borderLeft: isBugLine ? '2px solid #ff375f' : '2px solid transparent',
                    paddingLeft: isBugLine ? '0.5rem' : '0',
                    marginLeft: isBugLine ? '-0.5rem' : '0',
                    transition: 'background 0.3s',
                  }}>{line}</div>
                )
              })}
            </pre>
          </div>
        </div>

        {/* Right panel */}
        <div style={{ width: 280, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>

          {/* Hint */}
          <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Подсказки
          </div>

          {!revealed ? (
            <button onClick={() => setRevealed(true)} style={{
              background: 'rgba(255,55,95,0.1)', border: '1px solid rgba(255,55,95,0.3)',
              borderRadius: 12, padding: '0.85rem 1rem',
              color: '#ff375f', fontSize: '0.8rem', fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              transition: 'all 0.2s',
            }}>
              <span style={{ fontSize: '1.2rem' }}>🔍</span>
              Показать подсказку
            </button>
          ) : (
            <div style={{
              background: 'rgba(255,55,95,0.08)', border: '1px solid rgba(255,55,95,0.25)',
              borderRadius: 12, padding: '0.85rem 1rem',
              fontSize: '0.76rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5,
              animation: 'fadeUp 0.3s ease',
            }}>
              <div style={{ color: '#ff375f', fontWeight: 700, marginBottom: '0.4rem', fontSize: '0.7rem' }}>
                💡 Подсказка:
              </div>
              {bug.hint}
            </div>
          )}

          {/* Show fix button */}
          {revealed && !showFix && (
            <button onClick={() => setShowFix(true)} style={{
              background: 'rgba(48,209,88,0.1)', border: '1px solid rgba(48,209,88,0.3)',
              borderRadius: 12, padding: '0.85rem 1rem',
              color: '#30d158', fontSize: '0.8rem', fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              transition: 'all 0.2s',
              animation: 'fadeUp 0.3s ease',
            }}>
              <span style={{ fontSize: '1.2rem' }}>✅</span>
              Показать исправление
            </button>
          )}

          {/* Explanation */}
          {showFix && (
            <div style={{
              background: 'rgba(48,209,88,0.07)', border: '1px solid rgba(48,209,88,0.2)',
              borderRadius: 12, padding: '0.85rem 1rem',
              fontSize: '0.74rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.55,
              animation: 'fadeUp 0.3s ease', flex: 1,
            }}>
              <div style={{ color: '#30d158', fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.7rem' }}>
                📚 Объяснение:
              </div>
              {bug.explain}
            </div>
          )}

          {/* Progress */}
          <div style={{
            marginTop: 'auto',
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 10, padding: '0.6rem 0.85rem',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)' }}>
              Баг {bugIdx + 1} из {BUGS.length}
            </span>
            <div style={{ display: 'flex', gap: 4 }}>
              {BUGS.map((b, i) => (
                <div key={i} style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: i < bugIdx ? '#30d158' : i === bugIdx ? b.diffColor : 'rgba(255,255,255,0.1)',
                  transition: 'background 0.3s',
                }}/>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
        <button onClick={() => setBugIdx(i => Math.max(0, i - 1))} disabled={bugIdx === 0} style={{
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
          color: 'rgba(255,255,255,0.5)', borderRadius: '980px', padding: '0.4rem 1.25rem',
          cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.82rem',
          opacity: bugIdx === 0 ? 0.3 : 1,
        }}>← Предыдущий</button>
        <button onClick={() => setBugIdx(i => Math.min(BUGS.length - 1, i + 1))} disabled={bugIdx === BUGS.length - 1} style={{
          background: `${bug.diffColor}22`, border: `1px solid ${bug.diffColor}55`,
          color: bug.diffColor, borderRadius: '980px', padding: '0.4rem 1.25rem',
          cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.82rem', fontWeight: 600,
          opacity: bugIdx === BUGS.length - 1 ? 0.3 : 1,
          transition: 'all 0.2s',
        }}>Следующий →</button>
      </div>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  )
}
