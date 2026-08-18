import React from 'react';
import { MessageSquare, Quote, Edit3 } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '../data/cateringData';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="section-padding testimonials-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrap">
          <span className="section-subtitle">Client Feedback</span>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-description">
            Placeholder section prepared for real customer reviews and event feedback.
          </p>
        </div>

        {/* 3 Placeholder Testimonial Cards */}
        <div className="testimonials-grid">
          {TESTIMONIAL_PLACEHOLDERS.map((card) => (
            <div key={card.id} className="testimonial-card placeholder-card">
              
              <div className="quote-icon">
                <Quote size={28} />
              </div>

              <div className="placeholder-tag">
                <Edit3 size={14} />
                <span>Client Placeholder Slot #{card.id}</span>
              </div>

              <p className="testimonial-text">
                "{card.placeholderText}"
              </p>

              <div className="testimonial-author">
                <div className="author-avatar-placeholder">
                  <span>?</span>
                </div>
                <div className="author-info">
                  <h4 className="author-name">[Customer Name]</h4>
                  <span className="author-event">{card.eventTag}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Informative Notice for Client */}
        <div className="placeholder-notice testimonial-notice">
          <MessageSquare size={18} />
          <span>Note for Client: When your real client reviews become available, simply edit <code>TESTIMONIAL_PLACEHOLDERS</code> in <code>src/data/cateringData.js</code>.</span>
        </div>

      </div>
    </section>
  );
}
