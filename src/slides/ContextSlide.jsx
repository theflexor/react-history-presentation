import { useState } from "react"

const STEPS = [
  {
    id: "problem",
    label: "Проблема: Props Drilling",
    color: "#ff375f",
    desc: "Чтобы передать theme в глубоко вложенный компонент — нужно пробросить его через каждый промежуточный.",
    code: `// ❌ Props Drilling — утомительно
function App() {
  const [theme, setTheme] = useState('dark')
  return <Layout theme={theme} />
}

function Layout({ theme }) {       // не использует
  return <Header theme={theme} />  // просто передаёт
}

function Header({ theme }) {       // не использует
  return <Nav theme={theme} />     // просто передаёт
}

function Nav({ theme }) {
  return <div className={theme}>Nav</div> // наконец!
}`,
    diagram: "drilling",
  },
  {
    id: "create",
    label: "Создаём Context",
    color: "#ff9f0a",
    desc: "createContext() создаёт объект с Provider и Consumer. Provider оборачивает дерево и предоставляет значение.",
    code: `// ✅ Шаг 1: Создаём контекст
import { createContext } from 'react'

const ThemeContext = createContext('light') // дефолт

// ✅ Шаг 2: Оборачиваем в Provider
function App() {
  const [theme, setTheme] = useState('dark')

  return (
    <ThemeContext.Provider value={theme}>
      <Layout />  {/* theme НЕ передаём! */}
    </ThemeContext.Provider>
  )
}`,
    diagram: "provider",
  },
  {
    id: "consume",
    label: "Читаем Context",
    color: "#30d158",
    desc: "useContext() читает ближайшее значение Provider. Компонент автоматически перерендерится при изменении значения.",
    code: `// ✅ Шаг 3: useContext в любом потомке
import { useContext } from 'react'

function Nav() {
  // Прямой доступ — без промежуточных!
  const theme = useContext(ThemeContext)

  return <div className={theme}>Nav</div>
}

// Layout и Header вообще не знают о theme
function Layout() { return <Header /> }
function Header() { return <Nav /> }`,
    diagram: "consume",
  },
  {
    id: "custom",
    label: "Кастомный хук",
    color: "#2997ff",
    desc: "Лучшая практика — обернуть useContext в кастомный хук. Это даёт валидацию и чистый API.",
    code: `// ✅ Best practice: кастомный хук
const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark')

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme: нет Provider!')
  return ctx
}

// Использование:
function Nav() {
  const { theme, setTheme } = useTheme() // ✨
}`,
    diagram: "consume",
  },
]

// Компоненты диаграммы
const TREE_NODES = [
  { id: "App", x: 50, y: 10, label: "App", provider: true },
  { id: "Layout", x: 50, y: 30, label: "Layout", provider: false },
  { id: "Header", x: 50, y: 50, label: "Header", provider: false },
  { id: "Nav", x: 50, y: 70, label: "Nav", consumer: true },
]
const TREE_EDGES = [
  { from: "App", to: "Layout", fx: 50, fy: 10, tx: 50, ty: 30 },
  { from: "Layout", to: "Header", fx: 50, fy: 30, tx: 50, ty: 50 },
  { from: "Header", to: "Nav", fx: 50, fy: 50, tx: 50, ty: 70 },
]

