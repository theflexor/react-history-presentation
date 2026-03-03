import { useEffect, useState } from 'react'

const VERSIONS = [
  { v: 'React 18', year: '2022', headline: 'Concurrent Mode', sub: 'useTransition, Suspense, автобатчинг', color: '#2997ff', icon: '⚡', big: false },
  { v: 'React 19', year: '2024', headline: 'Server Components', sub: 'Actions, use(), форки серверного рендеринга', color: '#bf5af2', icon: '🚀', big: false },
  { v: 'React ?', year: '202?', headline: 'Compiler', sub: 'Авто-мемоизация, конец useMemo/useCallback', color: '#ff9f0a', icon: '🧠', big: false },
]

const MEMES = [
  {
    top: 'Angular разработчики в 2013:',
    bottom: '"React не переживёт год"',
    emoji: '😂',
    sub: 'React сегодня: 25M загрузок в неделю',
    color: '#ff375f',
  },
  {
    top: 'Senior dev, который учил класс-компоненты 3 года:',
    bottom: '"Вышли хуки"',
    emoji: '😭',
    sub: 'Придётся переписать всё резюме',
    color: '#ff9f0a',
  },
  {
    top: 'Менеджер на митинге:',
    bottom: '"Просто добавьте один компонент"',
    emoji: '🙂',
    sub: '→ 3 новых контекста, 2 кастомных хука, 5 PR',
    color: '#2997ff',
  },
]

function Particle({ delay, x, color }) {
  return (
    <div style={{
      position: 'absolute',
      left: `${x}%`, bottom: '-10px',
      width: 4, height: 4, borderRadius: '50%',
      background: color, opacity: 0,
      animation: `rise 3s ease-out ${delay}s infinite`,
    }}/>
  )
}

export default function History4Slide() {
  const [memeIdx, setMemeIdx] = useState(0)
  const [memeVisible, setMemeVisible] = useState(true)
  const [versionsVisible, setVersionsVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVersionsVisible(true), 200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    let innerT
    const t = setInterval(() => {
      setMemeVisible(false)
      innerT = setTimeout(() => {
        setMemeIdx(i => (i + 1) % MEMES.length)
        setMemeVisible(true)
      }, 300)
    }, 3500)
    return () => { clearInterval(t); clearTimeout(innerT) }
  }, [])

  const meme = MEMES[memeIdx]

  const particles = Array.from({ length: 12 }, (_, i) => ({
    delay: i * 0.25,
    x: 5 + i * 8,
    color: ['#2997ff','#bf5af2','#30d158','#ff9f0a'][i % 4],
  }))

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', gap: '1.25rem', overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Частицы */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {particles.map((p, i) => <Particle key={i} {...p} />)}
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em',
          color: '#bf5af2', textTransform: 'uppercase', marginBottom: '0.4rem',
        }}>
          Глава IV  ·  2022 — сегодня
        </div>
        <h2 style={{
          fontSize: '2.6rem', fontWeight: 800, letterSpacing: '-0.04em',
          background: 'linear-gradient(135deg, #fff 40%, rgba(255,255,255,0.4))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text', lineHeight: 1.1,
        }}>
          Настоящее и будущее
        </h2>
      </div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: '1.25rem', flex: 1, minHeight: 0 }}>

        {/* Версии */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
          {VERSIONS.map((ver, i) => (
            <div key={ver.v} style={{
              background: `${ver.color}0d`,
              border: `1px solid ${ver.color}33`,
              borderLeft: `3px solid ${ver.color}`,
              borderRadius: '14px', padding: '1rem 1.25rem',
              display: 'flex', alignItems: 'center', gap: '1rem',
              opacity: versionsVisible ? 1 : 0,
              transform: versionsVisible ? 'translateX(0)' : 'translateX(-30px)',
              transition: `opacity 0.5s ease ${i * 0.15}s, transform 0.5s ease ${i * 0.15}s`,
            }}>
              <div style={{ fontSize: '2rem', flexShrink: 0 }}>{ver.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', marginBottom: 2 }}>
                  <span style={{ color: ver.color, fontWeight: 800, fontSize: '1rem' }}>{ver.v}</span>
                  <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.72rem' }}>{ver.year}</span>
                </div>
                <div style={{ color: '#f5f5f7', fontWeight: 600, fontSize: '0.88rem' }}>{ver.headline}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem' }}>{ver.sub}</div>
              </div>
              {ver.v === 'React ?' && (
                <div style={{
                  background: 'rgba(255,159,10,0.15)',
                  border: '1px solid rgba(255,159,10,0.3)',
                  borderRadius: '980px', padding: '0.2rem 0.6rem',
                  fontSize: '0.62rem', fontWeight: 700, color: '#ff9f0a',
                  letterSpacing: '0.06em',
                }}>
                  СКОРО
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Мем карусель */}
        <div style={{
          width: '280px', flexShrink: 0,
          display: 'flex', flexDirection: 'column', gap: '0.75rem',
        }}>
          <div style={{
            fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em',
            color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase',
          }}>
            Мемы недели
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px', padding: '1.25rem',
            flex: 1, display: 'flex', flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: memeVisible ? 1 : 0,
            transform: memeVisible ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(8px)',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
          }}>
            <div>
              <div style={{
                fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)',
                marginBottom: '0.75rem', lineHeight: 1.5,
              }}>
                {meme.top}
              </div>
              <div style={{
                fontSize: '3.5rem', textAlign: 'center',
                margin: '0.5rem 0', lineHeight: 1,
              }}>
                {meme.emoji}
              </div>
              <div style={{
                fontSize: '0.88rem', color: '#f5f5f7',
                fontWeight: 600, lineHeight: 1.4, marginBottom: '0.75rem',
                fontStyle: 'italic',
              }}>
                "{meme.bottom}"
              </div>
            </div>
            <div style={{
              background: `${meme.color}18`,
              border: `1px solid ${meme.color}33`,
              borderRadius: '10px', padding: '0.5rem 0.75rem',
              fontSize: '0.72rem', color: meme.color, fontWeight: 500,
            }}>
              {meme.sub}
            </div>
          </div>

          {/* Индикаторы */}
          <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
            {MEMES.map((_, i) => (
              <div key={i} style={{
                width: i === memeIdx ? 18 : 6, height: 6, borderRadius: '3px',
                background: i === memeIdx ? '#2997ff' : 'rgba(255,255,255,0.15)',
                transition: 'all 0.3s ease',
              }}/>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes rise {
          0%   { opacity: 0; transform: translateY(0) scale(1); }
          20%  { opacity: 0.6; }
          100% { opacity: 0; transform: translateY(-100vh) scale(0.3); }
        }
      `}</style>
    </div>
  )
}
