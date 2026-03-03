import { useEffect, useState, useRef } from "react"

const links = [
  {
    label: "react.dev",
    desc: "Официальная документация",
    icon: "📖",
    color: "#2997ff",
  },
  {
    label: "react.dev/learn",
    desc: "Интерактивный курс от команды React",
    icon: "🎓",
    color: "#30d158",
  },
  {
    label: "roadmap.sh/react",
    desc: "Роадмап React-разработчика",
    icon: "🗺️",
    color: "#bf5af2",
  },
  {
    label: "github.com/facebook/react",
    desc: "Исходный код и issues",
    icon: "⭐",
    color: "#ff9f0a",
  },
]

function Particle({ x, y, color, size, duration }) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        opacity: 0,
        animation: `orb ${duration}s ease-in-out infinite`,
        animationDelay: `${Math.random() * 3}s`,
      }}
    />
  )
}

export default function OutroSlide() {
  const [phase, setPhase] = useState(0)
  const particles = useRef(
    Array.from({ length: 18 }, (_, i) => ({
      x: 5 + Math.random() * 90,
      y: 5 + Math.random() * 90,
      color: ["#2997ff", "#bf5af2", "#30d158", "#ff9f0a", "#ff375f"][i % 5],
      size: 3 + Math.random() * 5,
      duration: 3 + Math.random() * 4,
    })),
  ).current

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 100),
      setTimeout(() => setPhase(2), 500),
      setTimeout(() => setPhase(3), 900),
      setTimeout(() => setPhase(4), 1300),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        padding: "2rem 4rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        gap: "1.5rem",
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, rgba(41,151,255,0.08) 0%, transparent 65%)",
        }}
      />

      {/* Частицы */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {particles.map((p, i) => (
          <Particle key={i} {...p} />
        ))}
      </div>

      {/* Атом */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          opacity: phase >= 1 ? 1 : 0,
          transform: phase >= 1 ? "scale(1)" : "scale(0.4)",
          transition:
            "opacity 0.6s cubic-bezier(0.34,1.56,0.64,1), transform 0.6s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        <AtomLogo />
      </div>

      {/* Заголовок */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <h2
          style={{
            fontSize: "3rem",
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 1.05,
            background:
              "linear-gradient(135deg, #fff 30%, rgba(255,255,255,0.35))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            opacity: phase >= 2 ? 1 : 0,
            transform: phase >= 2 ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          Спасибо за внимание
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.35)",
            fontSize: "0.95rem",
            marginTop: "0.5rem",
            opacity: phase >= 2 ? 1 : 0,
            transition: "opacity 0.5s ease 0.15s",
          }}
        >
          React — не просто библиотека, это способ думать об интерфейсах
        </p>
      </div>

      {/* Ссылки */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "0.75rem",
          maxWidth: "580px",
          width: "100%",
          position: "relative",
          zIndex: 1,
          opacity: phase >= 3 ? 1 : 0,
          transform: phase >= 3 ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.5s ease, transform 0.5s ease",
        }}
      >
        {links.map((l) => (
          <div
            key={l.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.85rem",
              background: `${l.color}0d`,
              border: `1px solid ${l.color}22`,
              borderRadius: 16,
              padding: "0.85rem 1.1rem",
              textAlign: "left",
              transition: "background 0.2s, border-color 0.2s",
              cursor: "default",
            }}
          >
            <span style={{ fontSize: "1.4rem" }}>{l.icon}</span>
            <div>
              <div
                style={{
                  color: l.color,
                  fontWeight: 600,
                  fontSize: "0.82rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {l.label}
              </div>
              <div
                style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.72rem" }}
              >
                {l.desc}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes orb {
          0%,100% { opacity:0; transform: scale(1) translate(0,0); }
          25%      { opacity:0.4; transform: scale(1.5) translate(8px,-8px); }
          75%      { opacity:0.2; transform: scale(0.8) translate(-6px,6px); }
        }
      `}</style>
    </div>
  )
}

function AtomLogo() {
  const ref1 = useRef(null)
  const ref2 = useRef(null)
  const ref3 = useRef(null)
  useEffect(() => {
    let a = 0
    const t = setInterval(() => {
      a += 0.6
      if (ref1.current) ref1.current.style.transform = `rotate(${a}deg)`
      if (ref2.current) ref2.current.style.transform = `rotate(${a + 60}deg)`
      if (ref3.current) ref3.current.style.transform = `rotate(${a + 120}deg)`
    }, 16)
    return () => clearInterval(t)
  }, [])

  return (
    <svg width="80" height="80" viewBox="-11.5 -10.23 23 20.46" fill="none">
      <circle
        cx="0"
        cy="0"
        r="2.2"
        fill="rgba(255,255,255,0.9)"
        style={{ filter: "drop-shadow(0 0 4px rgba(255,255,255,0.5))" }}
      />
      <ellipse
        ref={ref1}
        rx="11"
        ry="4.2"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="0.7"
        fill="none"
      />
      <ellipse
        ref={ref2}
        rx="11"
        ry="4.2"
        stroke="rgba(41,151,255,0.4)"
        strokeWidth="0.7"
        fill="none"
      />
      <ellipse
        ref={ref3}
        rx="11"
        ry="4.2"
        stroke="rgba(191,90,242,0.35)"
        strokeWidth="0.7"
        fill="none"
      />
    </svg>
  )
}
