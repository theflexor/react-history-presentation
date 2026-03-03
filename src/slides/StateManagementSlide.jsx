import { useState } from 'react'

const SOLUTIONS = [
  {
    name: 'useState',
    color: '#2997ff',
    icon: '📦',
    complexity: 1,
    boilerplate: 1,
    scalability: 1,
    when: 'Локальный стейт одного компонента',
    pros: ['Встроен в React', 'Просто и понятно', 'Нет зависимостей'],
    cons: ['Только локально', 'Props drilling при передаче вниз'],
    code: `const [count, setCount] = useState(0)
const [user, setUser] = useState(null)

// Проблема: нужно передать count вниз
// через много компонентов = props drilling`,
    badge: 'Встроен',
  },
  {
    name: 'useReducer',
    color: '#ff9f0a',
    icon: '🔄',
    complexity: 2,
    boilerplate: 3,
    scalability: 2,
    when: 'Сложный локальный стейт с логикой',
    pros: ['Встроен в React', 'Предсказуемые обновления', 'Легко тестировать reducer'],
    cons: ['Больше кода', 'Всё ещё локально'],
    code: `const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD': return [...state, action.item]
    case 'REMOVE': return state.filter(
      i => i.id !== action.id
    )
    default: return state
  }
}

const [todos, dispatch] = useReducer(reducer, [])
dispatch({ type: 'ADD', item: newTodo })`,
    badge: 'Встроен',
  },
  {
    name: 'Context + useReducer',
    color: '#64d2ff',
    icon: '🌐',
    complexity: 3,
    boilerplate: 4,
    scalability: 3,
    when: 'Глобальный стейт без лишних зависимостей',
    pros: ['Встроен в React', 'Глобальный доступ', 'Хорошо для medium apps'],
    cons: ['Производительность (все потребители ре-рендерятся)', 'Много boilerplate'],
    code: `const StoreCtx = createContext(null)

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, init)
  return (
    <StoreCtx.Provider value={{ state, dispatch }}>
      {children}
    </StoreCtx.Provider>
  )
}

// В компоненте:
const { state, dispatch } = useContext(StoreCtx)`,
    badge: 'Встроен',
  },
  {
    name: 'Zustand',
    color: '#30d158',
    icon: '🐻',
    complexity: 1,
    boilerplate: 1,
    scalability: 4,
    when: 'Глобальный стейт — просто и быстро',
    pros: ['Минимальный API', 'Нет Provider', 'Отличная производительность', 'TypeScript friendly'],
    cons: ['Внешняя зависимость', 'Менее структурировано для больших команд'],
    code: `import { create } from 'zustand'

const useStore = create((set) => ({
  count: 0,
  user: null,
  increment: () => set(s => ({ count: s.count + 1 })),
  setUser: (user) => set({ user }),
}))

// В компоненте — без Provider!
function Counter() {
  const { count, increment } = useStore()
  return <button onClick={increment}>{count}</button>
}`,
    badge: '~1KB',
  },
  {
    name: 'Redux Toolkit',
    color: '#bf5af2',
    icon: '🏗️',
    complexity: 4,
    boilerplate: 3,
    scalability: 5,
    when: 'Большие enterprise приложения',
    pros: ['Строгая структура', 'DevTools', 'Time-travel debugging', 'Большая экосистема'],
    cons: ['Много концепций (slice, thunk, selector)', 'Избыточно для малых проектов'],
    code: `import { createSlice, configureStore } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: state => { state.value += 1 },
    decrement: state => { state.value -= 1 },
  },
})

const store = configureStore({
  reducer: { counter: counterSlice.reducer }
})

// useSelector + useDispatch в компонентах`,
    badge: 'Enterprise',
  },
]

const RATING_LABELS = ['', 'Минимально', 'Просто', 'Средне', 'Сложно', 'Максимум']

function RatingBar({ value, max = 5, color }) {
  return (
    <div style={{ display: 'flex', gap: 3 }}>
      {Array.from({ length: max }, (_, i) => (
        <div key={i} style={{
          width: 14, height: 6, borderRadius: 3,
          background: i < value ? color : 'rgba(255,255,255,0.08)',
          transition: 'background 0.3s',
        }}/>
      ))}
    </div>
  )
}

