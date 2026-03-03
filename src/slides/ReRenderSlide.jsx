import { useState, useRef, useCallback } from 'react'

// Счётчик рендеров каждого компонента
function useRenderCount() {
  const count = useRef(0)
  count.current += 1
  return count.current
}

// Вспышка при ре-рендере
function useFlash(color = '#2997ff') {
  const [flash, setFlash] = useState(false)
  const trigger = useCallback(() => {
    setFlash(true)
    setTimeout(() => setFlash(false), 500)
  }, [])
  return [flash, trigger, color]
}

// ─── Узлы дерева ────────────────────────────────────────

function LeafNode({ label, value, color, renders }) {
  const [flash] = [renders > 1]
  return (
    <div style={{
      background: renders > 1 ? `${color}18` : 'rgba(255,255,255,0.03)',
      border: `1.5px solid ${renders > 1 ? color : 'rgba(255,255,255,0.08)'}`,
      borderRadius: 12, padding: '0.6rem 0.9rem',
      transition: 'all 0.3s ease',
      boxShadow: renders > 1 ? `0 0 16px ${color}33` : 'none',
      minWidth: 120,
    }}>
      <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)', marginBottom: 2 }}>{label}</div>
      {value !== undefined && (
        <div style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#f5f5f7' }}>
          {String(value)}
        </div>
      )}
      <div style={{
        marginTop: 4, fontSize: '0.6rem', fontWeight: 700,
        color: renders > 1 ? color : 'rgba(255,255,255,0.2)',
        display: 'flex', alignItems: 'center', gap: 4,
      }}>
        <div style={{
          width: 6, height: 6, borderRadius: '50%',
          background: renders > 1 ? color : 'rgba(255,255,255,0.15)',
          boxShadow: renders > 1 ? `0 0 6px ${color}` : 'none',
          transition: 'all 0.3s',
          animation: renders > 1 ? 'glow 0.5s ease' : 'none',
        }}/>
        рендер #{renders}
      </div>
    </div>
  )
}

// Симуляция дерева
function AppNode({ count, name, theme, renders }) {
  return (
    <div style={{
      background: renders > 1 ? 'rgba(41,151,255,0.12)' : 'rgba(255,255,255,0.04)',
      border: `1.5px solid ${renders > 1 ? '#2997ff' : 'rgba(255,255,255,0.1)'}`,
      borderRadius: 14, padding: '0.6rem 1rem',
      boxShadow: renders > 1 ? '0 0 20px rgba(41,151,255,0.2)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)' }}>App</div>
      <div style={{ fontSize: '0.75rem', color: '#f5f5f7', fontFamily: 'monospace' }}>
        count={count} name="{name}" theme="{theme}"
      </div>
      <div style={{
        marginTop: 4, fontSize: '0.6rem', fontWeight: 700,
        color: renders > 1 ? '#2997ff' : 'rgba(255,255,255,0.2)',
        display: 'flex', alignItems: 'center', gap: 4,
      }}>
        <div style={{
          width: 6, height: 6, borderRadius: '50%',
          background: renders > 1 ? '#2997ff' : 'rgba(255,255,255,0.15)',
          animation: renders > 1 ? 'glow 0.5s ease' : 'none',
          transition: 'all 0.3s',
        }}/>
        рендер #{renders}
      </div>
    </div>
  )
}

// ─── Симуляция дерева ────────────────────────────────────

const SCENARIOS = [
  {
    label: 'Изменился count',
    desc: 'setCount(1) → ре-рендер App и Counter, но не Header и Footer',
    action: s => ({ ...s, count: s.count + 1 }),
    rerenders: ['App', 'Counter'],
  },
  {
    label: 'Изменилось name',
    desc: 'setName("Алибек") → ре-рендер App и Header, но не Counter',
    action: s => ({ ...s, name: s.name === 'Гость' ? 'Алибек' : 'Гость' }),
    rerenders: ['App', 'Header'],
  },
  {
    label: 'Изменилась тема',
    desc: 'setTheme("dark") → ре-рендер ВСЕГО дерева',
    action: s => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }),
    rerenders: ['App', 'Header', 'Counter', 'Footer', 'Button'],
  },
  {
    label: 'Сброс',
    desc: 'Начальное состояние — все компоненты без подсветки',
    action: () => ({ count: 0, name: 'Гость', theme: 'dark' }),
    rerenders: [],
  },
]

const NODES = [
  { id: 'App',     label: 'App',     color: '#2997ff', col: 1, row: 0 },
  { id: 'Header',  label: 'Header',  color: '#bf5af2', col: 0, row: 1 },
  { id: 'Counter', label: 'Counter', color: '#30d158', col: 1, row: 1 },
  { id: 'Footer',  label: 'Footer',  color: '#ff9f0a', col: 2, row: 1 },
  { id: 'Button',  label: 'Button',  color: '#ff375f', col: 1, row: 2 },
]

function TreeNode({ node, active, renders }) {
  const c = node.color
  return (
    <div style={{
      background: active ? `${c}18` : 'rgba(255,255,255,0.03)',
      border: `1.5px solid ${active ? c : 'rgba(255,255,255,0.08)'}`,
      borderRadius: 14, padding: '0.65rem 1rem',
      minWidth: 110, textAlign: 'center',
      boxShadow: active ? `0 0 20px ${c}44` : 'none',
      transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
      animation: active ? 'nodeFlash 0.4s ease' : 'none',
    }}>
      <div style={{
        fontSize: '0.72rem', fontWeight: 700,
        color: active ? c : 'rgba(255,255,255,0.5)',
        letterSpacing: '-0.01em',
        transition: 'color 0.3s',
      }}>
        {node.label}
      </div>
      <div style={{
        marginTop: 4, display: 'flex', justifyContent: 'center',
        alignItems: 'center', gap: 4,
        fontSize: '0.6rem',
        color: active ? c : 'rgba(255,255,255,0.2)',
        fontWeight: 600,
      }}>
        <div style={{
          width: 5, height: 5, borderRadius: '50%',
          background: active ? c : 'rgba(255,255,255,0.15)',
          boxShadow: active ? `0 0 8px ${c}` : 'none',
          transition: 'all 0.3s',
        }}/>
        #{renders}
      </div>
    </div>
  )
}

