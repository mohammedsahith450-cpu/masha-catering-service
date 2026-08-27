export default function ServiceCard({ emoji, title, subtitle, desc }) {
  const WHATSAPP_URL =
    `https://wa.me/919790247852?text=${encodeURIComponent(`Hello, I am interested in your ${title} (${subtitle}). Please share more details.`)}`

  return (
    <article className="service-card">
      <div className="service-card__icon-wrap">
        <span className="service-card__emoji" aria-hidden="true">{emoji}</span>
      </div>
      <div className="service-card__body">
        <span className="service-card__sub">{subtitle}</span>
        <h3 className="service-card__title">{title}</h3>
        <p className="service-card__desc">{desc}</p>
      </div>
      <div className="service-card__footer">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="service-card__cta"
          aria-label={`Enquire about ${title}`}
        >
          Enquire Now
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </article>
  )
}
