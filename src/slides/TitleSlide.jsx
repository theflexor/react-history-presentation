import { useEffect, useRef } from 'react'
import styles from './slides.module.css'

function ReactLogo() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    let angle = 0
    let rafId
    const tick = () => {
      angle += 0.4
      if (el) el.style.transform = `rotate(${angle}deg)`
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <svg ref={ref} width="140" height="140" viewBox="-11.5 -10.23 23 20.46" fill="none">
      <circle cx="0" cy="0" r="2.05" fill="rgba(255,255,255,0.9)" />
      <g stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  )
}

export default function TitleSlide() {
  return (
    <div className={styles.slide} style={{
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      gap: '1.75rem',
    }}>
      <ReactLogo />
      <div>
        <h1 className={styles.titleHuge}>React</h1>
        <p className={styles.titleSub}>Библиотека для создания пользовательских интерфейсов</p>
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
        {['Декларативность', 'Компонентность', 'Производительность'].map(tag => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>
      <p style={{ color: 'var(--text3)', fontSize: '0.78rem', marginTop: '1.5rem', letterSpacing: '0.02em' }}>
        ← → для навигации
      </p>
    </div>
  )
}
