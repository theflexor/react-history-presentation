import { useState, useEffect } from 'react'

// Дерево компонентов
const TREE = {
  id: 'App', label: 'App', x: 50, y: 8,
  props: { theme: '"dark"', lang: '"ru"' },
  children: [
    {
      id: 'Header', label: 'Header', x: 20, y: 33,
      props: { theme: '"dark"' },
      children: [
        { id: 'Logo', label: 'Logo', x: 10, y: 58, props: {}, children: [] },
        { id: 'Nav',  label: 'Nav',  x: 30, y: 58, props: { theme: '"dark"' }, children: [] },
      ],
    },
    {
      id: 'Main', label: 'Main', x: 50, y: 33,
      props: { lang: '"ru"' },
      children: [
        { id: 'Title', label: 'Title', x: 50, y: 58, props: { lang: '"ru"' }, children: [] },
      ],
    },
    {
      id: 'Footer', label: 'Footer', x: 80, y: 33,
      props: { theme: '"dark"' },
      children: [
        { id: 'Copy', label: 'Copy', x: 80, y: 58, props: { theme: '"dark"' }, children: [] },
      ],
    },
  ],
}

// Сценарии передачи пропсов
const SCENARIOS = [
  {
    label: 'Передать theme',
    prop: 'theme',
    value: '"dark"',
    color: '#2997ff',
    path: ['App', 'Header', 'Nav', 'Footer', 'Copy'],
    desc: 'App передаёт theme → Header → Nav и Footer → Copy',
  },
  {
    label: 'Передать lang',
    prop: 'lang',
    value: '"ru"',
    color: '#30d158',
    path: ['App', 'Main', 'Title'],
    desc: 'App передаёт lang → Main → Title. Header и Footer не получают lang',
  },
  {
    label: 'Глубокая передача',
    prop: 'user',
    value: '{ name }',
    color: '#bf5af2',
    path: ['App', 'Header', 'Nav', 'Main', 'Title', 'Footer', 'Copy'],
    desc: 'Props drilling — передача через каждый уровень вручную. Для этого придумали Context!',
  },
]

function getAllNodes(node, acc = []) {
  acc.push(node)
  node.children.forEach(c => getAllNodes(c, acc))
  return acc
}

const ALL_NODES = getAllNodes(TREE)

function getEdges(node, acc = []) {
  node.children.forEach(c => {
    acc.push({ from: node.id, to: c.id, fromX: node.x, fromY: node.y, toX: c.x, toY: c.y })
    getEdges(c, acc)
  })
  return acc
}
const EDGES = getEdges(TREE)

