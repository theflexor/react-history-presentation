import { useState, useEffect, useRef } from 'react'
import styles from './slides.module.css'

function CounterDemo() {
  const [count, setCount] = useState(0)
  return (
    <div className={styles.demoBox}>
      <div className={styles.demoLabel}>useState — счётчик</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center' }}>
        <button className={styles.demoBtn} style={{ padding: '0.45rem 1rem' }} onClick={() => setCount(c => c - 1)}>−</button>
        <span style={{ fontSize: '2.2rem', fontWeight: 700, color: '#f5f5f7', minWidth: '3rem', textAlign: 'center', letterSpacing: '-0.03em' }}>
          {count}
        </span>
        <button className={styles.demoBtn} style={{ padding: '0.45rem 1rem' }} onClick={() => setCount(c => c + 1)}>+</button>
      </div>
      <button className={styles.demoBtnSecondary} onClick={() => setCount(0)}>Сбросить</button>
    </div>
  )
}

function TimerDemo() {
  const [running, setRunning] = useState(false)
  const [time, setTime] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    if (running) {
      ref.current = setInterval(() => setTime(t => t + 10), 10)
    } else {
      clearInterval(ref.current)
    }
    return () => clearInterval(ref.current)
  }, [running])

  const format = ms => {
    const s = Math.floor(ms / 1000)
    const m = Math.floor(ms % 1000 / 10)
    return `${String(s).padStart(2, '0')}.${String(m).padStart(2, '0')}`
  }

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoLabel}>useEffect — секундомер</div>
      <div style={{ fontSize: '2.4rem', fontWeight: 700, color: '#30d158', fontFamily: 'monospace', letterSpacing: '-0.02em' }}>
        {format(time)}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button className={styles.demoBtn} onClick={() => setRunning(r => !r)}>
          {running ? '⏸ Пауза' : '▶ Старт'}
        </button>
        <button className={styles.demoBtnSecondary} onClick={() => { setRunning(false); setTime(0) }}>↺</button>
      </div>
    </div>
  )
}

function ListDemo() {
  const [items, setItems] = useState(['React', 'JSX', 'Хуки'])
  const [input, setInput] = useState('')

  const add = () => {
    if (input.trim()) {
      setItems(prev => [...prev, input.trim()])
      setInput('')
    }
  }

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoLabel}>Список + управление state</div>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', width: '100%' }}>
        <input
          className={styles.demoInput}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder="Добавить элемент..."
        />
        <button className={styles.demoBtn} style={{ padding: '0.45rem 0.9rem' }} onClick={add}>+</button>
      </div>
      <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '0.4rem', justifyContent: 'center' }}>
        {items.map((item, i) => (
          <li key={i} style={{
            background: 'rgba(41,151,255,0.12)',
            border: '1px solid rgba(41,151,255,0.25)',
            borderRadius: '980px',
            padding: '0.2rem 0.8rem',
            fontSize: '0.8rem',
            cursor: 'pointer',
            color: '#2997ff',
            fontWeight: 500,
            transition: 'background 0.15s',
          }} onClick={() => setItems(items.filter((_, j) => j !== i))}>
            {item} ×
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function LiveDemoSlide() {
  return (
    <div className={styles.slide}>
      <h2 className={styles.slideTitle}>Live Demo — React в действии</h2>
      <p style={{ color: 'var(--text2)', textAlign: 'center', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
        Компоненты работают прямо сейчас — нажимай
      </p>
      <div className={styles.demoGrid}>
        <CounterDemo />
        <TimerDemo />
        <ListDemo />
      </div>
    </div>
  )
}
