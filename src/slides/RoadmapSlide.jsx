import { useState, useEffect } from 'react'

const LEVELS = [
  {
    level: 'Junior',
    color: '#30d158',
    months: '0–3 мес',
    topics: [
      { name: 'JSX синтаксис',       done: true },
      { name: 'Компоненты и Props',   done: true },
      { name: 'useState',             done: true },
      { name: 'useEffect базово',     done: true },
      { name: 'Списки и ключи',       done: true },
      { name: 'Условный рендеринг',   done: true },
    ],
    meme: 'Наконец понял зачем key у списков 😤',
  },
  {
    level: 'Middle',
    color: '#2997ff',
    months: '3–12 мес',
    topics: [
      { name: 'React Router',         done: true },
      { name: 'useContext',           done: true },
      { name: 'useReducer',           done: true },
      { name: 'Custom хуки',          done: true },
      { name: 'useMemo / useCallback', done: true },
      { name: 'Error Boundaries',     done: false },
    ],
    meme: 'useCallback везде "на всякий случай" 🤦',
  },
  {
    level: 'Senior',
    color: '#bf5af2',
    months: '1–3 года',
    topics: [
      { name: 'Performance profiling',  done: false },
      { name: 'Concurrent Features',    done: false },
      { name: 'Server Components',      done: false },
      { name: 'Testing (RTL/Vitest)',    done: false },
      { name: 'Архитектура приложений', done: false },
      { name: 'Next.js / Remix',        done: false },
    ],
    meme: 'Объясняет почему useMemo здесь лишний 🧙',
  },
  {
    level: 'Expert',
    color: '#ff9f0a',
    months: '3+ года',
    topics: [
      { name: 'React Internals / Fiber', done: false },
      { name: 'Custom рендереры',        done: false },
      { name: 'Compiler (React 19+)',    done: false },
      { name: 'Вклад в open source',     done: false },
      { name: 'Design Systems',          done: false },
      { name: 'Mentoring',               done: false },
    ],
    meme: 'Читает исходники React для развлечения 🤯',
  },
]

export default function RoadmapSlide() {
  const [visible, setVisible] = useState(0)
  const [hoveredLevel, setHoveredLevel] = useState(null)

  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      i++
      setVisible(i)
      if (i >= LEVELS.length) clearInterval(t)
    }, 180)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '1.1rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 120%, rgba(191,90,242,0.07) 0%, transparent 60%)',
      }}/>

      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <h2 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem' }}>
          Roadmap React-разработчика
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#bf5af2', borderRadius: 1 }}/>
        </h2>
        <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)' }}>наведи на уровень</span>
      </div>

      {/* Горизонтальный прогресс */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 0, position: 'relative' }}>
        {LEVELS.map((l, i) => (
          <div key={l.level} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
              background: i < visible ? `${l.color}25` : 'rgba(255,255,255,0.06)',
              border: `2px solid ${i < visible ? l.color : 'rgba(255,255,255,0.1)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.72rem', fontWeight: 800, color: i < visible ? l.color : 'rgba(255,255,255,0.2)',
              boxShadow: i < visible ? `0 0 12px ${l.color}44` : 'none',
              transition: 'all 0.4s ease',
              zIndex: 1,
            }}>
              {i + 1}
            </div>
            {i < LEVELS.length - 1 && (
              <div style={{
                flex: 1, height: 2,
                background: i < visible - 1
                  ? `linear-gradient(90deg, ${l.color}, ${LEVELS[i+1].color})`
                  : 'rgba(255,255,255,0.07)',
                transition: 'background 0.4s ease',
              }}/>
            )}
          </div>
        ))}
      </div>

      {/* Карточки уровней */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem', flex: 1 }}>
        {LEVELS.map((l, i) => (
          <div key={l.level}
            onMouseEnter={() => setHoveredLevel(i)}
            onMouseLeave={() => setHoveredLevel(null)}
            style={{
              background: hoveredLevel === i ? `${l.color}10` : i < visible ? `${l.color}07` : 'rgba(255,255,255,0.02)',
              border: `1px solid ${hoveredLevel === i ? l.color + '44' : i < visible ? l.color + '22' : 'rgba(255,255,255,0.06)'}`,
              borderTop: `2px solid ${i < visible ? l.color : 'transparent'}`,
              borderRadius: 16, padding: '1rem',
              opacity: i < visible ? 1 : 0,
              transform: i < visible ? 'translateY(0)' : 'translateY(20px)',
              transition: `opacity 0.4s ease ${i*0.1}s, transform 0.4s ease ${i*0.1}s, background 0.2s, border-color 0.2s`,
              display: 'flex', flexDirection: 'column', gap: '0.6rem',
              cursor: 'default',
            }}>
            {/* Header */}
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: l.color, letterSpacing: '-0.02em' }}>{l.level}</div>
              <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>{l.months}</div>
            </div>

            {/* Топики */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', flex: 1 }}>
              {l.topics.map((t, j) => (
                <div key={j} style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  fontSize: '0.73rem',
                  color: t.done ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.35)',
                }}>
                  <div style={{
                    width: 14, height: 14, borderRadius: 4, flexShrink: 0,
                    background: t.done ? `${l.color}25` : 'rgba(255,255,255,0.06)',
                    border: `1px solid ${t.done ? l.color + '55' : 'rgba(255,255,255,0.1)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.55rem', color: l.color,
                  }}>
                    {t.done ? '✓' : ''}
                  </div>
                  {t.name}
                </div>
              ))}
            </div>

            {/* Мем */}
            {hoveredLevel === i && (
              <div style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 8, padding: '0.4rem 0.6rem',
                fontSize: '0.65rem', color: 'rgba(255,255,255,0.45)',
                fontStyle: 'italic', lineHeight: 1.4,
                animation: 'fadeUp 0.2s ease',
              }}>
                {l.meme}
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  )
}
