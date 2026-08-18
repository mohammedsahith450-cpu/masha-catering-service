import React from 'react';
import { MessageCircle, Utensils, Sparkles, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/cateringData';
import './Hero.css';

export default function Hero() {
  const handleScrollToMenu = (e) => {
    e.preventDefault();
    const menuEl = document.querySelector('#menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        
        {/* Left Column: Text & CTAs */}
        <div className="hero-content">
          
          <div className="hero-badge">
            <Sparkles size={16} className="sparkle-icon" />
            <span>Bulk Orders & Event Catering</span>
          </div>

          <h1 className="hero-title">
            Traditional Flavours, <br />
            <span className="text-highlight">Made for Every Occasion</span>
          </h1>

          <p className="hero-subtitle">
            {BUSINESS_INFO.subtitle}
          </p>

          {/* Key Feature Bullets */}
          <div className="hero-bullets">
            <div className="bullet-item">
              <CheckCircle2 size={18} className="bullet-icon" />
              <span>Bulk Orders Accepted</span>
            </div>
            <div className="bullet-item">
              <CheckCircle2 size={18} className="bullet-icon" />
              <span>Authentic Biryani & Sweets</span>
            </div>
            <div className="bullet-item">
              <CheckCircle2 size={18} className="bullet-icon" />
              <span>Weddings & Functions</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="hero-actions">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              id="hero-whatsapp-cta"
            >
              <MessageCircle size={20} />
              <span>Order on WhatsApp</span>
            </a>

            <a
              href="#menu"
              className="btn btn-secondary"
              onClick={handleScrollToMenu}
              id="hero-menu-cta"
            >
              <Utensils size={18} />
              <span>Explore Our Menu</span>
            </a>
          </div>

          {/* Image Replacement Hint for Client */}
          <div className="placeholder-notice hero-notice">
            <span>📷 Reference Design: Real photographs of {BUSINESS_INFO.name} can easily replace images in <code>src/data/cateringData.js</code>.</span>
          </div>

        </div>

        {/* Right Column: Premium Food Hero Graphic */}
        <div className="hero-image-column">
          <div className="hero-image-frame">
            <img
              src={BUSINESS_INFO.heroImage}
              alt="Traditional Biryani Catering Feast for Weddings and Bulk Orders"
              className="hero-main-img"
              loading="eager"
            />
            
            {/* Floating Highlight Card */}
            <div className="floating-hero-card">
              <div className="floating-card-icon">
                <Utensils size={24} />
              </div>
              <div className="floating-card-text">
                <span className="floating-title">Speciality Biryani</span>
                <span className="floating-desc">Freshly Cooked for Bulk Orders</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
