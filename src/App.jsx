import { useState, useEffect, useCallback } from "react"
import TitleSlide from "./slides/TitleSlide"
import History1Slide from "./slides/History1Slide"
import History2Slide from "./slides/History2Slide"
import History3Slide from "./slides/History3Slide"
import History4Slide from "./slides/History4Slide"
import ReactInNumbersSlide from "./slides/ReactInNumbersSlide"
import WhyReactSlide from "./slides/WhyReactSlide"
import ConceptsSlide from "./slides/ConceptsSlide"
import JSXUnderHoodSlide from "./slides/JSXUnderHoodSlide"
import VirtualDOMSlide from "./slides/VirtualDOMSlide"
import VanillaVsReactSlide from "./slides/VanillaVsReactSlide"
import FrameworkCompareSlide from "./slides/FrameworkCompareSlide"
import CodeSlide from "./slides/CodeSlide"
import UseStateVizSlide from "./slides/UseStateVizSlide"
import UseEffectVizSlide from "./slides/UseEffectVizSlide"
import PropsFlowSlide from "./slides/PropsFlowSlide"
import ContextSlide from "./slides/ContextSlide"
import HooksCheatSheetSlide from "./slides/HooksCheatSheetSlide"
import StateManagementSlide from "./slides/StateManagementSlide"
import ReRenderSlide from "./slides/ReRenderSlide"
import CommonMistakesSlide from "./slides/CommonMistakesSlide"
import FindTheBugSlide from "./slides/FindTheBugSlide"
import LiveDemoSlide from "./slides/LiveDemoSlide"
import EcosystemSlide from "./slides/EcosystemSlide"
import RoadmapSlide from "./slides/RoadmapSlide"
import QuizSlide from "./slides/QuizSlide"
import OutroSlide from "./slides/OutroSlide"
import "./App.css"

const slides = [
  // — Вступление —
  { component: TitleSlide, title: "React", section: "Вступление" },
  { component: History1Slide, title: "2011", section: "История" },
  { component: History2Slide, title: "2013", section: "История" },
  { component: History3Slide, title: "Хуки", section: "История" },
  { component: History4Slide, title: "Сейчас", section: "История" },
  { component: ReactInNumbersSlide, title: "Цифры", section: "История" },
  // — Основы —
  { component: WhyReactSlide, title: "Почему?", section: "Основы" },
  { component: ConceptsSlide, title: "Концепции", section: "Основы" },
  { component: JSXUnderHoodSlide, title: "JSX", section: "Основы" },
  { component: VirtualDOMSlide, title: "Virtual DOM", section: "Основы" },
  // — Сравнения —
  { component: VanillaVsReactSlide, title: "vs Vanilla", section: "Сравнение" },
  {
    component: FrameworkCompareSlide,
    title: "Фреймворки",
    section: "Сравнение",
  },
  // — Хуки и паттерны —
  { component: CodeSlide, title: "Код", section: "Хуки" },
  { component: UseStateVizSlide, title: "useState", section: "Хуки" },
  { component: UseEffectVizSlide, title: "useEffect", section: "Хуки" },
  { component: PropsFlowSlide, title: "Props", section: "Хуки" },
  { component: ContextSlide, title: "Context", section: "Хуки" },
  { component: HooksCheatSheetSlide, title: "Шпаргалка", section: "Хуки" },
  { component: StateManagementSlide, title: "State", section: "Хуки" },
  { component: ReRenderSlide, title: "Рендер", section: "Хуки" },
  // — Практика —
  { component: CommonMistakesSlide, title: "Ошибки", section: "Практика" },
  { component: FindTheBugSlide, title: "Найди баг", section: "Практика" },
  { component: LiveDemoSlide, title: "Live Demo", section: "Практика" },
  // — Экосистема —
  { component: EcosystemSlide, title: "Экосистема", section: "Экосистема" },
  { component: RoadmapSlide, title: "Roadmap", section: "Экосистема" },
  // — Финал —
  { component: QuizSlide, title: "Quiz", section: "Финал" },
  { component: OutroSlide, title: "Итог", section: "Финал" },
]

export default function App() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState("forward")

  const goNext = useCallback(() => {
    setDirection("forward")
    setCurrent((c) => Math.min(c + 1, slides.length - 1))
  }, [])

  const goPrev = useCallback(() => {
    setDirection("back")
    setCurrent((c) => Math.max(c - 1, 0))
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ")
        goNext()
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") goPrev()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [goNext, goPrev])

  const Slide = slides[current].component
  const animClass = direction === "forward" ? "slide-enter" : "slide-enter-back"

  return (
    <div className="presentation">
      <div className="header">
        <div className="header-left">
          <span className="react-badge">
            <svg
              width="14"
              height="14"
              viewBox="-11.5 -10.23 23 20.46"
              fill="none"
            >
              <circle cx="0" cy="0" r="2.05" fill="rgba(255,255,255,0.7)" />
              <g stroke="rgba(255,255,255,0.4)" strokeWidth="1" fill="none">
                <ellipse rx="11" ry="4.2" />
                <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                <ellipse rx="11" ry="4.2" transform="rotate(120)" />
              </g>
            </svg>
            React
          </span>
          <span className="section-label">{slides[current].section}</span>
        </div>

        <div className="header-center">
          {slides.map((s, i) => (
            <button
              key={i}
              className={`nav-dot${i === current ? " active" : ""}`}
              onClick={() => {
                setDirection(i > current ? "forward" : "back")
                setCurrent(i)
              }}
              title={s.title}
            >
              <span className="nav-dot-label">{s.title}</span>
            </button>
          ))}
        </div>

        <div className="header-right">
          <span className="slide-counter">
            {current + 1} / {slides.length}
          </span>
        </div>
      </div>

      <div className={`slide-container ${animClass}`} key={current}>
        <Slide />
      </div>

      {/* <div className="footer">
        <button className="nav-btn" onClick={goPrev} disabled={current === 0}>
          ← Назад
        </button>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((current + 1) / slides.length) * 100}%` }}
          />
        </div>
        <span className="slide-hint">{slides[current].title}</span>
        <button
          className="nav-btn"
          onClick={goNext}
          disabled={current === slides.length - 1}
        >
          Далее →
        </button>
      </div> */}
    </div>
  )
}
