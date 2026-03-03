import { useState } from 'react'

const MISTAKES = [
  {
    title: 'Бесконечный useEffect',
    severity: 'critical',
    color: '#ff375f',
    wrong: `// ❌ Бесконечный цикл!
useEffect(() => {
  setData(fetchData())
  // setData → ре-рендер
  // → effect снова
  // → setData → ...
})
// нет массива зависимостей`,
    right: `// ✅ Правильно
useEffect(() => {
  setData(fetchData())
}, []) // пустой массив = только при mount

// или с зависимостью:
useEffect(() => {
  setData(fetchData(id))
}, [id]) // только при изменении id`,
    explain: 'Без второго аргумента эффект запускается после КАЖДОГО рендера. Если внутри есть setState — бесконечный цикл.',
  },
  {
    title: 'Прямая мутация state',
    severity: 'critical',
    color: '#ff375f',
    wrong: `// ❌ Мутация — React не знает об изменении!
const [items, setItems] = useState([])

const addItem = (item) => {
  items.push(item) // мутация массива
  setItems(items) // тот же reference → no re-render!
}`,
    right: `// ✅ Создаём новый массив
const addItem = (item) => {
  setItems(prev => [...prev, item])
}

// ✅ Для объектов:
const updateUser = (name) => {
  setUser(prev => ({ ...prev, name }))
}`,
    explain: 'React сравнивает reference. Если ты мутируешь массив/объект — reference не меняется → React думает ничего не изменилось.',
  },
  {
    title: 'key в списках',
    severity: 'warning',
    color: '#ff9f0a',
    wrong: `// ❌ key={index} — проблемы с порядком
{items.map((item, index) => (
  <Item key={index} data={item} />
))}

// При удалении item[0]:
// item[1] получает key=0 → неправильный state
// item[2] получает key=1 → неправильный state`,
    right: `// ✅ Уникальный стабильный ID
{items.map(item => (
  <Item key={item.id} data={item} />
))}

// key={index} OK только если:
// • список статичный (не меняется)
// • нет компонентов со своим state`,
    explain: 'Key помогает React понять какой элемент переиспользовать. Index как key ломает логику при сортировке и удалении.',
  },
  {
    title: 'Забытый cleanup',
    severity: 'warning',
    color: '#ff9f0a',
    wrong: `// ❌ Memory leak — таймер продолжает
//    работать после unmount
useEffect(() => {
  const id = setInterval(() => {
    setTime(t => t + 1)
  }, 1000)
  // нет return → нет cleanup
}, [])`,
    right: `// ✅ Cleanup останавливает таймер
useEffect(() => {
  const id = setInterval(() => {
    setTime(t => t + 1)
  }, 1000)

  return () => clearInterval(id) // cleanup!
}, [])
// Без этого → setState на unmounted компоненте`,
    explain: 'Без cleanup таймеры, подписки и WebSocket соединения продолжают работать после того как компонент уже удалён из DOM.',
  },
  {
    title: 'useCallback везде',
    severity: 'info',
    color: '#2997ff',
    wrong: `// 🤔 Излишняя оптимизация
function Form() {
  const [val, setVal] = useState('')

  // useCallback здесь не нужен!
  const handleChange = useCallback((e) => {
    setVal(e.target.value)
  }, []) // компонент и так маленький

  return <input onChange={handleChange} />
}`,
    right: `// ✅ useCallback нужен когда:
// 1. Передаёшь в React.memo() компонент
// 2. Используешь как зависимость useEffect

const ExpensiveChild = React.memo(({ onClick }) => (
  <button onClick={onClick}>Click</button>
))

// Без useCallback → ExpensiveChild ре-рендерится
// при каждом рендере родителя
const handler = useCallback(() => doStuff(), [])`,
    explain: 'useCallback имеет свою стоимость. Используй его только когда передаёшь функцию в мемоизированный дочерний компонент.',
  },
]

const SEVERITY_LABEL = {
  critical: '🔴 Критично',
  warning:  '🟡 Важно',
  info:     '🔵 Совет',
}

export default function CommonMistakesSlide() {
  const [active, setActive] = useState(0)
  const m = MISTAKES[active]

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '1rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-20%', left: '-10%', width: '50vw', height: '50vw',
        background: `radial-gradient(ellipse, ${m.color}06 0%, transparent 70%)`,
        pointerEvents: 'none', transition: 'background 0.4s',
      }}/>

      <h2 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem' }}>
        Топ-5 ошибок новичков
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#ff375f', borderRadius: 1 }}/>
      </h2>

      {/* Табы */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {MISTAKES.map((mis, i) => (
          <button key={i} onClick={() => setActive(i)} style={{
            background: i === active ? `${mis.color}18` : 'rgba(255,255,255,0.04)',
            border: `1px solid ${i === active ? mis.color + '55' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '980px', padding: '0.3rem 0.9rem',
            cursor: 'pointer', fontFamily: 'inherit',
            color: i === active ? mis.color : 'rgba(255,255,255,0.4)',
            fontSize: '0.75rem', fontWeight: i === active ? 700 : 400,
            transition: 'all 0.2s',
            display: 'flex', alignItems: 'center', gap: '0.4rem',
          }}>
            <span>{i + 1}.</span>
            {mis.title}
          </button>
        ))}
      </div>

      {/* Severity + explain */}
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
        <div style={{
          background: `${m.color}15`, border: `1px solid ${m.color}35`,
          borderRadius: '980px', padding: '0.2rem 0.75rem',
          fontSize: '0.72rem', fontWeight: 700, color: m.color, flexShrink: 0,
        }}>
          {SEVERITY_LABEL[m.severity]}
        </div>
        <div style={{
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 10, padding: '0.5rem 0.85rem',
          fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5, flex: 1,
        }}>
          {m.explain}
        </div>
      </div>

      {/* Код */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', flex: 1, minHeight: 0 }}>
        {[
          { code: m.wrong, label: 'Неправильно', color: '#ff375f' },
          { code: m.right, label: 'Правильно',   color: '#30d158' },
        ].map(p => (
          <div key={p.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', minHeight: 0 }}>
            <div style={{
              background: `${p.color}15`, border: `1px solid ${p.color}35`,
              borderRadius: '980px', padding: '0.2rem 0.75rem',
              fontSize: '0.72rem', fontWeight: 700, color: p.color, width: 'fit-content',
            }}>
              {p.label}
            </div>
            <div style={{
              flex: 1, background: '#0d0d0d',
              border: `1px solid rgba(255,255,255,0.06)`,
              borderTop: `2px solid ${p.color}`,
              borderRadius: 12, overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
            }}>
              <div style={{ display: 'flex', gap: 5, padding: '7px 10px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                {['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} style={{ width: 9, height: 9, borderRadius: '50%', background: c }}/>)}
              </div>
              <pre style={{
                flex: 1, margin: 0, padding: '0.85rem 1rem', overflow: 'auto',
                fontFamily: "'SF Mono','Fira Code',monospace",
                fontSize: '0.7rem', lineHeight: 1.65,
                color: 'rgba(255,255,255,0.7)',
              }}>{p.code}</pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
