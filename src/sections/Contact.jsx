import React, { useState } from 'react';
import { MessageCircle, Phone, MapPin, Send, Calendar, Users, Mail, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/cateringData';
import './Contact.css';

export default function Contact({ preselectedDish = "" }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: 'Wedding',
    eventDate: '',
    guests: '',
    message: preselectedDish ? `Interested in bulk catering for ${preselectedDish}.` : ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Format query string for WhatsApp
    const messageText = `Hi Masha Catering Service, I would like to get a quote for an event.\n\n*Details:*\n- Name: ${formData.name}\n- Phone: ${formData.phone}\n- Event Type: ${formData.eventType}\n- Date: ${formData.eventDate}\n- Guest Count: ${formData.guests}\n- Note: ${formData.message}`;
    
    // Open WhatsApp in new tab
    const waUrl = getWhatsAppLink("", messageText);
    window.open(waUrl, '_blank');
  };

  return (
    <section id="contact" className="section-padding contact-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrap">
          <span className="section-subtitle">Get in Touch</span>
          <h2 className="section-title">Let's Plan Your Next Event</h2>
          <p className="section-description">
            Send us your event details for a bulk catering estimate, or connect directly on WhatsApp.
          </p>
        </div>

        <div className="contact-grid">
          
          {/* Left Column: Direct Contact Info & WhatsApp */}
          <div className="contact-info-column">
            
            <h3 className="info-column-title">Direct Connection</h3>
            <p className="info-column-text">
              Have an urgent bulk catering requirement or upcoming marriage function? Reach out instantly.
            </p>

            <div className="contact-cards">
              
              {/* WhatsApp Card */}
              <div className="contact-card card-whatsapp">
                <div className="card-icon-box icon-wa">
                  <MessageCircle size={26} />
                </div>
                <div className="card-text-content">
                  <h4>WhatsApp Enquiry</h4>
                  <p className="placeholder-text"><span className="client-placeholder">{BUSINESS_INFO.whatsappPlaceholder}</span></p>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-sm"
                    id="contact-whatsapp-btn"
                  >
                    <MessageCircle size={16} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Call Card */}
              <div className="contact-card card-phone">
                <div className="card-icon-box icon-phone">
                  <Phone size={26} />
                </div>
                <div className="card-text-content">
                  <h4>Call Direct</h4>
                  <p className="placeholder-text"><span className="client-placeholder">{BUSINESS_INFO.phonePlaceholder}</span></p>
                  <a
                    href={`tel:${BUSINESS_INFO.rawPhone}`}
                    className="btn btn-secondary btn-sm"
                    id="contact-call-btn"
                  >
                    <Phone size={16} />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="contact-card card-location">
                <div className="card-icon-box icon-location">
                  <MapPin size={26} />
                </div>
                <div className="card-text-content">
                  <h4>Catering Kitchen Location</h4>
                  <p className="placeholder-text"><span className="client-placeholder">{BUSINESS_INFO.locationPlaceholder}</span></p>
                  <span className="location-sub">Bulk Orders Service Area</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Interactive Quote Request Form */}
          <div className="contact-form-column">
            <div className="form-card">
              
              <h3 className="form-title">Request Event Quote</h3>
              <p className="form-subtitle">Fill in your requirements below to trigger a pre-filled quote message.</p>

              {submitted && (
                <div className="form-success-banner">
                  <CheckCircle size={20} />
                  <span>Quote request sent! Opening WhatsApp to complete your message...</span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="quote-form">
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="Enter mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="eventType">Event Type *</label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                    >
                      {BUSINESS_INFO.occasions.map((occ) => (
                        <option key={occ} value={occ}>{occ}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="eventDate">Event Date *</label>
                    <input
                      type="date"
                      id="eventDate"
                      name="eventDate"
                      required
                      value={formData.eventDate}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="guests">Estimated Guest Count *</label>
                    <input
                      type="number"
                      id="guests"
                      name="guests"
                      required
                      placeholder="e.g. 250"
                      min="10"
                      value={formData.guests}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Event Message & Dish Preferences</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    placeholder="Mention specific menu items like Chicken Biryani, Nei Soru, Bread Halwa, etc."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-full" id="submit-quote-btn">
                  <Send size={18} />
                  <span>Send Enquiry</span>
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
