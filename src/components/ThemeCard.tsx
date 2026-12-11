interface ImpactItem {
  headline: string
  detail: string
  source: string
}

interface ThemeCardProps {
  id: string
  theme: string
  summary: string
  items: ImpactItem[]
}

export default function ThemeCard({ id, theme, summary, items }: ThemeCardProps) {
  return (
    <article className="theme-card" id={id}>
      <h2 className="theme-name">{theme}</h2>
      <p className="theme-summary">{summary}</p>
      <ul className="theme-items" role="list">
        {items.map((item) => (
          <li key={item.headline}>
            <span className="theme-headline">{item.headline}</span>
            <span className="theme-detail">{item.detail}</span>
            <span className="theme-source">Source: {item.source}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}