export default function ContextSlide() {
  const [stepIdx, setStepIdx] = useState(0)
  const step = STEPS[stepIdx]

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "1.75rem 3rem",
        height: "100%",
        gap: "0.9rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: "50vw",
          height: "50vw",
          background: `radial-gradient(ellipse, ${step.color}06 0%, transparent 70%)`,
          pointerEvents: "none",
          transition: "background 0.4s",
        }}
      />

      <h2
        style={{
          fontSize: "1.65rem",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          color: "#f5f5f7",
          position: "relative",
          paddingBottom: "0.6rem",
          margin: 0,
        }}
      >
        Context — телепортация данных
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 48,
            height: 2,
            background: step.color,
            borderRadius: 1,
            transition: "background 0.3s",
          }}
        />
      </h2>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
        {STEPS.map((s, i) => (
          <button
            key={i}
            onClick={() => setStepIdx(i)}
            style={{
              background:
                i === stepIdx ? `${s.color}18` : "rgba(255,255,255,0.04)",
              border: `1px solid ${i === stepIdx ? s.color + "55" : "rgba(255,255,255,0.08)"}`,
              borderRadius: "980px",
              padding: "0.3rem 0.9rem",
              cursor: "pointer",
              fontFamily: "inherit",
              color: i === stepIdx ? s.color : "rgba(255,255,255,0.4)",
              fontSize: "0.73rem",
              fontWeight: i === stepIdx ? 700 : 400,
              transition: "all 0.2s",
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Desc */}
      <div
        style={{
          background: `${step.color}10`,
          border: `1px solid ${step.color}30`,
          borderRadius: 10,
          padding: "0.55rem 1rem",
          fontSize: "0.79rem",
          color: "rgba(255,255,255,0.65)",
          lineHeight: 1.5,
          transition: "background 0.3s, border-color 0.3s",
        }}
      >
        {step.desc}
      </div>

      {/* Main: diagram + code */}
      <div style={{ display: "flex", gap: "1rem", flex: 1, minHeight: 0 }}>
        {/* Diagram */}
        <div
          style={{
            width: 500,
            display: "flex",
            flexDirection: "column",
            gap: "0.35rem",
          }}
        >
          <div
            style={{
              fontSize: "0.62rem",
              color: "rgba(255,255,255,0.25)",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Дерево
          </div>
          <div style={{ flex: 1, position: "relative" }}>
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 100 85"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Provider aura */}
              {step.id !== "problem" && (
                <ellipse
                  cx="50"
                  cy="40"
                  rx="35"
                  ry="38"
                  fill={`${step.color}06`}
                  stroke={`${step.color}20`}
                  strokeWidth="0.5"
                  strokeDasharray="3,2"
                />
              )}

              {/* Edges */}
              {TREE_EDGES.map((e, i) => {
                const isDrilling = step.id === "problem"
                return (
                  <g key={i}>
                    <line
                      x1={e.fx}
                      y1={e.fy + 5}
                      x2={e.tx}
                      y2={e.ty - 5}
                      stroke={isDrilling ? "#ff375f" : "rgba(255,255,255,0.1)"}
                      strokeWidth={isDrilling ? 0.7 : 0.3}
                    />
                    {isDrilling && (
                      <text
                        x={(e.fx + e.tx) / 2 + 3}
                        y={(e.fy + e.ty) / 2 + 1}
                        fontSize="2"
                        fill="rgba(255,55,95,0.6)"
                        textAnchor="middle"
                      >
                        theme
                      </text>
                    )}
                  </g>
                )
              })}

              {/* Context arrow (teleport) */}
              {step.id === "consume" || step.id === "custom" ? (
                <line
                  x1="50"
                  y1="15"
                  x2="50"
                  y2="65"
                  stroke={step.color}
                  strokeWidth="0.8"
                  strokeDasharray="3,2"
                  style={{ filter: `drop-shadow(0 0 3px ${step.color})` }}
                />
              ) : null}

              {/* Nodes */}
              {TREE_NODES.map((node) => {
                const isProvider = node.provider && step.id !== "problem"
                const isConsumer = node.consumer
                const nodeColor = isProvider
                  ? step.color
                  : isConsumer &&
                      (step.id === "consume" || step.id === "custom")
                    ? step.color
                    : null
                return (
                  <g key={node.id}>
                    <rect
                      x={node.x - 12}
                      y={node.y - 5}
                      width={24}
                      height={10}
                      rx={3}
                      fill={
                        nodeColor ? `${nodeColor}20` : "rgba(255,255,255,0.05)"
                      }
                      stroke={nodeColor ? nodeColor : "rgba(255,255,255,0.12)"}
                      strokeWidth={nodeColor ? 0.6 : 0.3}
                      style={{
                        filter: nodeColor
                          ? `drop-shadow(0 0 4px ${nodeColor}66)`
                          : "none",
                      }}
                    />
                    <text
                      x={node.x}
                      y={node.y + 1.5}
                      textAnchor="middle"
                      fontSize="2.6"
                      fill={nodeColor ? nodeColor : "rgba(255,255,255,0.45)"}
                      fontWeight={nodeColor ? "bold" : "normal"}
                      style={{ fontFamily: "inherit" }}
                    >
                      {node.label}
                    </text>
                    {isProvider && (
                      <text
                        x={node.x}
                        y={node.y + 7.5}
                        textAnchor="middle"
                        fontSize="1.8"
                        fill={`${step.color}cc`}
                      >
                        Provider
                      </text>
                    )}
                    {isConsumer &&
                      (step.id === "consume" || step.id === "custom") && (
                        <text
                          x={node.x}
                          y={node.y + 7.5}
                          textAnchor="middle"
                          fontSize="1.8"
                          fill={`${step.color}cc`}
                        >
                          useContext ✓
                        </text>
                      )}
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Code */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "0.35rem",
            minHeight: 0,
          }}
        >
          <div
            style={{
              fontSize: "0.62rem",
              color: "rgba(255,255,255,0.25)",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Код
          </div>
          <div
            style={{
              flex: 1,
              background: "#0d0d0d",
              border: "1px solid rgba(255,255,255,0.06)",
              borderTop: `2px solid ${step.color}`,
              borderRadius: 14,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "border-color 0.3s",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 5,
                padding: "7px 10px",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <div
                  key={c}
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: c,
                  }}
                />
              ))}
            </div>
            <pre
              style={{
                flex: 1,
                margin: 0,
                padding: "0.85rem 1rem",
                overflow: "auto",
                fontFamily: "'SF Mono','Fira Code',monospace",
                fontSize: "0.69rem",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.7)",
              }}
            >
              {step.code}
            </pre>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div
        style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}
      >
        <button
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          disabled={stepIdx === 0}
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.5)",
            borderRadius: "980px",
            padding: "0.4rem 1.25rem",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: "0.82rem",
            opacity: stepIdx === 0 ? 0.3 : 1,
          }}
        >
          ← Назад
        </button>
        <span
          style={{
            color: "rgba(255,255,255,0.2)",
            fontSize: "0.82rem",
            display: "flex",
            alignItems: "center",
          }}
        >
          {stepIdx + 1} / {STEPS.length}
        </span>
        <button
          onClick={() => setStepIdx((i) => Math.min(STEPS.length - 1, i + 1))}
          disabled={stepIdx === STEPS.length - 1}
          style={{
            background: `${step.color}22`,
            border: `1px solid ${step.color}55`,
            color: step.color,
            borderRadius: "980px",
            padding: "0.4rem 1.25rem",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: "0.82rem",
            fontWeight: 600,
            opacity: stepIdx === STEPS.length - 1 ? 0.3 : 1,
            transition: "all 0.2s",
          }}
        >
          Далее →
        </button>
      </div>
    </div>
  )
}
