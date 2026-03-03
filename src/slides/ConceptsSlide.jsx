import { useState } from 'react'

const concepts = [
  {
    title: 'JSX',
    icon: '</>',
    color: '#2997ff',
    desc: 'JavaScript + XML синтаксис. Пишешь HTML прямо в JS — браузер получает React.createElement()',
    back: `// JSX компилируется в:
const el = React.createElement(
  'h1',
  { className: 'title' },
  'Hello World'
)

// Что равно:
const el = <h1 className="title">
  Hello World
</h1>`,
  },
  {
    title: 'Компоненты',
    icon: '⬡',
    color: '#bf5af2',
    desc: 'Переиспользуемые блоки UI. Функция принимает props и возвращает JSX',
    back: `function Button({ label, onClick }) {
  return (
    <button onClick={onClick}>
      {label}
    </button>
  )
}

// Использование:
<Button label="Нажми" onClick={fn} />`,
  },
  {
    title: 'Props',
    icon: '→',
    color: '#ff9f0a',
    desc: 'Данные передаются сверху вниз от родителя к ребёнку. Всегда read-only!',
    back: `// Родитель передаёт:
<UserCard
  name="Алибек"
  age={22}
  isAdmin={true}
/>

// Ребёнок читает:
function UserCard({ name, age, isAdmin }) {
  return <div>{name} {age}</div>
}`,
  },
  {
    title: 'State',
    icon: '◉',
    color: '#30d158',
    desc: 'Локальное состояние компонента. При изменении React перерисовывает UI',
    back: `function Counter() {
  const [count, setCount] = useState(0)

  // Обновление → ре-рендер
  return (
    <button onClick={() =>
      setCount(c => c + 1)
    }>
      Нажато: {count}
    </button>
  )
}`,
  },
  {
    title: 'Хуки',
    icon: '⚓',
    color: '#64d2ff',
    desc: 'Функции use*() подключают возможности React в функциональных компонентах',
    back: `useState()    // локальный стейт
useEffect()   // side effects
useRef()      // ссылка на DOM
useMemo()     // кэш вычислений
useCallback() // кэш функций
useContext()  // глобальный контекст
useReducer()  // сложный стейт
useId()       // уникальные ID`,
  },
  {
    title: 'Virtual DOM',
    icon: '⚡',
    color: '#ff375f',
    desc: 'React сравнивает деревья (diffing) и обновляет только изменившиеся узлы',
    back: `// React держит 2 дерева:
oldTree = { div > span("0") }
newTree = { div > span("1") }

// Diff находит изменение:
// span.textContent: "0" → "1"

// Патч только этого узла:
domSpan.textContent = "1"
// ✓ Остальной DOM не тронут`,
  },
]

function FlipCard({ c, idx }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      onClick={() => setFlipped(f => !f)}
      style={{
        perspective: '1000px',
        cursor: 'pointer',
        animationDelay: `${idx * 0.07}s`,
      }}
    >
      <div style={{
        position: 'relative',
        width: '100%', height: '100%',
        transformStyle: 'preserve-3d',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transition: 'transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        {/* Front */}
        <div style={{
          position: 'absolute', inset: 0,
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          background: `${c.color}0d`,
          border: `1px solid ${c.color}25`,
          borderRadius: 16, padding: '1.1rem',
          display: 'flex', flexDirection: 'column', gap: '0.4rem',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span style={{
              fontFamily: "'SF Mono','Fira Code',monospace",
              fontSize: '1.3rem', fontWeight: 800,
              color: c.color,
            }}>{c.icon}</span>
            <span style={{
              fontSize: '0.6rem', color: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '980px', padding: '0.1rem 0.45rem',
              fontWeight: 500,
            }}>нажми</span>
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.02em' }}>
            {c.title}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.55, flex: 1 }}>
            {c.desc}
          </div>
          <div style={{
            width: '100%', height: 2, borderRadius: 1,
            background: `linear-gradient(90deg, ${c.color}60, transparent)`,
            marginTop: 'auto',
          }}/>
        </div>

        {/* Back */}
        <div style={{
          position: 'absolute', inset: 0,
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          background: '#0d0d0d',
          border: `1px solid ${c.color}40`,
          borderTop: `2px solid ${c.color}`,
          borderRadius: 16, padding: '0.85rem 1rem',
          overflow: 'hidden',
        }}>
          <div style={{
            fontSize: '0.6rem', color: c.color, fontWeight: 700,
            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem',
          }}>
            {c.title} — пример
          </div>
          <pre style={{
            margin: 0, fontFamily: "'SF Mono','Fira Code',monospace",
            fontSize: '0.66rem', lineHeight: 1.65,
            color: 'rgba(255,255,255,0.7)',
            whiteSpace: 'pre-wrap',
          }}>
            {c.back}
          </pre>
        </div>
      </div>
    </div>
  )
}

export default function ConceptsSlide() {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '2rem 4rem', height: '100%', gap: '1.25rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <h2 style={{
          fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7',
          position: 'relative', paddingBottom: '0.6rem',
        }}>
          Основные концепции
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#2997ff', borderRadius: 1 }}/>
        </h2>
        <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem' }}>
          нажми на карточку → увидишь код
        </span>
      </div>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0.875rem', flex: 1,
      }}>
        {concepts.map((c, i) => (
          <FlipCard key={c.title} c={c} idx={i} />
        ))}
      </div>
    </div>
  )
}
