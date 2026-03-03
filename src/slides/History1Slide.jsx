import { useEffect, useRef, useState } from 'react'

const CODE = `// FaxJS — 2011, секретный проект Facebook
function FaxNode(props) {
  return {
    render: function() {
      return '<div>' + props.text + '</div>'
    }
  }
}`

export default function History1Slide() {
  const [typed, setTyped] = useState(0)
  const [showMeme, setShowMeme] = useState(false)
  const [glitch, setGlitch] = useState(false)

  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      i++
      setTyped(i)
      if (i >= CODE.length) {
        clearInterval(t)
        setTimeout(() => setShowMeme(true), 400)
      }
    }, 18)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const loop = setInterval(() => {
      setGlitch(true)
      setTimeout(() => setGlitch(false), 120)
    }, 3000)
    return () => clearInterval(loop)
  }, [])

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center',
      padding: '2rem 4rem', gap: '2rem', overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Сетка фона */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(41,151,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(41,151,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
      }}/>

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{
          fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em',
          color: '#2997ff', textTransform: 'uppercase', marginBottom: '0.75rem',
          opacity: 0.8,
        }}>
          Глава I  ·  2011
        </div>
        <h2 style={{
          fontSize: '3.2rem', fontWeight: 800,
          letterSpacing: '-0.04em', lineHeight: 1.05,
          background: 'linear-gradient(135deg, #fff 40%, rgba(255,255,255,0.4))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: glitch ? 'blur(2px)' : 'none',
          transition: 'filter 0.05s',
        }}>
          Рождение
        </h2>
        <p style={{
          color: 'rgba(255,255,255,0.35)', fontSize: '1rem',
          marginTop: '0.4rem', fontWeight: 400,
        }}>
          Где всё началось
        </p>
      </div>

      {/* Терминал */}
      <div style={{
        position: 'relative', zIndex: 1,
        background: '#0d0d0d',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '14px', width: '100%', maxWidth: '560px',
        overflow: 'hidden',
        boxShadow: '0 0 60px rgba(41,151,255,0.08)',
      }}>
        {/* macOS titlebar */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.04)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
          {['#ff5f57','#febc2e','#28c840'].map(c => (
            <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }}/>
          ))}
          <span style={{ marginLeft: 8, color: 'rgba(255,255,255,0.3)', fontSize: '0.72rem' }}>
            faxjs.js — Facebook Internal
          </span>
        </div>
        <pre style={{
          padding: '1.25rem 1.5rem', margin: 0,
          fontFamily: "'SF Mono','Fira Code',monospace",
          fontSize: '0.78rem', lineHeight: 1.7,
          color: 'rgba(255,255,255,0.75)',
          minHeight: '140px',
        }}>
          {CODE.slice(0, typed)}
          <span style={{
            display: 'inline-block', width: 2, height: '1em',
            background: '#2997ff', verticalAlign: 'text-bottom',
            animation: 'blink 1s step-end infinite',
          }}/>
        </pre>
      </div>

      {/* Мем */}
      {showMeme && (
        <div style={{
          position: 'relative', zIndex: 1,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: '16px', padding: '1rem 1.5rem',
          maxWidth: '560px', width: '100%',
          animation: 'popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)',
          display: 'flex', alignItems: 'center', gap: '1rem',
        }}>
          <span style={{ fontSize: '2rem' }}>🧑‍💻</span>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Jordan Walke, Facebook, 3:47 AM</div>
            <div style={{ color: '#f5f5f7', fontSize: '0.88rem', fontWeight: 500 }}>
              «Что если HTML — это просто функции?»
            </div>
            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', marginTop: 4 }}>
              Коллеги: 😐 &nbsp;&nbsp; История: 🏆
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes blink { 0%,100% { opacity:1 } 50% { opacity:0 } }
        @keyframes popIn {
          from { opacity:0; transform: scale(0.85) translateY(12px); }
          to   { opacity:1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  )
}
