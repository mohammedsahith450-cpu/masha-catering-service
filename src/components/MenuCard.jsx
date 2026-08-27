export default function MenuCard({ name, desc, emoji, tag, index = 0 }) {
  return (
    <article className="menu-card" style={{ animationDelay: `${index * 0.06}s` }}>
      <div className="menu-card__emoji-wrap">
        <span className="menu-card__emoji" aria-hidden="true">{emoji}</span>
      </div>
      <div className="menu-card__body">
        <div className="menu-card__top">
          <h3 className="menu-card__name">{name}</h3>
          <span className="menu-card__tag">{tag}</span>
        </div>
        <p className="menu-card__desc">{desc}</p>
      </div>
      <div className="menu-card__ornament" aria-hidden="true">
        <svg width="40" height="2" viewBox="0 0 40 2">
          <line x1="0" y1="1" x2="40" y2="1" stroke="var(--gold)" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 2"/>
        </svg>
      </div>
    </article>
  )
}
