import { useState, useEffect } from 'react'

// Дерево до изменения
const TREE_BEFORE = {
  id: 'div#app', label: 'div#app', x: 50, y: 8, changed: false,
  children: [
    {
      id: 'header', label: 'header', x: 25, y: 30, changed: false,
      children: [
        { id: 'h1', label: 'h1', x: 15, y: 54, changed: false, text: '"React App"', children: [] },
        { id: 'nav', label: 'nav', x: 35, y: 54, changed: false, children: [] },
      ],
    },
    {
      id: 'main', label: 'main', x: 75, y: 30, changed: false,
      children: [
        { id: 'p.count', label: 'p.count', x: 62, y: 54, changed: true, text: '"Count: 0" → "Count: 1"', children: [] },
        { id: 'button', label: 'button', x: 88, y: 54, changed: false, children: [] },
      ],
    },
  ],
}

const PHASES = [
  {
    id: 'trigger',
    label: '1. Триггер',
    color: '#ff9f0a',
    desc: 'Вызов setState() сигнализирует React: "нужен ре-рендер". React ставит компонент в очередь на обновление.',
    highlight: [],
    domHighlight: [],
  },
  {
    id: 'render',
    label: '2. Render (Virtual DOM)',
    color: '#2997ff',
    desc: 'React вызывает функцию компонента, получает новый Virtual DOM — это просто JS объекты, не реальный DOM. Быстро!',
    highlight: ['div#app', 'main', 'p.count'],
    domHighlight: [],
  },
  {
    id: 'diff',
    label: '3. Diffing (Reconciliation)',
    color: '#bf5af2',
    desc: 'React сравнивает старый и новый Virtual DOM. Находит минимальный набор изменений. Изменился только p.count!',
    highlight: ['p.count'],
    domHighlight: [],
    diffNode: 'p.count',
  },
  {
    id: 'commit',
    label: '4. Commit (реальный DOM)',
    color: '#30d158',
    desc: 'React применяет ТОЛЬКО найденные изменения к реальному DOM. Один узел обновлён — остальные не тронуты.',
    highlight: ['p.count'],
    domHighlight: ['p.count'],
  },
]

function getAllNodes(node, acc = []) {
  acc.push(node)
  node.children.forEach(c => getAllNodes(c, acc))
  return acc
}

function getEdges(node, acc = []) {
  node.children.forEach(c => {
    acc.push({ from: node.id, to: c.id, fromX: node.x, fromY: node.y, toX: c.x, toY: c.y })
    getEdges(c, acc)
  })
  return acc
}

const ALL_NODES = getAllNodes(TREE_BEFORE)
const EDGES = getEdges(TREE_BEFORE)