export default function StateManagementSlide() {
  const [active, setActive] = useState(0)
  const [tab, setTab] = useState('code')
  const sol = SOLUTIONS[active]

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '0.85rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-20%', left: '-5%', width: '50vw', height: '50vw',
        background: `radial-gradient(ellipse, ${sol.color}06 0%, transparent 65%)`,
        pointerEvents: 'none', transition: 'background 0.4s',
      }}/>

      <h2 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem', margin: 0 }}>
        Управление стейтом
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: sol.color, borderRadius: 1, transition: 'background 0.3s' }}/>
      </h2>

      <div style={{ display: 'flex', gap: '1rem', flex: 1, minHeight: 0 }}>

        {/* Solution list */}
        <div style={{ width: 190, display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          {SOLUTIONS.map((s, i) => (
            <button key={i} onClick={() => { setActive(i); setTab('code') }} style={{
              background: i === active ? `${s.color}15` : 'rgba(255,255,255,0.03)',
              border: `1px solid ${i === active ? s.color + '45' : 'rgba(255,255,255,0.07)'}`,
              borderRadius: 10, padding: '0.55rem 0.85rem',
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', gap: '0.6rem',
              transition: 'all 0.2s', textAlign: 'left',
            }}>
              <span style={{ fontSize: '1rem' }}>{s.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{
                    fontSize: '0.78rem', fontWeight: 700,
                    color: i === active ? s.color : 'rgba(255,255,255,0.7)',
                    fontFamily: "'SF Mono','Fira Code',monospace",
                  }}>{s.name}</span>
                  <span style={{
                    fontSize: '0.58rem', fontWeight: 700, color: s.color,
                    background: `${s.color}15`, borderRadius: '980px',
                    padding: '0.05rem 0.4rem', border: `1px solid ${s.color}30`,
                  }}>{s.badge}</span>
                </div>
                <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', marginTop: 1, lineHeight: 1.3 }}>{s.when}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Detail */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem', minHeight: 0 }}>

          {/* Metrics */}
          <div style={{
            background: `${sol.color}08`, border: `1px solid ${sol.color}25`,
            borderRadius: 12, padding: '0.7rem 1rem',
            display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem',
          }}>
            {[
              { label: 'Сложность', value: sol.complexity },
              { label: 'Boilerplate', value: sol.boilerplate },
              { label: 'Масштаб', value: sol.scalability },
            ].map(m => (
              <div key={m.label}>
                <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)', marginBottom: 4 }}>{m.label}</div>
                <RatingBar value={m.value} color={sol.color} />
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {[
              { key: 'code', label: 'Код' },
              { key: 'pros', label: 'Плюсы/Минусы' },
            ].map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} style={{
                background: tab === t.key ? `${sol.color}15` : 'rgba(255,255,255,0.04)',
                border: `1px solid ${tab === t.key ? sol.color + '45' : 'rgba(255,255,255,0.08)'}`,
                borderRadius: '980px', padding: '0.25rem 0.85rem',
                color: tab === t.key ? sol.color : 'rgba(255,255,255,0.4)',
                fontSize: '0.72rem', fontWeight: tab === t.key ? 700 : 400,
                cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s',
              }}>{t.label}</button>
            ))}
          </div>

          {tab === 'code' ? (
            <div style={{
              flex: 1, background: '#0d0d0d',
              border: '1px solid rgba(255,255,255,0.06)',
              borderTop: `2px solid ${sol.color}`,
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
              }}>{sol.code}</pre>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
              {[
                { items: sol.pros, label: '✅ Плюсы', color: '#30d158' },
                { items: sol.cons, label: '❌ Минусы', color: '#ff375f' },
              ].map(group => (
                <div key={group.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{
                    fontSize: '0.7rem', fontWeight: 700, color: group.color,
                    background: `${group.color}12`, border: `1px solid ${group.color}30`,
                    borderRadius: '980px', padding: '0.2rem 0.75rem', width: 'fit-content',
                  }}>{group.label}</div>
                  {group.items.map((item, i) => (
                    <div key={i} style={{
                      background: `${group.color}06`, border: `1px solid ${group.color}15`,
                      borderRadius: 8, padding: '0.5rem 0.75rem',
                      fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.4,
                      animation: `fadeUp 0.2s ease ${i * 0.07}s both`,
                    }}>{item}</div>
                  ))}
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
