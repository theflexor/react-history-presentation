import { useEffect, useState } from 'react'

const stats = [
  { label: 'npm загрузок / нед', final: 25, suffix: 'M+', color: '#2997ff' },
  { label: 'GitHub Stars',       final: 230, suffix: 'K+', color: '#bf5af2' },
  { label: 'Сайтов в продакшне', final: 10,  suffix: 'M+', color: '#30d158' },
  { label: 'Вакансий (рынок)',   final: 1,   suffix: '#1',  color: '#ff9f0a', noNum: true },
]

const pros = [
  { icon: '⚡', title: 'Производительность',   text: 'Virtual DOM + Concurrent Mode = плавный UI при любой нагрузке',       color: '#2997ff' },
  { icon: '🧩', title: 'Компонентность',        text: 'Разбивай UI на независимые блоки — переиспользование из коробки',       color: '#bf5af2' },
  { icon: '🌍', title: 'Огромное комьюнити',    text: 'Миллионы девов, тысячи либ, ответ на Stack Overflow уже есть',          color: '#30d158' },
  { icon: '🔧', title: 'Гибкость',              text: 'Только UI-слой. Роутинг, стейт, стили — выбираешь сам',                 color: '#ff9f0a' },
  { icon: '📱', title: 'React Native',           text: 'Те же знания → iOS и Android без нативного кода',                       color: '#ff375f' },
  { icon: '🚀', title: 'Meta поддержка',         text: 'Разработан в Facebook, используется Meta, долгосрочный roadmap',        color: '#64d2ff' },
]

function AnimatedNumber({ final, suffix, noNum, color, start }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!start) return
    if (noNum) return
    let cur = 0
    const step = Math.max(1, Math.ceil(final / 60))
    const t = setInterval(() => {
      cur = Math.min(cur + step, final)
      setVal(cur)
      if (cur >= final) clearInterval(t)
    }, 16)
    return () => clearInterval(t)
  }, [start, final, noNum])

  return (
    <span style={{ color, fontVariantNumeric: 'tabular-nums' }}>
      {noNum ? suffix : `${val}${suffix}`}
    </span>
  )
}

export default function WhyReactSlide() {
  const [started, setStarted] = useState(false)
  const [proVisible, setProVisible] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setStarted(true), 100)
    let i = 0
    const t2 = setInterval(() => {
      i++
      setProVisible(i)
      if (i >= pros.length) clearInterval(t2)
    }, 120)
    return () => { clearTimeout(t1); clearInterval(t2) }
  }, [])

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '2rem 4rem', height: '100%', gap: '1.25rem',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* ambient */}
      <div style={{
        position: 'absolute', top: '-30%', right: '-15%', width: '55vw', height: '55vw',
        background: 'radial-gradient(ellipse, rgba(41,151,255,0.06) 0%, transparent 65%)',
        pointerEvents: 'none',
      }}/>

      <h2 style={{
        fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em',
        color: '#f5f5f7', position: 'relative',
        paddingBottom: '0.6rem',
      }}>
        Почему React?
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#2997ff', borderRadius: 1 }}/>
      </h2>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: '0.875rem' }}>
        {stats.map((s, i) => (
          <div key={s.label} style={{
            flex: 1,
            background: 'rgba(255,255,255,0.035)',
            border: `1px solid rgba(255,255,255,0.07)`,
            borderTop: `2px solid ${s.color}`,
            borderRadius: 16, padding: '0.9rem 1rem',
            textAlign: 'center',
            opacity: started ? 1 : 0,
            transform: started ? 'translateY(0)' : 'translateY(16px)',
            transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
          }}>
            <div style={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1 }}>
              <AnimatedNumber {...s} start={started} />
            </div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', fontWeight: 500, marginTop: 4 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Pro cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', flex: 1 }}>
        {pros.map((p, i) => (
          <div key={p.title} style={{
            background: `${p.color}0d`,
            border: `1px solid ${p.color}22`,
            borderRadius: 16, padding: '1rem 1.1rem',
            display: 'flex', flexDirection: 'column', gap: '0.35rem',
            opacity: i < proVisible ? 1 : 0,
            transform: i < proVisible ? 'scale(1)' : 'scale(0.92)',
            transition: `opacity 0.4s ease, transform 0.4s ease`,
          }}>
            <span style={{ fontSize: '1.4rem' }}>{p.icon}</span>
            <strong style={{ color: '#f5f5f7', fontSize: '0.88rem', letterSpacing: '-0.01em', fontWeight: 600 }}>
              {p.title}
            </strong>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', lineHeight: 1.55, margin: 0 }}>
              {p.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
