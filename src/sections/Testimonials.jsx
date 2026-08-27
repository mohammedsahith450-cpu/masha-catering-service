import './Testimonials.css'

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials scroll-target">
      <div className="container">
        <div className="section-header">
          <span className="section-label">What Clients Say</span>
          <h2 className="section-title">Customer Reviews</h2>
          <div className="divider">
            <span className="divider-dot" />
          </div>
        </div>

        {/* Empty state */}
        <div className="testimonials__empty">
          <div className="testimonials__empty-icon" aria-hidden="true">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
              <line x1="9" y1="9" x2="15" y2="9" strokeWidth="1.5"/>
              <line x1="9" y1="13" x2="12" y2="13" strokeWidth="1.5"/>
            </svg>
          </div>

          <div className="testimonials__stars" aria-label="5 stars" role="img">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
          </div>

          <h3 className="testimonials__empty-title">Customer Reviews Coming Soon</h3>
          <p className="testimonials__empty-desc">
            We are collecting feedback from our valued customers.
            Genuine reviews from real clients will be displayed here soon.
          </p>

          <div className="testimonials__empty-cta">
            <p className="testimonials__cta-label">Had a great experience with us?</p>
            <a
              href="https://wa.me/919790247852?text=Hello%2C%20I%20would%20like%20to%20share%20my%20feedback%20about%20Masha%20Catering%20Service."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Share Your Feedback
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
