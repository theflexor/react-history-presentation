import { useState, useEffect } from 'react'

const VANILLA = `<!DOCTYPE html>
<html>
<body>
  <div id="app">
    <h2>Todos</h2>
    <input id="inp" placeholder="Добавить..." />
    <button onclick="add()">+</button>
    <ul id="list"></ul>
  </div>
  <script>
    let todos = []

    function add() {
      const val = document.getElementById('inp').value
      if (!val.trim()) return
      todos.push({ text: val, done: false })
      document.getElementById('inp').value = ''
      render()
    }

    function toggle(i) {
      todos[i].done = !todos[i].done
      render()
    }

    function remove(i) {
      todos.splice(i, 1)
      render()
    }

    function render() {
      const list = document.getElementById('list')
      list.innerHTML = todos.map((t, i) =>
        '<li>' +
          '<span onclick="toggle(' + i + ')" ' +
          'style="text-decoration:' +
          (t.done ? 'line-through' : 'none') + '">' +
          t.text + '</span>' +
          ' <button onclick="remove(' + i + ')">✕</button>' +
        '</li>'
      ).join('')
    }
  </script>
</body>
</html>`

const REACT = `import { useState } from 'react'

function TodoApp() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  const add = () => {
    if (!input.trim()) return
    setTodos(t => [...t, { text: input, done: false }])
    setInput('')
  }

  const toggle = i =>
    setTodos(t => t.map((item, j) =>
      j === i ? { ...item, done: !item.done } : item
    ))

  const remove = i =>
    setTodos(t => t.filter((_, j) => j !== i))

  return (
    <div>
      <h2>Todos</h2>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && add()}
        placeholder="Добавить..."
      />
      <button onClick={add}>+</button>
      <ul>
        {todos.map((todo, i) => (
          <li key={i}>
            <span
              onClick={() => toggle(i)}
              style={{ textDecoration:
                todo.done ? 'line-through' : 'none' }}
            >
              {todo.text}
            </span>
            <button onClick={() => remove(i)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  )
}`

const VANILLA_LINES = VANILLA.split('\n').length
const REACT_LINES   = REACT.split('\n').length

function CodePane({ code, label, color, lines, highlight }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), highlight === 'left' ? 80 : 280)
    return () => clearTimeout(t)
  }, [highlight])

  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem',
      opacity: visible ? 1 : 0,
      transform: visible
        ? 'translateX(0)'
        : highlight === 'left' ? 'translateX(-20px)' : 'translateX(20px)',
      transition: 'opacity 0.45s ease, transform 0.45s ease',
    }}>
      {/* Label bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{
          background: `${color}18`, border: `1px solid ${color}44`,
          borderRadius: '980px', padding: '0.2rem 0.75rem',
          fontSize: '0.72rem', fontWeight: 700, color,
        }}>{label}</div>
        <div style={{
          fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)',
          fontVariantNumeric: 'tabular-nums',
        }}>
          {lines} строк
        </div>
      </div>

      {/* Code window */}
      <div style={{
        flex: 1, background: '#0d0d0d',
        border: `1px solid rgba(255,255,255,0.07)`,
        borderTop: `2px solid ${color}`,
        borderRadius: 14, overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* titlebar */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '8px 12px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}>
          {['#ff5f57','#febc2e','#28c840'].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }}/>
          ))}
          <span style={{ marginLeft: 8, color: 'rgba(255,255,255,0.25)', fontSize: '0.7rem' }}>
            {label === 'Vanilla JS' ? 'index.html' : 'TodoApp.jsx'}
          </span>
        </div>
        <pre style={{
          flex: 1, margin: 0, padding: '0.85rem 1rem',
          fontFamily: "'SF Mono','Fira Code',monospace",
          fontSize: '0.67rem', lineHeight: 1.65,
          color: 'rgba(255,255,255,0.65)',
          overflow: 'auto', maxHeight: '100%',
        }}>
          {code.split('\n').map((line, i) => (
            <div key={i} style={{ display: 'flex', gap: '0.7rem' }}>
              <span style={{ color: 'rgba(255,255,255,0.12)', minWidth: '1.4rem', textAlign: 'right', userSelect: 'none', flexShrink: 0 }}>
                {i + 1}
              </span>
              <span>{line}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}

export default function VanillaVsReactSlide() {
  const [showDiff, setShowDiff] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setShowDiff(true), 700)
    return () => clearTimeout(t)
  }, [])

  const saved = VANILLA_LINES - REACT_LINES
  const pct   = Math.round(saved / VANILLA_LINES * 100)

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '1rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
        width: '60vw', height: '40vw',
        background: 'radial-gradient(ellipse, rgba(41,151,255,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
        <div>
          <h2 style={{
            fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7',
            position: 'relative', paddingBottom: '0.6rem',
          }}>
            React vs Vanilla JS
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#2997ff', borderRadius: 1 }}/>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem', marginTop: '0.3rem' }}>
            Одна задача — TodoList. Считаем разницу.
          </p>
        </div>
        {showDiff && (
          <div style={{
            display: 'flex', gap: '0.75rem',
            animation: 'popIn 0.5s cubic-bezier(0.34,1.56,0.64,1)',
          }}>
            <div style={{
              background: 'rgba(255,55,95,0.1)', border: '1px solid rgba(255,55,95,0.25)',
              borderRadius: 14, padding: '0.6rem 1rem', textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ff375f' }}>{VANILLA_LINES}</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>Vanilla строк</div>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center',
              color: 'rgba(255,255,255,0.15)', fontSize: '1.2rem',
            }}>→</div>
            <div style={{
              background: 'rgba(48,209,88,0.1)', border: '1px solid rgba(48,209,88,0.25)',
              borderRadius: 14, padding: '0.6rem 1rem', textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#30d158' }}>{REACT_LINES}</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>React строк</div>
            </div>
            <div style={{
              background: 'rgba(41,151,255,0.1)', border: '1px solid rgba(41,151,255,0.3)',
              borderRadius: 14, padding: '0.6rem 1rem', textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#2997ff' }}>−{pct}%</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>кода меньше</div>
            </div>
          </div>
        )}
      </div>

      {/* Code panes */}
      <div style={{ display: 'flex', gap: '1.25rem', flex: 1, minHeight: 0, position: 'relative', zIndex: 1 }}>
        <CodePane code={VANILLA} label="Vanilla JS" color="#ff375f" lines={VANILLA_LINES} highlight="left" />
        <CodePane code={REACT}   label="React"      color="#30d158" lines={REACT_LINES}   highlight="right" />
      </div>

      <style>{`
        @keyframes popIn {
          from { opacity:0; transform: scale(0.8) translateY(-8px); }
          to   { opacity:1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  )
}
