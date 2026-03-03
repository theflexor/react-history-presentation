import { useState } from 'react'

const HOOKS = [
  {
    name: 'useState',
    color: '#2997ff',
    icon: '📦',
    tagline: 'Локальное состояние',
    when: 'Нужно хранить данные, которые меняются и вызывают ре-рендер',
    signature: 'const [state, setState] = useState(initialValue)',
    example: `const [count, setCount] = useState(0)
const [user, setUser] = useState(null)
const [list, setList] = useState([])

// Функциональный апдейт:
setCount(prev => prev + 1)`,
    tips: ['Для объектов — создавай новый: {...prev, key: val}', 'Начальное значение вычисляется только 1 раз', 'setState асинхронный — не читай state сразу после'],
  },
  {
    name: 'useEffect',
    color: '#30d158',
    icon: '⚡',
    tagline: 'Побочные эффекты',
    when: 'fetch данных, подписки, таймеры, работа с DOM',
    signature: 'useEffect(() => { /* effect */ return cleanup }, [deps])',
    example: `// Только при mount:
useEffect(() => { fetchData() }, [])

// При изменении id:
useEffect(() => {
  fetchUser(id)
}, [id])

// С cleanup:
useEffect(() => {
  const id = setInterval(tick, 1000)
  return () => clearInterval(id)
}, [])`,
    tips: ['[] = только mount', '[dep] = при изменении dep', 'Без [] = каждый рендер (опасно!)', 'Всегда возвращай cleanup для подписок'],
  },
  {
    name: 'useRef',
    color: '#ff9f0a',
    icon: '📌',
    tagline: 'Мутабельная ссылка',
    when: 'Доступ к DOM элементу или хранение значения без ре-рендера',
    signature: 'const ref = useRef(initialValue)',
    example: `// DOM ref:
const inputRef = useRef(null)
<input ref={inputRef} />
inputRef.current.focus()

// Хранение без ре-рендера:
const timerRef = useRef(null)
timerRef.current = setInterval(...)

// Предыдущее значение:
const prevCount = useRef(count)
useEffect(() => { prevCount.current = count })`,
    tips: ['ref.current мутация не вызывает ре-рендер', 'Для DOM — передай ref={ref} в JSX', 'Хорошо для хранения intervalId, prevValue'],
  },
  {
    name: 'useMemo',
    color: '#bf5af2',
    icon: '🧠',
    tagline: 'Мемоизация значения',
    when: 'Дорогое вычисление, которое не нужно повторять при каждом рендере',
    signature: 'const value = useMemo(() => compute(), [deps])',
    example: `// Дорогая фильтрация:
const filtered = useMemo(
  () => items.filter(item =>
    item.name.includes(search)
  ),
  [items, search] // пересчитывает только при изменении
)

// Стабильный объект для Context:
const value = useMemo(
  () => ({ theme, setTheme }),
  [theme]
)`,
    tips: ['Не злоупотребляй — useMemo имеет свою цену', 'Нужен когда вычисление реально дорогое', 'Или когда нужен стабильный reference для deps'],
  },
  {
    name: 'useCallback',
    color: '#ff375f',
    icon: '🔒',
    tagline: 'Мемоизация функции',
    when: 'Передаёшь функцию в React.memo компонент или используешь как зависимость useEffect',
    signature: 'const fn = useCallback(() => {}, [deps])',
    example: `const ExpensiveList = React.memo(({ onSelect }) => (
  // ре-рендерится только если onSelect изменился
  <ul>{items.map(i => (
    <li onClick={() => onSelect(i)}>{i.name}</li>
  ))}</ul>
))

function Parent() {
  // Без useCallback — новая функция каждый рендер
  // → ExpensiveList всегда ре-рендерится
  const handleSelect = useCallback((item) => {
    setSelected(item)
  }, []) // стабильная ссылка ✅
}`,
    tips: ['Без React.memo useCallback бесполезен', 'Используй вместе с React.memo', 'Для useEffect deps — тоже полезен'],
  },
  {
    name: 'useContext',
    color: '#64d2ff',
    icon: '🌐',
    tagline: 'Глобальные данные',
    when: 'Данные нужны многим компонентам: тема, пользователь, язык',
    signature: 'const value = useContext(MyContext)',
    example: `// Создание:
const ThemeCtx = createContext('light')

// Provider (в App):
<ThemeCtx.Provider value={theme}>
  <App />
</ThemeCtx.Provider>

// Чтение (в любом потомке):
function Button() {
  const theme = useContext(ThemeCtx)
  return <button className={theme}>Click</button>
}

// Best practice — кастомный хук:
const useTheme = () => useContext(ThemeCtx)`,
    tips: ['Компонент ре-рендерится при изменении value', 'Используй несколько контекстов по смыслу', 'Не замена Redux для сложного стейта'],
  },
  {
    name: 'useReducer',
    color: '#ff9f0a',
    icon: '🔄',
    tagline: 'Сложный стейт',
    when: 'Несколько связанных состояний, сложная логика обновления',
    signature: 'const [state, dispatch] = useReducer(reducer, initial)',
    example: `const reducer = (state, action) => {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + 1 }
    case 'reset':
      return { count: 0, step: 1 }
    default:
      return state
  }
}

const [state, dispatch] = useReducer(reducer, {
  count: 0, step: 1
})

dispatch({ type: 'increment' })
dispatch({ type: 'reset' })`,
    tips: ['Лучше useState когда состояний много и они связаны', 'Reducer — чистая функция, легко тестировать', 'dispatch стабилен — не нужен useCallback'],
  },
  {
    name: 'useLayoutEffect',
    color: '#6e6e73',
    icon: '📐',
    tagline: 'Синхронный эффект',
    when: 'Измерение DOM размеров, синхронные изменения до paint',
    signature: 'useLayoutEffect(() => { /* sync */ }, [deps])',
    example: `// Измерение размеров элемента:
const ref = useRef(null)
const [height, setHeight] = useState(0)

useLayoutEffect(() => {
  // Выполняется СИНХРОННО после DOM update,
  // ДО того как браузер нарисует пиксели
  setHeight(ref.current.offsetHeight)
}, [])

// useEffect vs useLayoutEffect:
// useEffect    → async, после paint (почти всегда)
// useLayoutEffect → sync, до paint (редко нужен)`,
    tips: ['Используй только для измерений DOM', '99% случаев достаточно useEffect', 'Блокирует paint — используй с умом'],
  },
]

