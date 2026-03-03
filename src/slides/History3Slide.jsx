import { useEffect, useState, useRef } from 'react'

// Сравнение до/после хуков
const BEFORE = `// 😭 React 15 — Class компоненты
class UserProfile extends Component {
  constructor(props) {
    super(props)
    this.state = { user: null, loading: true }
    this.handleClick = this.handleClick.bind(this)
  }

  componentDidMount() {
    this.fetchUser()
  }

  componentDidUpdate(prevProps) {
    if (prevProps.id !== this.props.id) {
      this.fetchUser()
    }
  }

  componentWillUnmount() {
    this.cancelled = true
  }

  async fetchUser() {
    const data = await getUser(this.props.id)
    if (!this.cancelled)
      this.setState({ user: data, loading: false })
  }

  render() {
    if (this.state.loading) return <Spinner />
    return <div>{this.state.user.name}</div>
  }
}`

const AFTER = `// 🚀 React 16.8 — Хуки (2019)
function UserProfile({ id }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    getUser(id).then(data => {
      if (!cancelled) {
        setUser(data)
        setLoading(false)
      }
    })
    return () => { cancelled = true }
  }, [id])

  if (loading) return <Spinner />
  return <div>{user.name}</div>
}`

function CodePanel({ code, label, accent, delay = 0 }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setShow(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  const lines = code.split('\n')
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem',
      opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.5s ease, transform 0.5s ease',
    }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
        background: `${accent}18`, border: `1px solid ${accent}44`,
        borderRadius: '980px', padding: '0.25rem 0.75rem',
        fontSize: '0.72rem', fontWeight: 700, color: accent,
        letterSpacing: '0.04em', width: 'fit-content',
      }}>
        {label}
      </div>
      <div style={{
        background: '#0d0d0d',
        border: `1px solid rgba(255,255,255,0.07)`,
        borderTop: `2px solid ${accent}`,
        borderRadius: '14px', overflow: 'hidden',
        flex: 1,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '8px 12px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}>
          {['#ff5f57','#febc2e','#28c840'].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }}/>
          ))}
        </div>
        <pre style={{
          padding: '0.85rem 1rem', margin: 0, overflow: 'auto',
          fontFamily: "'SF Mono','Fira Code',monospace",
          fontSize: '0.68rem', lineHeight: 1.6,
          color: 'rgba(255,255,255,0.65)',
          maxHeight: '280px',
        }}>
          {lines.map((line, i) => (
            <div key={i} style={{ display: 'flex', gap: '0.75rem' }}>
              <span style={{ color: 'rgba(255,255,255,0.15)', minWidth: '1.2rem', textAlign: 'right', userSelect: 'none', flexShrink: 0 }}>{i + 1}</span>
              <span style={{ color: line.startsWith('//') ? (line.includes('😭') ? '#ff375f' : line.includes('🚀') ? '#30d158' : 'rgba(255,255,255,0.3)') : 'rgba(255,255,255,0.65)' }}>
                {line}
              </span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}

export default function History3Slide() {
  const [showBadge, setShowBadge] = useState(false)
  const [linesCount, setLinesCount] = useState({ before: 0, after: 0 })

  useEffect(() => {
    setTimeout(() => setShowBadge(true), 1200)
    setLinesCount({
      before: BEFORE.split('\n').length,
      after: AFTER.split('\n').length,
    })
  }, [])

  const reduction = Math.round((1 - linesCount.after / linesCount.before) * 100)

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', gap: '1.25rem', overflow: 'hidden',
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute', top: '-30%', left: '-10%',
        width: '50vw', height: '50vw',
        background: 'radial-gradient(ellipse, rgba(48,209,88,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em',
          color: '#30d158', textTransform: 'uppercase', marginBottom: '0.4rem',
        }}>
          Глава III  ·  2019  ·  React 16.8
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <h2 style={{
            fontSize: '2.6rem', fontWeight: 800, letterSpacing: '-0.04em',
            background: 'linear-gradient(135deg, #fff 40%, rgba(255,255,255,0.4))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text', lineHeight: 1.1,
          }}>
            Хуки меняют всё
          </h2>
          {showBadge && (
            <div style={{
              background: 'rgba(48,209,88,0.15)',
              border: '1px solid rgba(48,209,88,0.4)',
              borderRadius: '14px', padding: '0.4rem 1rem',
              animation: 'popIn 0.5s cubic-bezier(0.34,1.56,0.64,1)',
              display: 'flex', alignItems: 'center', gap: '0.4rem',
            }}>
              <span style={{ color: '#30d158', fontWeight: 800, fontSize: '1.2rem' }}>−{reduction}%</span>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.72rem' }}>кода</span>
            </div>
          )}
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: '1.25rem', flex: 1, minHeight: 0 }}>
        <CodePanel code={BEFORE} label={`РАНЬШЕ · ${linesCount.before} строк`} accent="#ff375f" delay={100} />

        {/* Стрелка */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, paddingTop: '2rem',
        }}>
          <div style={{
            fontSize: '1.5rem', color: 'rgba(255,255,255,0.2)',
            animation: 'pulse 2s ease-in-out infinite',
          }}>→</div>
        </div>

        <CodePanel code={AFTER} label={`СЕЙЧАС · ${linesCount.after} строк`} accent="#30d158" delay={400} />
      </div>

      <style>{`
        @keyframes popIn {
          from { opacity:0; transform: scale(0.7); }
          to   { opacity:1; transform: scale(1); }
        }
        @keyframes pulse {
          0%,100% { opacity:0.2; transform: translateX(0); }
          50%      { opacity:0.6; transform: translateX(4px); }
        }
      `}</style>
    </div>
  )
}