export default function PropsFlowSlide() {
  const [scIdx, setScIdx] = useState(0)
  const [activeIdx, setActiveIdx] = useState(-1)
  const sc = SCENARIOS[scIdx]

  useEffect(() => {
    setActiveIdx(-1)
    let i = 0
    const t = setInterval(() => {
      i++
      setActiveIdx(i - 1)
      if (i >= sc.path.length) clearInterval(t)
    }, 350)
    return () => clearInterval(t)
  }, [scIdx])

  const activePath = sc.path.slice(0, activeIdx + 1)

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '1rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
        width: '70vw', height: '50vw',
        background: `radial-gradient(ellipse, ${sc.color}06 0%, transparent 65%)`,
        pointerEvents: 'none', transition: 'background 0.4s',
      }}/>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem' }}>
          Props Flow — как данные текут вниз
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: sc.color, borderRadius: 1, transition: 'background 0.3s' }}/>
        </h2>
      </div>

      {/* Сценарии */}
      <div style={{ display: 'flex', gap: '0.6rem' }}>
        {SCENARIOS.map((s, i) => (
          <button key={i} onClick={() => setScIdx(i)} style={{
            background: i === scIdx ? `${s.color}18` : 'rgba(255,255,255,0.04)',
            border: `1px solid ${i === scIdx ? s.color + '55' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '980px', padding: '0.3rem 1rem',
            cursor: 'pointer', fontFamily: 'inherit',
            color: i === scIdx ? s.color : 'rgba(255,255,255,0.4)',
            fontSize: '0.78rem', fontWeight: i === scIdx ? 700 : 400,
            transition: 'all 0.2s',
          }}>
            <span style={{ fontFamily: 'monospace' }}>{s.prop}=</span>{s.value}
          </button>
        ))}
      </div>

      {/* Desc */}
      <div style={{
        background: `${sc.color}10`, border: `1px solid ${sc.color}30`,
        borderRadius: 10, padding: '0.6rem 1rem',
        fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5,
        transition: 'all 0.3s',
      }}>
        <span style={{ color: sc.color, fontWeight: 700 }}>{sc.prop}</span>={sc.value} → {sc.desc}
      </div>

      {/* Дерево SVG */}
      <div style={{ flex: 1, position: 'relative', minHeight: 0 }}>
        <svg width="100%" height="100%" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid meet"
          style={{ overflow: 'visible' }}>

          {/* Рёбра */}
          {EDGES.map((e, i) => {
            const isActive = activePath.includes(e.from) && activePath.includes(e.to)
            return (
              <line key={i}
                x1={e.fromX} y1={e.fromY + 4}
                x2={e.toX}   y2={e.toY - 4}
                stroke={isActive ? sc.color : 'rgba(255,255,255,0.1)'}
                strokeWidth={isActive ? 0.6 : 0.3}
                style={{ transition: 'stroke 0.3s, stroke-width 0.3s' }}
              />
            )
          })}

          {/* Анимированные частицы вдоль активных рёбер */}
          {EDGES.map((e, i) => {
            const isActive = activePath.includes(e.from) && activePath.includes(e.to)
            if (!isActive) return null
            return (
              <circle key={`p${i}`} r="0.8" fill={sc.color} opacity="0.8"
                style={{ filter: `drop-shadow(0 0 2px ${sc.color})` }}>
                <animateMotion dur="0.8s" repeatCount="indefinite"
                  path={`M${e.fromX},${e.fromY + 4} L${e.toX},${e.toY - 4}`}/>
              </circle>
            )
          })}

          {/* Узлы */}
          {ALL_NODES.map(node => {
            const isActive = activePath.includes(node.id)
            const isHead   = node.id === sc.path[activeIdx]
            return (
              <g key={node.id}>
                <rect
                  x={node.x - 7} y={node.y - 4}
                  width={14} height={8} rx={2}
                  fill={isActive ? `${sc.color}22` : 'rgba(255,255,255,0.05)'}
                  stroke={isHead ? sc.color : isActive ? `${sc.color}77` : 'rgba(255,255,255,0.1)'}
                  strokeWidth={isHead ? 0.5 : 0.3}
                  style={{
                    transition: 'fill 0.3s, stroke 0.3s',
                    filter: isHead ? `drop-shadow(0 0 3px ${sc.color})` : 'none',
                  }}
                />
                <text x={node.x} y={node.y + 1.2}
                  textAnchor="middle" fontSize="2.5"
                  fill={isActive ? sc.color : 'rgba(255,255,255,0.4)'}
                  fontWeight={isActive ? 'bold' : 'normal'}
                  style={{ fontFamily: 'inherit', transition: 'fill 0.3s' }}>
                  {node.label}
                </text>
                {/* Props badge */}
                {isActive && Object.keys(node.props).length > 0 && (
                  <text x={node.x} y={node.y + 5.5}
                    textAnchor="middle" fontSize="1.6"
                    fill={`${sc.color}cc`}>
                    {sc.prop}={sc.value}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      {/* Правило */}
      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 10, padding: '0.6rem 1rem',
        display: 'flex', gap: '1.5rem', justifyContent: 'center',
        fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)',
      }}>
        <span>⬇️ Props текут только <strong style={{ color: '#f5f5f7' }}>вниз</strong></span>
        <span>🚫 Нельзя передать <strong style={{ color: '#f5f5f7' }}>вверх</strong> (для этого — callback)</span>
        <span>🌐 Много уровней? Используй <strong style={{ color: '#2997ff' }}>Context</strong></span>
      </div>
    </div>
  )
}