export default function ReRenderSlide() {
  const [state, setState] = useState({ count: 0, name: 'Гость', theme: 'dark' })
  const [activeNodes, setActiveNodes] = useState([])
  const [renderCounts, setRenderCounts] = useState({ App: 1, Header: 1, Counter: 1, Footer: 1, Button: 1 })
  const [activeScenario, setActiveScenario] = useState(null)
  const [log, setLog] = useState([])

  const applyScenario = (sc, idx) => {
    setActiveScenario(idx)
    const newState = sc.action(state)
    setState(newState)
    setActiveNodes(sc.rerenders)
    setRenderCounts(prev => {
      const next = { ...prev }
      sc.rerenders.forEach(id => { next[id] = (next[id] || 1) + 1 })
      return next
    })
    if (sc.rerenders.length > 0) {
      setLog(l => [`▶ ${sc.label}: перерисовано [${sc.rerenders.join(', ')}]`, ...l].slice(0, 5))
    } else {
      setRenderCounts({ App: 1, Header: 1, Counter: 1, Footer: 1, Button: 1 })
      setActiveNodes([])
      setLog([])
    }
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '1rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', bottom: '-20%', right: '-10%', width: '50vw', height: '50vw',
        background: 'radial-gradient(ellipse, rgba(48,209,88,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      <div>
        <h2 style={{
          fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7',
          position: 'relative', paddingBottom: '0.6rem',
        }}>
          Re-render визуализатор
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#2997ff', borderRadius: 1 }}/>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem', marginTop: '0.3rem' }}>
          Нажми сценарий — увидишь какие компоненты перерисуются
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', flex: 1, minHeight: 0 }}>

        {/* Дерево */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{
            fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)',
            fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            Дерево компонентов
          </div>

          {/* App */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <TreeNode
              node={NODES[0]}
              active={activeNodes.includes('App')}
              renders={renderCounts['App']}
            />
          </div>

          {/* Соединительные линии */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 0, position: 'relative', height: 20 }}>
            <svg width="340" height="20" style={{ overflow: 'visible' }}>
              <line x1="170" y1="0" x2="60"  y2="20" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
              <line x1="170" y1="0" x2="170" y2="20" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
              <line x1="170" y1="0" x2="280" y2="20" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
            </svg>
          </div>

          {/* Row 1 */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            {[NODES[1], NODES[2], NODES[3]].map(n => (
              <TreeNode key={n.id} node={n} active={activeNodes.includes(n.id)} renders={renderCounts[n.id]} />
            ))}
          </div>

          {/* Line to Button */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <svg width="120" height="20" style={{ overflow: 'visible' }}>
              <line x1="60" y1="0" x2="60" y2="20" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
            </svg>
          </div>

          {/* Button */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <TreeNode node={NODES[4]} active={activeNodes.includes('Button')} renders={renderCounts['Button']} />
          </div>

          {/* State box */}
          <div style={{
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 12, padding: '0.65rem 1rem', marginTop: 'auto',
            fontFamily: 'monospace', fontSize: '0.72rem',
          }}>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>State: </span>
            <span style={{ color: '#2997ff' }}>count</span>
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>={state.count} </span>
            <span style={{ color: '#bf5af2' }}>name</span>
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>="{state.name}" </span>
            <span style={{ color: '#ff9f0a' }}>theme</span>
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>="{state.theme}"</span>
          </div>
        </div>

        {/* Правая панель */}
        <div style={{ width: 300, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{
            fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)',
            fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            Сценарии
          </div>

          {SCENARIOS.map((sc, i) => (
            <button key={i} onClick={() => applyScenario(sc, i)} style={{
              background: activeScenario === i ? 'rgba(41,151,255,0.12)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${activeScenario === i ? 'rgba(41,151,255,0.4)' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: 12, padding: '0.75rem 1rem',
              cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
              transition: 'all 0.2s ease',
            }}>
              <div style={{ color: activeScenario === i ? '#2997ff' : '#f5f5f7', fontWeight: 600, fontSize: '0.82rem' }}>
                {sc.label}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.72rem', marginTop: 3, lineHeight: 1.4 }}>
                {sc.desc}
              </div>
            </button>
          ))}

          {/* Лог */}
          {log.length > 0 && (
            <div style={{
              background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 12, padding: '0.75rem 0.9rem', marginTop: 'auto',
              flex: 1,
            }}>
              <div style={{
                fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)',
                fontWeight: 700, letterSpacing: '0.1em', marginBottom: 6,
              }}>LOG</div>
              {log.map((l, i) => (
                <div key={i} style={{
                  fontFamily: 'monospace', fontSize: '0.65rem', lineHeight: 1.6,
                  color: i === 0 ? '#30d158' : 'rgba(255,255,255,0.25)',
                }}>
                  {l}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes nodeFlash {
          0%   { transform: scale(1); }
          30%  { transform: scale(1.06); }
          100% { transform: scale(1); }
        }
        @keyframes glow {
          0%   { transform: scale(1); opacity: 1; }
          50%  { transform: scale(1.8); opacity: 0.6; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
