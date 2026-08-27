import { useState } from 'react'
import './Contact.css'

const PHONE = '+919790247852'
const PHONE_DISPLAY = '+91 97902 47852'
const WA_BASE = 'https://wa.me/919790247852'

const eventTypes = [
  'Wedding / Marriage Function',
  'Birthday Party',
  'Family Function',
  'Corporate Event',
  'Bulk Order',
  'Other Special Function',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    eventType: '',
    guests: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Build WhatsApp message from form data
    const lines = [
      '🙏 *New Catering Enquiry — Masha Catering Service*',
      '',
      `👤 *Name:* ${form.name}`,
      `📞 *Phone:* ${form.phone || 'Not provided'}`,
      `🎉 *Event Type:* ${form.eventType || 'Not specified'}`,
      `👥 *Number of Guests:* ${form.guests || 'Not specified'}`,
      form.message ? `💬 *Message:* ${form.message}` : '',
    ].filter(Boolean).join('\n')

    const encoded = encodeURIComponent(lines)
    window.open(`${WA_BASE}?text=${encoded}`, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  const resetForm = () => {
    setForm({ name: '', phone: '', eventType: '', guests: '', message: '' })
    setSubmitted(false)
  }

  return (
    <section id="contact" className="contact scroll-target">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Contact Us</h2>
          <div className="divider">
            <span className="divider-dot" />
          </div>
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            Reach us directly or send us your event details through the form below.
          </p>
        </div>

        <div className="contact__grid">
          {/* ── Left: Info ── */}
          <div className="contact__info">
            <h3 className="contact__info-title">Masha Catering Service</h3>

            <ul className="contact__details">
              <li className="contact__detail">
                <div className="contact__detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div>
                  <p className="contact__detail-label">Owner</p>
                  <p className="contact__detail-value">Mohammed Ushean</p>
                </div>
              </li>

              <li className="contact__detail">
                <div className="contact__detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <p className="contact__detail-label">Location</p>
                  <p className="contact__detail-value">Kambur, Thiruvarur District</p>
                  <p className="contact__detail-value">Tamil Nadu</p>
                </div>
              </li>

              <li className="contact__detail">
                <div className="contact__detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.14 8a19.79 19.79 0 01-3.07-8.67A2 2 0 013.05 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <div>
                  <p className="contact__detail-label">Phone &amp; WhatsApp</p>
                  <a href={`tel:${PHONE}`} className="contact__detail-link">
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </li>
            </ul>

            {/* Direct action buttons */}
            <div className="contact__actions">
              <a
                href={`tel:${PHONE}`}
                className="btn btn-primary contact__action-btn"
                aria-label="Call Masha Catering Service"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.14 8a19.79 19.79 0 01-3.07-8.67A2 2 0 013.05 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                Call Now
              </a>
              <a
                href={`${WA_BASE}?text=${encodeURIComponent('Hello, I am interested in your catering service. Please share more details.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp contact__action-btn"
                aria-label="WhatsApp Masha Catering"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="contact__form-wrap">
            {submitted ? (
              <div className="contact__success">
                <div className="contact__success-icon" aria-hidden="true">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                    <polyline points="22,4 12,14.01 9,11.01"/>
                  </svg>
                </div>
                <h3 className="contact__success-title">Message Sent!</h3>
                <p className="contact__success-desc">
                  Your enquiry has been sent to WhatsApp. We will get back to you as soon as possible.
                </p>
                <button className="btn btn-primary" onClick={resetForm}>
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <h3 className="contact__form-title">Send an Enquiry</h3>
                <p className="contact__form-sub">
                  Fill in your details and we&rsquo;ll receive them directly on WhatsApp.
                </p>

                <div className="contact__field-row">
                  <div className="contact__field">
                    <label htmlFor="name" className="contact__label">
                      Your Name <span className="contact__required" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="contact__input"
                      placeholder="e.g. Rahul Kumar"
                      value={form.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                    />
                  </div>

                  <div className="contact__field">
                    <label htmlFor="phone" className="contact__label">
                      Phone Number <span className="contact__required" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="contact__input"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="contact__field-row">
                  <div className="contact__field">
                    <label htmlFor="eventType" className="contact__label">Event Type</label>
                    <select
                      id="eventType"
                      name="eventType"
                      className="contact__input contact__select"
                      value={form.eventType}
                      onChange={handleChange}
                    >
                      <option value="">Select an event type</option>
                      {eventTypes.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div className="contact__field">
                    <label htmlFor="guests" className="contact__label">Number of Guests</label>
                    <input
                      id="guests"
                      name="guests"
                      type="number"
                      className="contact__input"
                      placeholder="e.g. 200"
                      value={form.guests}
                      onChange={handleChange}
                      min="1"
                    />
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="message" className="contact__label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="contact__input contact__textarea"
                    placeholder="Tell us about your event, date, location, or any specific requirements…"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-whatsapp contact__submit"
                  disabled={!form.name || !form.phone}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Send via WhatsApp
                </button>

                <p className="contact__privacy">
                  Your enquiry will be sent directly to our WhatsApp. No data is stored on any server.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