export default function HooksCheatSheetSlide() {
  const [active, setActive] = useState(0)
  const [tab, setTab] = useState('example')
  const hook = HOOKS[active]

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '0.85rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-25%', right: '-10%', width: '50vw', height: '50vw',
        background: `radial-gradient(ellipse, ${hook.color}06 0%, transparent 65%)`,
        pointerEvents: 'none', transition: 'background 0.4s',
      }}/>

      <h2 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem', margin: 0 }}>
        Хуки — шпаргалка
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: hook.color, borderRadius: 1, transition: 'background 0.3s' }}/>
      </h2>

      <div style={{ display: 'flex', gap: '1rem', flex: 1, minHeight: 0 }}>

        {/* Hook list */}
        <div style={{ width: 185, display: 'flex', flexDirection: 'column', gap: '0.3rem', overflowY: 'auto' }}>
          {HOOKS.map((h, i) => (
            <button key={i} onClick={() => { setActive(i); setTab('example') }} style={{
              background: i === active ? `${h.color}15` : 'rgba(255,255,255,0.03)',
              border: `1px solid ${i === active ? h.color + '45' : 'rgba(255,255,255,0.07)'}`,
              borderRadius: 10, padding: '0.55rem 0.85rem',
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', gap: '0.6rem',
              transition: 'all 0.2s', textAlign: 'left',
            }}>
              <span style={{ fontSize: '1rem' }}>{h.icon}</span>
              <div>
                <div style={{
                  fontSize: '0.78rem', fontWeight: 700,
                  color: i === active ? h.color : 'rgba(255,255,255,0.7)',
                  fontFamily: "'SF Mono','Fira Code',monospace",
                }}>{h.name}</div>
                <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)', marginTop: 1 }}>{h.tagline}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Detail */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem', minHeight: 0 }}>

          {/* Header */}
          <div style={{
            background: `${hook.color}10`, border: `1px solid ${hook.color}30`,
            borderRadius: 12, padding: '0.7rem 1rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: '1.5rem' }}>{hook.icon}</span>
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: hook.color, fontFamily: "'SF Mono','Fira Code',monospace" }}>{hook.name}</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', fontFamily: "'SF Mono','Fira Code',monospace", marginBottom: '0.4rem' }}>
              {hook.signature}
            </div>
            <div style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.4 }}>
              <strong style={{ color: hook.color }}>Когда:</strong> {hook.when}
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {[
              { key: 'example', label: 'Пример' },
              { key: 'tips',    label: 'Советы' },
            ].map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} style={{
                background: tab === t.key ? `${hook.color}15` : 'rgba(255,255,255,0.04)',
                border: `1px solid ${tab === t.key ? hook.color + '45' : 'rgba(255,255,255,0.08)'}`,
                borderRadius: '980px', padding: '0.25rem 0.85rem',
                color: tab === t.key ? hook.color : 'rgba(255,255,255,0.4)',
                fontSize: '0.72rem', fontWeight: tab === t.key ? 700 : 400,
                cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s',
              }}>{t.label}</button>
            ))}
          </div>

          {/* Content */}
          {tab === 'example' ? (
            <div style={{
              flex: 1, background: '#0d0d0d',
              border: '1px solid rgba(255,255,255,0.06)',
              borderTop: `2px solid ${hook.color}`,
              borderRadius: 14, overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
              transition: 'border-color 0.3s',
            }}>
              <div style={{ display: 'flex', gap: 5, padding: '7px 10px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                {['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} style={{ width: 9, height: 9, borderRadius: '50%', background: c }}/>)}
              </div>
              <pre style={{
                flex: 1, margin: 0, padding: '0.85rem 1rem', overflow: 'auto',
                fontFamily: "'SF Mono','Fira Code',monospace",
                fontSize: '0.69rem', lineHeight: 1.7,
                color: 'rgba(255,255,255,0.7)',
              }}>{hook.example}</pre>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {hook.tips.map((tip, i) => (
                <div key={i} style={{
                  background: `${hook.color}08`, border: `1px solid ${hook.color}20`,
                  borderRadius: 10, padding: '0.65rem 0.9rem',
                  display: 'flex', alignItems: 'flex-start', gap: '0.6rem',
                  fontSize: '0.77rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5,
                  animation: `fadeUp 0.2s ease ${i * 0.06}s both`,
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: hook.color, flexShrink: 0, marginTop: 5 }}/>
                  {tip}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  )
}
