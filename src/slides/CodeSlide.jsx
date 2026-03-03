import styles from './slides.module.css'

// Токенизация без конфликтующих регексов — обрабатываем строку посимвольно
function tokenize(line) {
  const keywords = new Set(['import','from','export','default','function','const','let','var','return','if','else','null','false','true','new','class','extends','throw','try','catch'])
  const hooks = new Set(['useState','useEffect','useRef','useMemo','useCallback','useContext','useReducer','useLocalStorage'])

  const tokens = []
  let i = 0

  while (i < line.length) {
    // Однострочный комментарий
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', value: line.slice(i) })
      break
    }
    // Строки в кавычках
    if (line[i] === '"' || line[i] === "'") {
      const q = line[i]
      let j = i + 1
      while (j < line.length && line[j] !== q) j++
      tokens.push({ type: 'string', value: line.slice(i, j + 1) })
      i = j + 1
      continue
    }
    // Шаблонная строка (backtick)
    if (line[i] === '`') {
      let j = i + 1
      while (j < line.length && line[j] !== '`') j++
      tokens.push({ type: 'string', value: line.slice(i, j + 1) })
      i = j + 1
      continue
    }
    // Идентификаторы и ключевые слова
    if (/[a-zA-Z_$]/.test(line[i])) {
      let j = i
      while (j < line.length && /\w/.test(line[j])) j++
      const word = line.slice(i, j)
      if (hooks.has(word)) tokens.push({ type: 'hook', value: word })
      else if (keywords.has(word)) tokens.push({ type: 'keyword', value: word })
      else tokens.push({ type: 'ident', value: word })
      i = j
      continue
    }
    // Числа
    if (/\d/.test(line[i])) {
      let j = i
      while (j < line.length && /[\d.]/.test(line[j])) j++
      tokens.push({ type: 'number', value: line.slice(i, j) })
      i = j
      continue
    }
    // Скобки
    if ('{}()[]'.includes(line[i])) {
      tokens.push({ type: 'bracket', value: line[i] })
      i++
      continue
    }
    // Всё остальное
    tokens.push({ type: 'plain', value: line[i] })
    i++
  }
  return tokens
}

const COLOR = {
  keyword: '#ff7b72',
  hook:    '#d2a8ff',
  string:  '#a5d6ff',
  number:  '#79c0ff',
  comment: '#6e7681',
  bracket: '#ffa657',
  ident:   '#e2e8f0',
  plain:   '#e2e8f0',
}

function CodeLine({ line, num }) {
  const tokens = tokenize(line)
  return (
    <div className={styles.codeLine}>
      <span className={styles.lineNum}>{num}</span>
      <span>
        {tokens.map((t, i) => (
          <span key={i} style={{ color: COLOR[t.type] }}>{t.value}</span>
        ))}
      </span>
    </div>
  )
}

function CodeBlock({ code, color }) {
  const lines = code.split('\n')
  return (
    <pre className={styles.codeBlock} style={{ borderLeftColor: color }}>
      {lines.map((line, i) => (
        <CodeLine key={i} line={line} num={i + 1} />
      ))}
    </pre>
  )
}

const codeExamples = [
  {
    title: 'Компонент с хуками',
    color: '#61dafb',
    code: `import { useState, useEffect } from 'react'

function UserCard({ userId }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/users/' + userId)
      .then(r => r.json())
      .then(data => {
        setUser(data)
        setLoading(false)
      })
  }, [userId])

  if (loading) return <Spinner />

  return (
    <div className="card">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  )
}`,
  },
  {
    title: 'Custom хук',
    color: '#4caf50',
    code: `// Логика вынесена в переиспользуемый хук
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(
    () => {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initial
    }
  )

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

// Использование в компоненте:
function Settings() {
  const [theme, setTheme] = useLocalStorage(
    'theme', 'dark'
  )
  return (
    <button onClick={() => setTheme(
      t => t === 'dark' ? 'light' : 'dark'
    )}>
      Тема: {theme}
    </button>
  )
}`,
  },
]

export default function CodeSlide() {
  return (
    <div className={styles.slide}>
      <h2 className={styles.slideTitle}>Код на практике</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', flex: 1 }}>
        {codeExamples.map(ex => (
          <div key={ex.title} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ color: ex.color, fontWeight: 600, fontSize: '0.95rem' }}>
              {ex.title}
            </div>
            <CodeBlock code={ex.code} color={ex.color} />
          </div>
        ))}
      </div>
    </div>
  )
}
