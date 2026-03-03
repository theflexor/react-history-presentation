import { useEffect, useState } from 'react'

const TWEETS = [
  { user: 'devguy_2013', avatar: '😤', text: 'wtf is JSX?? HTML в JavaScript?? это безумие', likes: 847, time: '14 May 2013' },
  { user: 'php_enjoyer', avatar: '🤬', text: 'React нарушает separation of concerns. это конец веб разработки', likes: 2341, time: '14 May 2013' },
  { user: 'angular_fan', avatar: '😒', text: 'зачем это если есть Angular? очередная поделка от Facebook', likes: 5621, time: '15 May 2013' },
  { user: 'senior_dev_99', avatar: '🧓', text: 'лет через 6 месяцев все забудут про React', likes: 9834, time: '15 May 2013' },
]

export default function History2Slide() {
  const [visible, setVisible] = useState(0)
  const [counterVal, setCounterVal] = useState(0)

  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      i++
      setVisible(i)
      if (i >= TWEETS.length) clearInterval(t)
    }, 500)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const target = 230000
    let cur = 0
    const step = Math.ceil(target / 80)
    const t = setInterval(() => {
      cur = Math.min(cur + step, target)
      setCounterVal(cur)
      if (cur >= target) clearInterval(t)
    }, 20)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      padding: '2rem 4rem', gap: '1.5rem', overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Фоновый градиент */}
      <div style={{
        position: 'absolute', bottom: '-20%', right: '-10%',
        width: '50vw', height: '50vw',
        background: 'radial-gradient(ellipse, rgba(255,55,95,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em',
          color: '#ff375f', textTransform: 'uppercase', marginBottom: '0.5rem',
        }}>
          Глава II  ·  2013  ·  JSConf US
        </div>
        <h2 style={{
          fontSize: '2.8rem', fontWeight: 800, letterSpacing: '-0.04em',
          background: 'linear-gradient(135deg, #fff 40%, rgba(255,255,255,0.4))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text', lineHeight: 1.1,
        }}>
          Интернет в шоке
        </h2>
      </div>

      {/* Счётчик звёзд */}
      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex', gap: '1rem', alignItems: 'center',
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: '14px', padding: '0.75rem 1.25rem',
          display: 'flex', alignItems: 'center', gap: '0.75rem',
        }}>
          <span style={{ fontSize: '1.5rem' }}>⭐</span>
          <div>
            <div style={{
              fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.03em',
              color: '#ff9f0a', fontVariantNumeric: 'tabular-nums',
            }}>
              {counterVal.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', fontWeight: 500 }}>
              GitHub Stars сегодня
            </div>
          </div>
        </div>
        <div style={{
          fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)',
          fontStyle: 'italic', maxWidth: 200,
        }}>
          Те самые разработчики в 2013:
        </div>
      </div>

      {/* Твиты */}
      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1,
      }}>
        {TWEETS.map((t, i) => (
          <div key={i} style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '14px', padding: '0.85rem 1.1rem',
            display: 'flex', gap: '0.85rem', alignItems: 'flex-start',
            opacity: i < visible ? 1 : 0,
            transform: i < visible ? 'translateY(0)' : 'translateY(12px)',
            transition: `opacity 0.35s ease ${i * 0.05}s, transform 0.35s ease ${i * 0.05}s`,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'rgba(255,255,255,0.07)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.1rem', flexShrink: 0,
            }}>
              {t.avatar}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: 3 }}>
                <span style={{ color: '#f5f5f7', fontWeight: 600, fontSize: '0.82rem' }}>@{t.user}</span>
                <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.72rem' }}>· {t.time}</span>
              </div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                {t.text}
              </div>
              <div style={{ marginTop: 6, color: 'rgba(255,255,255,0.25)', fontSize: '0.72rem', display: 'flex', gap: '1rem' }}>
                <span>🔁 {Math.floor(t.likes * 0.3).toLocaleString()}</span>
                <span>❤️ {t.likes.toLocaleString()}</span>
              </div>
            </div>
            {/* Перечёркнуто */}
            <div style={{
              position: 'absolute',
              right: '1rem', top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(255,55,95,0.15)',
              border: '1px solid rgba(255,55,95,0.3)',
              borderRadius: '980px', padding: '0.2rem 0.6rem',
              fontSize: '0.65rem', fontWeight: 700, color: '#ff375f',
              letterSpacing: '0.05em',
            }}>
              НЕ УГАДАЛ
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