export default function VirtualDOMSlide() {
  const [phaseIdx, setPhaseIdx] = useState(0)
  const [auto, setAuto] = useState(false)
  const phase = PHASES[phaseIdx]

  useEffect(() => {
    if (!auto) return
    if (phaseIdx >= PHASES.length - 1) { setAuto(false); return }
    const t = setTimeout(() => setPhaseIdx(i => i + 1), 1800)
    return () => clearTimeout(t)
  }, [auto, phaseIdx])

  const startAuto = () => { setPhaseIdx(0); setAuto(true) }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '0.9rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', bottom: '-20%', right: '-10%', width: '50vw', height: '50vw',
        background: `radial-gradient(ellipse, ${phase.color}07 0%, transparent 70%)`,
        pointerEvents: 'none', transition: 'background 0.5s',
      }}/>

      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <h2 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem', margin: 0 }}>
          Virtual DOM — как работает диффинг
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: phase.color, borderRadius: 1, transition: 'background 0.3s' }}/>
        </h2>
        <button onClick={startAuto} style={{
          background: `${phase.color}15`, border: `1px solid ${phase.color}40`,
          borderRadius: '980px', padding: '0.3rem 1rem',
          color: phase.color, fontSize: '0.75rem', fontWeight: 700,
          cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s',
        }}>▶ Авто</button>
      </div>

      {/* Phase tabs */}
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        {PHASES.map((p, i) => (
          <button key={i} onClick={() => { setAuto(false); setPhaseIdx(i) }} style={{
            background: i === phaseIdx ? `${p.color}18` : 'rgba(255,255,255,0.04)',
            border: `1px solid ${i === phaseIdx ? p.color + '55' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '980px', padding: '0.3rem 0.85rem',
            cursor: 'pointer', fontFamily: 'inherit',
            color: i === phaseIdx ? p.color : 'rgba(255,255,255,0.4)',
            fontSize: '0.73rem', fontWeight: i === phaseIdx ? 700 : 400,
            transition: 'all 0.2s',
          }}>{p.label}</button>
        ))}
      </div>

      {/* Desc */}
      <div style={{
        background: `${phase.color}10`, border: `1px solid ${phase.color}30`,
        borderRadius: 12, padding: '0.65rem 1rem',
        fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5,
        display: 'flex', gap: '0.75rem', alignItems: 'center',
        transition: 'background 0.3s, border-color 0.3s',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: phase.color, flexShrink: 0, boxShadow: `0 0 8px ${phase.color}` }}/>
        {phase.desc}
      </div>

      {/* Trees */}
      <div style={{ display: 'flex', gap: '1rem', flex: 1, minHeight: 0 }}>

        {/* Virtual DOM tree */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Virtual DOM (JS объекты)
          </div>
          <div style={{
            flex: 1, background: 'rgba(41,151,255,0.04)', border: '1px solid rgba(41,151,255,0.12)',
            borderRadius: 14, position: 'relative', overflow: 'hidden',
          }}>
            <svg width="100%" height="100%" viewBox="0 0 100 72" preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible' }}>
              {EDGES.map((e, i) => {
                const isHighlighted = phase.highlight.includes(e.from) && phase.highlight.includes(e.to)
                return (
                  <line key={i}
                    x1={e.fromX} y1={e.fromY + 4.5}
                    x2={e.toX}   y2={e.toY - 4.5}
                    stroke={isHighlighted ? phase.color : 'rgba(255,255,255,0.1)'}
                    strokeWidth={isHighlighted ? 0.6 : 0.3}
                    style={{ transition: 'stroke 0.4s, stroke-width 0.4s' }}
                  />
                )
              })}
              {ALL_NODES.map(node => {
                const isHighlighted = phase.highlight.includes(node.id)
                const isDiff = phase.diffNode === node.id
                return (
                  <g key={node.id}>
                    <rect
                      x={node.x - 8} y={node.y - 4.5}
                      width={16} height={9} rx={2.5}
                      fill={isDiff ? `${phase.color}25` : isHighlighted ? `${phase.color}14` : 'rgba(255,255,255,0.04)'}
                      stroke={isDiff ? phase.color : isHighlighted ? `${phase.color}60` : 'rgba(255,255,255,0.1)'}
                      strokeWidth={isDiff ? 0.6 : 0.3}
                      style={{
                        transition: 'fill 0.4s, stroke 0.4s',
                        filter: isDiff ? `drop-shadow(0 0 4px ${phase.color})` : 'none',
                      }}
                    />
                    {isDiff && (
                      <rect x={node.x - 8} y={node.y - 4.5} width={16} height={9} rx={2.5}
                        fill="none" stroke={phase.color} strokeWidth={0.8} strokeDasharray="2,1"
                        style={{ animation: 'dash 1s linear infinite' }}
                      />
                    )}
                    <text x={node.x} y={node.y + 1.2} textAnchor="middle" fontSize="2.3"
                      fill={isHighlighted ? phase.color : 'rgba(255,255,255,0.4)'}
                      fontWeight={isHighlighted ? 'bold' : 'normal'}
                      style={{ fontFamily: 'inherit', transition: 'fill 0.4s' }}>
                      {node.label}
                    </text>
                    {node.text && isHighlighted && (
                      <text x={node.x} y={node.y + 6} textAnchor="middle" fontSize="1.5"
                        fill={`${phase.color}bb`}>
                        {node.text}
                      </text>
                    )}
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Diff arrow */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', padding: '0 0.25rem' }}>
          <div style={{ width: 1, flex: 1, background: 'rgba(255,255,255,0.06)' }}/>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: `${phase.color}15`, border: `1px solid ${phase.color}35`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.75rem', color: phase.color, fontWeight: 700,
            transition: 'all 0.3s',
          }}>diff</div>
          <div style={{ width: 1, flex: 1, background: 'rgba(255,255,255,0.06)' }}/>
        </div>

        {/* Real DOM */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Реальный DOM (браузер)
          </div>
          <div style={{
            flex: 1, background: 'rgba(48,209,88,0.04)', border: '1px solid rgba(48,209,88,0.12)',
            borderRadius: 14, position: 'relative', overflow: 'hidden',
          }}>
            <svg width="100%" height="100%" viewBox="0 0 100 72" preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible' }}>
              {EDGES.map((e, i) => (
                <line key={i}
                  x1={e.fromX} y1={e.fromY + 4.5}
                  x2={e.toX}   y2={e.toY - 4.5}
                  stroke="rgba(255,255,255,0.08)" strokeWidth={0.3}
                />
              ))}
              {ALL_NODES.map(node => {
                const isDOMUpdated = phase.domHighlight.includes(node.id)
                return (
                  <g key={node.id}>
                    <rect
                      x={node.x - 8} y={node.y - 4.5}
                      width={16} height={9} rx={2.5}
                      fill={isDOMUpdated ? 'rgba(48,209,88,0.2)' : 'rgba(255,255,255,0.04)'}
                      stroke={isDOMUpdated ? '#30d158' : 'rgba(255,255,255,0.1)'}
                      strokeWidth={isDOMUpdated ? 0.6 : 0.3}
                      style={{
                        transition: 'fill 0.5s, stroke 0.5s',
                        filter: isDOMUpdated ? 'drop-shadow(0 0 5px rgba(48,209,88,0.6))' : 'none',
                      }}
                    />
                    <text x={node.x} y={node.y + 1.2} textAnchor="middle" fontSize="2.3"
                      fill={isDOMUpdated ? '#30d158' : 'rgba(255,255,255,0.35)'}
                      fontWeight={isDOMUpdated ? 'bold' : 'normal'}
                      style={{ fontFamily: 'inherit', transition: 'fill 0.5s' }}>
                      {node.label}
                    </text>
                    {isDOMUpdated && (
                      <text x={node.x} y={node.y + 6} textAnchor="middle" fontSize="1.5"
                        fill="rgba(48,209,88,0.8)">
                        updated ✓
                      </text>
                    )}
                  </g>
                )
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{
        display: 'flex', gap: '1rem', justifyContent: 'center',
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 12, padding: '0.6rem 1.2rem',
        fontSize: '0.75rem',
      }}>
        <span style={{ color: 'rgba(255,255,255,0.35)' }}>Узлов в дереве: <strong style={{ color: '#f5f5f7' }}>{ALL_NODES.length}</strong></span>
        <span style={{ color: 'rgba(255,255,255,0.15)' }}>|</span>
        <span style={{ color: 'rgba(255,255,255,0.35)' }}>Изменено в DOM: <strong style={{ color: '#30d158' }}>{phase.domHighlight.length}</strong></span>
        <span style={{ color: 'rgba(255,255,255,0.15)' }}>|</span>
        <span style={{ color: 'rgba(255,255,255,0.35)' }}>Пропущено: <strong style={{ color: '#2997ff' }}>{ALL_NODES.length - phase.domHighlight.length}</strong></span>
      </div>

      <style>{`
        @keyframes dash { to { stroke-dashoffset: -6 } }
      `}</style>
    </div>
  )
}
