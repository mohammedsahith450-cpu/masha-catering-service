import React from 'react';
import { HeartHandshake, PartyPopper, UtensilsCrossed, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/cateringData';
import './Services.css';

// Icon Map for dynamic icon rendering
const iconMap = {
  HeartHandshake: HeartHandshake,
  PartyPopper: PartyPopper,
  UtensilsCrossed: UtensilsCrossed,
  Sparkles: Sparkles,
};

export default function Services() {
  return (
    <section id="services" className="section-padding services-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrap">
          <span className="section-subtitle">What We Offer</span>
          <h2 className="section-title">Our Catering Services</h2>
          <p className="section-description">
            Providing authentic traditional food and high-capacity bulk catering for every special event.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {SERVICES.map((service) => {
            const IconComponent = iconMap[service.iconName] || UtensilsCrossed;
            return (
              <div key={service.id} className="service-card">
                <div className="service-icon-box">
                  <IconComponent size={28} />
                </div>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
