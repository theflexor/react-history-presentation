import { useState, useEffect } from 'react'

const STEPS = [
  {
    id: 0, phase: 'mount',
    label: '1. Компонент монтируется',
    desc: 'React рендерит компонент первый раз. После того как DOM обновился — запускается эффект.',
    code: `useEffect(() => {
  console.log('Effect ran!')
  // Подписка, fetch, timer...
}, [dep])`,
    events: [
      { t: 'render',  label: 'Render',       color: '#2997ff', side: 'left' },
      { t: 'dom',     label: 'DOM обновлён', color: '#64d2ff', side: 'left' },
      { t: 'effect',  label: '▶ Effect запущен', color: '#30d158', side: 'right', highlight: true },
    ],
    log: 'Mount → Effect ran!',
  },
  {
    id: 1, phase: 'update',
    label: '2. dep изменился → re-run',
    desc: 'Зависимость dep изменилась. React сначала вызывает cleanup старого эффекта, потом запускает новый.',
    code: `useEffect(() => {
  const sub = subscribe(dep)
  return () => sub.unsubscribe() // cleanup
}, [dep]) // dep изменился`,
    events: [
      { t: 'render',  label: 'Re-render',     color: '#2997ff', side: 'left' },
      { t: 'dom',     label: 'DOM обновлён',  color: '#64d2ff', side: 'left' },
      { t: 'cleanup', label: '🧹 Cleanup старого', color: '#ff375f', side: 'right', highlight: true },
      { t: 'effect',  label: '▶ Новый эффект', color: '#30d158', side: 'right', highlight: true },
    ],
    log: 'dep changed → cleanup() → Effect ran!',
  },
  {
    id: 2, phase: 'nodep',
    label: '3. [] — только при монтировании',
    desc: 'Пустой массив [] = эффект запускается один раз. Cleanup вызывается при unmount.',
    code: `useEffect(() => {
  const id = setInterval(tick, 1000)
  return () => clearInterval(id) // при unmount
}, []) // пустой массив`,
    events: [
      { t: 'mount',   label: 'Mount',         color: '#2997ff', side: 'left' },
      { t: 'effect',  label: '▶ Effect (1 раз)', color: '#30d158', side: 'right', highlight: true },
      { t: 'update',  label: 'Re-render × N', color: '#ff9f0a', side: 'left' },
      { t: 'skip',    label: '⏭ Effect пропущен', color: '#6e6e73', side: 'right' },
      { t: 'unmount', label: 'Unmount',        color: '#bf5af2', side: 'left' },
      { t: 'cleanup', label: '🧹 Cleanup',     color: '#ff375f', side: 'right', highlight: true },
    ],
    log: 'mount → Effect → [re-renders skipped] → unmount → cleanup',
  },
  {
    id: 3, phase: 'nodeps',
    label: '4. Без массива — каждый рендер',
    desc: 'Без второго аргумента эффект запускается ПОСЛЕ КАЖДОГО рендера. Обычно это ошибка!',
    code: `// ⚠️ Опасно — бесконечный цикл!
useEffect(() => {
  setCount(c => c + 1) // вызывает ре-рендер
  // → снова effect → снова ре-рендер...
}) // нет массива зависимостей`,
    events: [
      { t: 'render',  label: 'Render',        color: '#2997ff', side: 'left' },
      { t: 'effect',  label: '▶ Effect',       color: '#ff375f', side: 'right', highlight: true },
      { t: 'render2', label: 'Render снова',   color: '#2997ff', side: 'left' },
      { t: 'effect2', label: '▶ Effect снова', color: '#ff375f', side: 'right', highlight: true },
      { t: 'inf',     label: '♾ бесконечно…',  color: '#ff375f', side: 'right', highlight: true },
    ],
    log: '⚠️ render → effect → render → effect → ∞',
  },
  {
    id: 4, phase: 'unmount',
    label: '5. Cleanup при unmount',
    desc: 'Когда компонент удаляется из DOM, React вызывает cleanup-функцию. Важно для таймеров, подписок, WebSocket.',
    code: `useEffect(() => {
  const ws = new WebSocket(url)
  ws.onmessage = handleMsg

  return () => {
    ws.close() // cleanup при unmount
    console.log('WebSocket closed')
  }
}, [url])`,
    events: [
      { t: 'mount',   label: 'Mount',          color: '#2997ff', side: 'left' },
      { t: 'effect',  label: '▶ WebSocket open', color: '#30d158', side: 'right', highlight: true },
      { t: 'work',    label: 'Компонент живёт…', color: '#64d2ff', side: 'left' },
      { t: 'unmount', label: 'Unmount',          color: '#bf5af2', side: 'left' },
      { t: 'cleanup', label: '🧹 ws.close()',    color: '#ff375f', side: 'right', highlight: true },
    ],
    log: 'mount → ws.open → ... → unmount → ws.close()',
  },
]

const phaseColors = {
  mount:   '#2997ff',
  update:  '#ff9f0a',
  nodep:   '#30d158',
  nodeps:  '#ff375f',
  unmount: '#bf5af2',
}

