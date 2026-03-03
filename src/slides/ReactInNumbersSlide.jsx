import { useState, useEffect, useRef } from 'react'

const STATS = [
  {
    number: 228,
    suffix: 'K',
    label: 'GitHub Stars',
    sub: 'самый популярный UI фреймворк',
    color: '#2997ff',
    icon: '⭐',
    detail: 'React обогнал Vue, Angular и все остальные',
  },
  {
    number: 25,
    suffix: 'M+',
    label: 'npm загрузок / неделю',
    sub: 'каждую неделю, без остановки',
    color: '#30d158',
    icon: '📦',
    detail: 'Для сравнения: Vue ~4.5M, Angular ~3.2M',
  },
  {
    number: 13,
    suffix: '',
    label: 'лет в продакшене',
    sub: 'Facebook запустил React в 2013 году',
    color: '#bf5af2',
    icon: '🎂',
    detail: 'И продолжает активно развиваться',
  },
  {
    number: 3,
    suffix: 'M+',
    label: 'сайтов используют React',
    sub: 'среди топ 10 000 сайтов мира',
    color: '#ff9f0a',
    icon: '🌐',
    detail: 'Facebook, Instagram, Netflix, Airbnb, Twitter...',
  },
  {
    number: 40,
    suffix: '%',
    label: 'вакансий frontend',
    sub: 'требуют знания React',
    color: '#ff375f',
    icon: '💼',
    detail: 'По данным Stack Overflow Survey 2024',
  },
  {
    number: 100,
    suffix: 'K+',
    label: 'npm пакетов для React',
    sub: 'экосистема компонентов и утилит',
    color: '#64d2ff',
    icon: '🧩',
    detail: 'UI libs, routers, state managers, form libs...',
  },
]

function AnimatedNumber({ target, suffix, color, running }) {
  const [display, setDisplay] = useState(0)
  const rafRef = useRef(null)
  const startRef = useRef(null)

  useEffect(() => {
    if (!running) { setDisplay(0); return }
    startRef.current = null
    const duration = 1200

    const step = (ts) => {
      if (!startRef.current) startRef.current = ts
      const progress = Math.min((ts - startRef.current) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(ease * target))
      if (progress < 1) rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, running])

  return (
    <span style={{ color, fontVariantNumeric: 'tabular-nums' }}>
      {display}{suffix}
    </span>
  )
}

export default function ReactInNumbersSlide() {
  const [visible, setVisible] = useState(0)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      i++
      setVisible(i)
      if (i >= STATS.length) clearInterval(t)
    }, 220)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '1.1rem',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(41,151,255,0.08) 0%, transparent 60%)',
      }}/>

      <h2 style={{
        fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em',
        color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem', margin: 0,
      }}>
        React в цифрах
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#2997ff', borderRadius: 1 }}/>
      </h2>

      {/* Grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0.85rem', flex: 1,
      }}>
        {STATS.map((s, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: hovered === i ? `${s.color}12` : i < visible ? `${s.color}07` : 'rgba(255,255,255,0.02)',
              border: `1px solid ${hovered === i ? s.color + '50' : i < visible ? s.color + '25' : 'rgba(255,255,255,0.06)'}`,
              borderTop: `2px solid ${i < visible ? s.color : 'transparent'}`,
              borderRadius: 18, padding: '1.25rem 1.4rem',
              opacity: i < visible ? 1 : 0,
              transform: i < visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.97)',
              transition: `opacity 0.45s ease ${i * 0.08}s, transform 0.45s ease ${i * 0.08}s, background 0.2s, border-color 0.2s`,
              display: 'flex', flexDirection: 'column', gap: '0.5rem',
              cursor: 'default', position: 'relative', overflow: 'hidden',
            }}
          >
            {/* Shimmer blob */}
            <div style={{
              position: 'absolute', top: '-40%', right: '-20%',
              width: '70%', height: '70%',
              background: `radial-gradient(ellipse, ${s.color}08 0%, transparent 70%)`,
              pointerEvents: 'none',
              opacity: hovered === i ? 1 : 0,
              transition: 'opacity 0.3s',
            }}/>

            {/* Icon + label */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span style={{ fontSize: '1.4rem' }}>{s.icon}</span>
              <span style={{
                fontSize: '0.7rem', fontWeight: 700, color: s.color,
                textTransform: 'uppercase', letterSpacing: '0.08em',
              }}>{s.label}</span>
            </div>

            {/* Big number */}
            <div style={{ fontSize: '2.8rem', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }}>
              <AnimatedNumber target={s.number} suffix={s.suffix} color={s.color} running={i < visible} />
            </div>

            {/* Sub */}
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.4 }}>
              {s.sub}
            </div>

            {/* Detail on hover */}
            {hovered === i && (
              <div style={{
                fontSize: '0.68rem', color: `${s.color}cc`,
                borderTop: `1px solid ${s.color}25`,
                paddingTop: '0.5rem', marginTop: '0.2rem',
                lineHeight: 1.4,
                animation: 'fadeUp 0.2s ease',
              }}>
                {s.detail}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 12, padding: '0.65rem 1.2rem',
        fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)',
        textAlign: 'center',
      }}>
        Данные: npm trends, GitHub, Stack Overflow Survey 2024, W3Techs
      </div>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  )
}
