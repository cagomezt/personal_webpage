import impact from '../data/impact.json'
import ThemeCard from '../components/ThemeCard'

export default function ImpactPage() {
  return (
    <div className="section">
      <h1 className="section-title">Impact</h1>
      <p className="section-lead">
        Six themes, every number measured and traceable to the repository it came from.
      </p>

      <ul className="theme-grid" role="list">
        {impact.themes.map((theme) => (
          <li key={theme.id}>
            <ThemeCard
              id={theme.id}
              theme={theme.theme}
              summary={theme.summary}
              items={theme.items}
            />
          </li>
        ))}
      </ul>

      <section className="band">
        <h2 className="band-title">{impact.band.title}</h2>
        <p className="band-summary">{impact.band.summary}</p>
        <ul className="band-items" role="list">
          {impact.band.items.map((item) => (
            <li key={item.headline}>
              <span className="theme-headline">{item.headline}</span>
              <span className="theme-detail">{item.detail}</span>
              <span className="theme-source">Source: {item.source}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
