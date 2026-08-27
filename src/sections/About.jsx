import './About.css'

export default function About() {
  return (
    <section id="about" className="about scroll-target">
      <div className="container about__grid">
        {/* Left: Visual */}
        <div className="about__visual">
          <div className="about__img-wrap">
            {/* Logo image — will display when placed at public/images/logo.png */}
            <img
              src="/images/logo.png"
              alt="Masha Catering Service Logo"
              className="about__logo-img"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            {/* Fallback monogram shown only when logo missing */}
            <div className="about__monogram" aria-hidden="true">
              <span>MC</span>
            </div>
          </div>

          {/* Floating info card */}
          <div className="about__info-card">
            <div className="about__info-icon" aria-hidden="true">📍</div>
            <div>
              <p className="about__info-label">Location</p>
              <p className="about__info-value">Kambur, Thiruvarur District</p>
              <p className="about__info-value">Tamil Nadu</p>
            </div>
          </div>

          {/* Decorative */}
          <div className="about__deco-ring" aria-hidden="true" />
        </div>

        {/* Right: Content */}
        <div className="about__content">
          <span className="section-label">About Us</span>
          <h2 className="section-title" style={{ textAlign: 'left' }}>
            Masha Catering Service
          </h2>
          <div className="divider" style={{ justifyContent: 'flex-start', margin: '12px 0 24px' }}>
            <span className="divider-dot" />
          </div>

          <div className="about__owner">
            <div className="about__owner-icon" aria-hidden="true">👨‍🍳</div>
            <div>
              <p className="about__owner-label">Owned &amp; Operated by</p>
              <p className="about__owner-name">Mohammed Ushean</p>
            </div>
          </div>

          <div className="about__divider" />

          <p className="about__desc">
            Masha Catering Service is a traditional catering business based in Kambur,
            Thiruvarur District, Tamil Nadu. We specialise in preparing authentic biryani
            and traditional food for weddings, marriage functions, birthday parties, events
            and bulk orders.
          </p>

          <p className="about__desc">
            Our focus is on delivering genuine traditional flavours with care and quality,
            making every event a memorable experience. From small family gatherings to large
            wedding functions, we are here to serve.
          </p>

          {/* Highlights */}
          <div className="about__highlights">
            {[
              { emoji: '🍛', label: 'Biryani Specialists' },
              { emoji: '💍', label: 'Wedding Catering' },
              { emoji: '📦', label: 'Bulk Orders' },
              { emoji: '🎉', label: 'All Occasions' },
            ].map(item => (
              <div className="about__highlight" key={item.label}>
                <span className="about__highlight-icon" aria-hidden="true">{item.emoji}</span>
                <span className="about__highlight-label">{item.label}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="about__ctas">
            <a
              href="tel:+919790247852"
              className="btn btn-primary"
              aria-label="Call Masha Catering Service"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.14 8a19.79 19.79 0 01-3.07-8.67A2 2 0 013.05 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              Call Now
            </a>
            <a
              href="https://wa.me/919790247852?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20your%20catering%20service."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              aria-label="WhatsApp Masha Catering"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