export default function UseEffectVizSlide() {
  const [stepIdx, setStepIdx] = useState(0)
  const [evVisible, setEvVisible] = useState(0)
  const step = STEPS[stepIdx]
  const color = phaseColors[step.phase]

  useEffect(() => {
    setEvVisible(0)
    let i = 0
    const t = setInterval(() => {
      i++
      setEvVisible(i)
      if (i >= step.events.length) clearInterval(t)
    }, 280)
    return () => clearInterval(t)
  }, [stepIdx])

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '1.75rem 3rem', height: '100%', gap: '1rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-30%', right: '-10%', width: '50vw', height: '50vw',
        background: `radial-gradient(ellipse, ${color}08 0%, transparent 70%)`,
        pointerEvents: 'none', transition: 'background 0.5s',
      }}/>

      {/* Title */}
      <div>
        <h2 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#f5f5f7', position: 'relative', paddingBottom: '0.6rem' }}>
          useEffect — жизненный цикл
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: 48, height: 2, background: color, borderRadius: 1, transition: 'background 0.3s' }}/>
        </h2>
      </div>

      {/* Step tabs */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {STEPS.map((s, i) => (
          <button key={i} onClick={() => setStepIdx(i)} style={{
            background: i === stepIdx ? `${phaseColors[s.phase]}18` : 'rgba(255,255,255,0.04)',
            border: `1px solid ${i === stepIdx ? phaseColors[s.phase] + '55' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '980px', padding: '0.3rem 0.85rem',
            cursor: 'pointer', fontFamily: 'inherit',
            color: i === stepIdx ? phaseColors[s.phase] : 'rgba(255,255,255,0.4)',
            fontSize: '0.75rem', fontWeight: i === stepIdx ? 700 : 400,
            transition: 'all 0.2s',
          }}>{s.label}</button>
        ))}
      </div>

      {/* Desc */}
      <div style={{
        background: `${color}12`, border: `1px solid ${color}33`,
        borderRadius: 12, padding: '0.75rem 1rem',
        fontSize: '0.83rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5,
        display: 'flex', gap: '0.75rem', alignItems: 'center',
        transition: 'background 0.3s, border-color 0.3s',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, flexShrink: 0, boxShadow: `0 0 8px ${color}` }}/>
        {step.desc}
      </div>

      {/* Main */}
      <div style={{ display: 'flex', gap: '1.5rem', flex: 1, minHeight: 0 }}>

        {/* Timeline */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'relative' }}>
          <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
            Последовательность событий
          </div>
          {/* Центральная линия */}
          <div style={{
            position: 'absolute', left: '50%', top: 28, bottom: 0,
            width: 1, background: 'rgba(255,255,255,0.06)',
            transform: 'translateX(-50%)',
          }}/>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {step.events.map((ev, i) => (
              <div key={i} style={{
                display: 'flex',
                justifyContent: ev.side === 'left' ? 'flex-start' : 'flex-end',
                opacity: i < evVisible ? 1 : 0,
                transform: i < evVisible
                  ? 'translateX(0)'
                  : ev.side === 'left' ? 'translateX(-16px)' : 'translateX(16px)',
                transition: 'opacity 0.3s ease, transform 0.3s ease',
              }}>
                <div style={{
                  background: ev.highlight ? `${ev.color}18` : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${ev.highlight ? ev.color + '44' : 'rgba(255,255,255,0.07)'}`,
                  borderRadius: 10, padding: '0.45rem 0.85rem',
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  maxWidth: '44%',
                  boxShadow: ev.highlight ? `0 0 12px ${ev.color}22` : 'none',
                }}>
                  <div style={{
                    width: 6, height: 6, borderRadius: '50%',
                    background: ev.color, flexShrink: 0,
                    boxShadow: ev.highlight ? `0 0 6px ${ev.color}` : 'none',
                  }}/>
                  <span style={{ color: ev.highlight ? ev.color : 'rgba(255,255,255,0.55)', fontSize: '0.78rem', fontWeight: ev.highlight ? 600 : 400 }}>
                    {ev.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Log */}
          {evVisible >= step.events.length && (
            <div style={{
              marginTop: 'auto',
              background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 10, padding: '0.5rem 0.85rem',
              fontFamily: 'monospace', fontSize: '0.72rem',
              color: '#30d158',
              animation: 'fadeUp 0.3s ease',
            }}>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>console: </span>
              {step.log}
            </div>
          )}
        </div>

        {/* Code */}
        <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
            Код
          </div>
          <div style={{
            background: '#0d0d0d', border: `1px solid rgba(255,255,255,0.07)`,
            borderTop: `2px solid ${color}`,
            borderRadius: 14, overflow: 'hidden', flex: 1,
            transition: 'border-color 0.3s',
          }}>
            <div style={{ display: 'flex', gap: 6, padding: '8px 12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              {['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }}/>)}
            </div>
            <pre style={{
              margin: 0, padding: '1rem', overflow: 'auto',
              fontFamily: "'SF Mono','Fira Code',monospace",
              fontSize: '0.73rem', lineHeight: 1.7,
              color: 'rgba(255,255,255,0.7)',
            }}>{step.code}</pre>
          </div>
        </div>
      </div>

      {/* Prev/Next */}
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
        <button onClick={() => setStepIdx(i => Math.max(0, i - 1))} disabled={stepIdx === 0} style={{
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
          color: 'rgba(255,255,255,0.5)', borderRadius: '980px', padding: '0.4rem 1.25rem',
          cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.82rem',
          opacity: stepIdx === 0 ? 0.3 : 1,
        }}>← Назад</button>
        <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.82rem', display: 'flex', alignItems: 'center' }}>
          {stepIdx + 1} / {STEPS.length}
        </span>
        <button onClick={() => setStepIdx(i => Math.min(STEPS.length - 1, i + 1))} disabled={stepIdx === STEPS.length - 1} style={{
          background: `${color}22`, border: `1px solid ${color}55`,
          color, borderRadius: '980px', padding: '0.4rem 1.25rem',
          cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.82rem', fontWeight: 600,
          opacity: stepIdx === STEPS.length - 1 ? 0.3 : 1,
          transition: 'all 0.2s',
        }}>Далее →</button>
      </div>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  )
}
