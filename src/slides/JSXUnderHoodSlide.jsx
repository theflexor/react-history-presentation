import { useState } from 'react'

const EXAMPLES = [
  {
    label: 'Простой элемент',
    jsx: `<h1 className="title">
  Hello, React!
</h1>`,
    compiled: `React.createElement(
  "h1",
  { className: "title" },
  "Hello, React!"
)`,
    result: `{
  type: "h1",
  props: {
    className: "title",
    children: "Hello, React!"
  }
}`,
  },
  {
    label: 'Компонент с пропсами',
    jsx: `<Button
  color="blue"
  onClick={handleClick}
>
  Нажми меня
</Button>`,
    compiled: `React.createElement(
  Button,
  {
    color: "blue",
    onClick: handleClick
  },
  "Нажми меня"
)`,
    result: `{
  type: Button, // ссылка на функцию!
  props: {
    color: "blue",
    onClick: handleClick,
    children: "Нажми меня"
  }
}`,
  },
  {
    label: 'Вложенные элементы',
    jsx: `<div className="card">
  <h2>{title}</h2>
  <p>{description}</p>
</div>`,
    compiled: `React.createElement(
  "div",
  { className: "card" },
  React.createElement("h2", null, title),
  React.createElement("p", null, description)
)`,
    result: `{
  type: "div",
  props: {
    className: "card",
    children: [
      { type: "h2", props: { children: title } },
      { type: "p",  props: { children: description } }
    ]
  }
}`,
  },
  {
    label: 'Условный рендеринг',
    jsx: `<div>
  {isLoading
    ? <Spinner />
    : <Content data={data} />
  }
</div>`,
    compiled: `React.createElement(
  "div",
  null,
  isLoading
    ? React.createElement(Spinner, null)
    : React.createElement(
        Content,
        { data: data }
      )
)`,
    result: `// JSX — это просто JavaScript!
// Тернарник, map(), && — всё работает
// потому что это обычные выражения JS

// Поэтому нельзя:
// if/else внутри JSX напрямую
// for loops (только .map())`,
  },
]

export default function JSXUnderHoodSlide() {
  const [active, setActive] = useState(0)
  const [tab, setTab] = useState('compiled') // 'compiled' | 'result'
  const ex = EXAMPLES[active]

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '0.9rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-20%', left: '-10%', width: '55vw', height: '55vw',
        background: 'radial-gradient(ellipse, rgba(41,151,255,0.06) 0%, transparent 65%)',
        pointerEvents: 'none',
      }}/>

      <h2 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem', margin: 0 }}>
        JSX под капотом
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: '#2997ff', borderRadius: 1 }}/>
      </h2>

      {/* Info banner */}
      <div style={{
        background: 'rgba(41,151,255,0.08)', border: '1px solid rgba(41,151,255,0.2)',
        borderRadius: 10, padding: '0.55rem 1rem',
        fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5,
      }}>
        <span style={{ color: '#2997ff', fontWeight: 700 }}>JSX</span> — это синтаксический сахар. Babel/SWC компилирует его в обычные вызовы JavaScript. React просто работает с объектами.
      </div>

      {/* Example tabs */}
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        {EXAMPLES.map((e, i) => (
          <button key={i} onClick={() => { setActive(i); setTab('compiled') }} style={{
            background: i === active ? 'rgba(41,151,255,0.15)' : 'rgba(255,255,255,0.04)',
            border: `1px solid ${i === active ? 'rgba(41,151,255,0.5)' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '980px', padding: '0.28rem 0.85rem',
            cursor: 'pointer', fontFamily: 'inherit',
            color: i === active ? '#2997ff' : 'rgba(255,255,255,0.4)',
            fontSize: '0.73rem', fontWeight: i === active ? 700 : 400,
            transition: 'all 0.2s',
          }}>{e.label}</button>
        ))}
      </div>

      {/* Three panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '0.85rem', flex: 1, minHeight: 0, alignItems: 'stretch' }}>

        {/* JSX */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', minHeight: 0 }}>
          <div style={{
            background: 'rgba(255,159,10,0.12)', border: '1px solid rgba(255,159,10,0.3)',
            borderRadius: '980px', padding: '0.2rem 0.75rem',
            fontSize: '0.7rem', fontWeight: 700, color: '#ff9f0a', width: 'fit-content',
          }}>JSX (пишем)</div>
          <CodePanel code={ex.jsx} topColor="#ff9f0a" />
        </div>

        {/* Arrow */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '0.3rem' }}>
          <div style={{ fontSize: '1.4rem', color: 'rgba(255,255,255,0.2)' }}>→</div>
          <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.15)', textAlign: 'center', lineHeight: 1.4 }}>
            Babel/<br/>SWC
          </div>
        </div>

        {/* Compiled / Result with tabs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', minHeight: 0 }}>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {[
              { key: 'compiled', label: 'JS (компилируется)', color: '#2997ff' },
              { key: 'result',   label: 'React Element',      color: '#30d158' },
            ].map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} style={{
                background: tab === t.key ? `${t.color}15` : 'rgba(255,255,255,0.03)',
                border: `1px solid ${tab === t.key ? t.color + '45' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: '980px', padding: '0.2rem 0.75rem',
                fontSize: '0.7rem', fontWeight: tab === t.key ? 700 : 400,
                color: tab === t.key ? t.color : 'rgba(255,255,255,0.3)',
                cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s',
              }}>{t.label}</button>
            ))}
          </div>
          <CodePanel
            code={tab === 'compiled' ? ex.compiled : ex.result}
            topColor={tab === 'compiled' ? '#2997ff' : '#30d158'}
          />
        </div>
      </div>

      {/* Footer note */}
      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 10, padding: '0.55rem 1rem',
        display: 'flex', gap: '2rem', justifyContent: 'center',
        fontSize: '0.73rem', color: 'rgba(255,255,255,0.35)',
      }}>
        <span>🔤 строка → <strong style={{ color: '#f5f5f7' }}>"div"</strong></span>
        <span>⚛️ компонент → <strong style={{ color: '#f5f5f7' }}>Button</strong> (ссылка)</span>
        <span>📦 результат → <strong style={{ color: '#f5f5f7' }}>plain object</strong></span>
      </div>
    </div>
  )
}

function CodePanel({ code, topColor }) {
  return (
    <div style={{
      flex: 1, background: '#0d0d0d',
      border: '1px solid rgba(255,255,255,0.06)',
      borderTop: `2px solid ${topColor}`,
      borderRadius: 12, overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      transition: 'border-color 0.3s',
    }}>
      <div style={{ display: 'flex', gap: 5, padding: '7px 10px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        {['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} style={{ width: 9, height: 9, borderRadius: '50%', background: c }}/>)}
      </div>
      <pre style={{
        flex: 1, margin: 0, padding: '0.85rem 1rem', overflow: 'auto',
        fontFamily: "'SF Mono','Fira Code',monospace",
        fontSize: '0.69rem', lineHeight: 1.7,
        color: 'rgba(255,255,255,0.7)',
      }}>{code}</pre>
    </div>
  )
}
