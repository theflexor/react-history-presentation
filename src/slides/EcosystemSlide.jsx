import styles from './slides.module.css'

const ecosystem = [
  {
    category: 'Фреймворки',
    color: '#2997ff',
    items: [
      { name: 'Next.js', desc: 'SSR, SSG, App Router, full-stack' },
      { name: 'Remix', desc: 'Nested routing, loaders, actions' },
      { name: 'Gatsby', desc: 'Статические сайты, GraphQL' },
    ]
  },
  {
    category: 'Управление состоянием',
    color: '#ff375f',
    items: [
      { name: 'Redux Toolkit', desc: 'Глобальный стейт, предсказуемость' },
      { name: 'Zustand', desc: 'Лёгкий, минималистичный стор' },
      { name: 'Jotai / Recoil', desc: 'Атомарный подход к состоянию' },
    ]
  },
  {
    category: 'UI Библиотеки',
    color: '#ff9f0a',
    items: [
      { name: 'shadcn/ui', desc: 'Копипастируемые компоненты' },
      { name: 'Material UI', desc: 'Google Material Design' },
      { name: 'Ant Design', desc: 'Enterprise компоненты' },
    ]
  },
  {
    category: 'Запросы к API',
    color: '#30d158',
    items: [
      { name: 'TanStack Query', desc: 'Server state, кэширование' },
      { name: 'SWR', desc: 'Stale-While-Revalidate от Vercel' },
      { name: 'tRPC', desc: 'End-to-end типизация' },
    ]
  },
  {
    category: 'Тестирование',
    color: '#bf5af2',
    items: [
      { name: 'Vitest', desc: 'Быстрые unit тесты' },
      { name: 'React Testing Library', desc: 'Тесты как пользователь' },
      { name: 'Playwright', desc: 'E2E тестирование' },
    ]
  },
  {
    category: 'Стилизация',
    color: '#64d2ff',
    items: [
      { name: 'Tailwind CSS', desc: 'Utility-first CSS фреймворк' },
      { name: 'CSS Modules', desc: 'Изолированные стили' },
      { name: 'styled-components', desc: 'CSS-in-JS решение' },
    ]
  },
]

export default function EcosystemSlide() {
  return (
    <div className={styles.slide}>
      <h2 className={styles.slideTitle}>Экосистема React</h2>
      <div className={styles.ecoGrid}>
        {ecosystem.map(cat => (
          <div key={cat.category} className={styles.ecoCard} style={{ '--c': cat.color }}>
            <div className={styles.ecoHeader} style={{ color: cat.color }}>
              {cat.category}
            </div>
            {cat.items.map(item => (
              <div key={item.name} className={styles.ecoItem}>
                <span className={styles.ecoName}>{item.name}</span>
                <span className={styles.ecoDesc}>{item.desc}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
