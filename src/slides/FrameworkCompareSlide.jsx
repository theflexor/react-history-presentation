import { useState, useEffect } from 'react'

const FRAMEWORKS = [
  { name: 'React',   color: '#61dafb', icon: '⚛️', year: 2013, creator: 'Meta' },
  { name: 'Vue',     color: '#42b883', icon: '💚', year: 2014, creator: 'Evan You' },
  { name: 'Angular', color: '#dd0031', icon: '🔺', year: 2016, creator: 'Google' },
  { name: 'Svelte',  color: '#ff3e00', icon: '🔥', year: 2019, creator: 'Rich Harris' },
]

const CRITERIA = [
  {
    name: 'Размер бандла',
    unit: 'KB min+gz',
    values: { React: 45, Vue: 33, Angular: 62, Svelte: 8 },
    lowerBetter: true,
    desc: 'Размер библиотеки после минификации и gzip',
  },
  {
    name: 'Популярность',
    unit: 'npm/нед (M)',
    values: { React: 25, Vue: 4.5, Angular: 3.2, Svelte: 0.7 },
    lowerBetter: false,
    desc: 'Загрузки из npm в неделю (2024)',
  },
  {
    name: 'Кривая обучения',
    unit: '1-10 (легче = лучше)',
    values: { React: 6, Vue: 4, Angular: 9, Svelte: 3 },
    lowerBetter: true,
    desc: '1 = легко освоить, 10 = долго учить',
  },
  {
    name: 'Производительность',
    unit: 'benchmark score',
    values: { React: 82, Vue: 87, Angular: 75, Svelte: 96 },
    lowerBetter: false,
    desc: 'js-framework-benchmark (выше = быстрее)',
  },
  {
    name: 'GitHub Stars',
    unit: 'K',
    values: { React: 228, Vue: 208, Angular: 96, Svelte: 79 },
    lowerBetter: false,
    desc: 'Звёзды на GitHub (тысячи)',
  },
  {
    name: 'Экосистема',
    unit: 'npm пакетов (K)',
    values: { React: 400, Vue: 80, Angular: 90, Svelte: 12 },
    lowerBetter: false,
    desc: 'Количество пакетов в npm',
  },
]

function Bar({ value, max, color, animated }) {
  const pct = (value / max) * 100

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
      <div style={{
        flex: 1, height: 8, background: 'rgba(255,255,255,0.07)',
        borderRadius: 4, overflow: 'hidden',
      }}>
        <div style={{
          height: '100%', borderRadius: 4,
          background: color,
          width: animated ? `${pct}%` : '0%',
          transition: 'width 0.7s cubic-bezier(0.4,0,0.2,1)',
          boxShadow: `0 0 8px ${color}55`,
        }}/>
      </div>
      <span style={{
        fontSize: '0.72rem', fontVariantNumeric: 'tabular-nums',
        color: 'rgba(255,255,255,0.5)', minWidth: 32, textAlign: 'right',
      }}>{value}</span>
    </div>
  )
}

export default function FrameworkCompareSlide() {
  const [animated, setAnimated] = useState(false)
  const [activeCrit, setActiveCrit] = useState(null)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '1rem',
      overflow: 'hidden', position: 'relative',
    }}>
      <div style={{
        position: 'absolute', bottom: '-20%', right: '-10%', width: '50vw', height: '50vw',
        background: 'radial-gradient(ellipse, rgba(97,218,251,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      <h2 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem' }}>
        React vs Vue vs Angular vs Svelte
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#61dafb', borderRadius: 1 }}/>
      </h2>

      {/* Шапка фреймворков */}
      <div style={{ display: 'grid', gridTemplateColumns: '180px repeat(4, 1fr)', gap: '0.5rem', alignItems: 'center' }}>
        <div/>
        {FRAMEWORKS.map(f => (
          <div key={f.name} style={{
            textAlign: 'center',
            background: `${f.color}10`,
            border: `1px solid ${f.color}30`,
            borderRadius: 12, padding: '0.6rem 0.25rem',
          }}>
            <div style={{ fontSize: '1.4rem' }}>{f.icon}</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: f.color, letterSpacing: '-0.01em' }}>{f.name}</div>
            <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)' }}>{f.creator} · {f.year}</div>
          </div>
        ))}
      </div>

      {/* Критерии */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        {CRITERIA.map(crit => {
          const vals = crit.values
          const maxVal = Math.max(...Object.values(vals))
          const bestVal = crit.lowerBetter ? Math.min(...Object.values(vals)) : maxVal

          return (
            <div key={crit.name}
              onMouseEnter={() => setActiveCrit(crit.name)}
              onMouseLeave={() => setActiveCrit(null)}
              style={{
                display: 'grid', gridTemplateColumns: '180px repeat(4, 1fr)',
                gap: '0.5rem', alignItems: 'center',
                background: activeCrit === crit.name ? 'rgba(255,255,255,0.04)' : 'transparent',
                borderRadius: 8, padding: '0.35rem 0.5rem',
                transition: 'background 0.2s', cursor: 'default',
              }}>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#f5f5f7' }}>{crit.name}</div>
                <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)' }}>{crit.unit}</div>
              </div>
              {FRAMEWORKS.map(f => {
                const val = vals[f.name]
                const isBest = val === bestVal
                return (
                  <div key={f.name} style={{ position: 'relative' }}>
                    {isBest && (
                      <div style={{
                        position: 'absolute', top: -8, right: 0,
                        fontSize: '0.6rem', fontWeight: 700, color: '#30d158',
                        background: 'rgba(48,209,88,0.12)', borderRadius: '980px',
                        padding: '0.05rem 0.4rem',
                      }}>ЛУЧШИЙ</div>
                    )}
                    <Bar value={val} max={maxVal} color={f.color} animated={animated} />
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>

      {/* Вердикт */}
      <div style={{
        background: 'rgba(97,218,251,0.08)', border: '1px solid rgba(97,218,251,0.2)',
        borderRadius: 12, padding: '0.65rem 1.1rem',
        display: 'flex', gap: '2rem', justifyContent: 'center',
        fontSize: '0.78rem',
      }}>
        <span>⚛️ <strong style={{ color: '#61dafb' }}>React</strong> — самый популярный</span>
        <span>💚 <strong style={{ color: '#42b883' }}>Vue</strong> — самый простой</span>
        <span>🔺 <strong style={{ color: '#dd0031' }}>Angular</strong> — enterprise</span>
        <span>🔥 <strong style={{ color: '#ff3e00' }}>Svelte</strong> — самый быстрый</span>
      </div>
    </div>
  )
}
