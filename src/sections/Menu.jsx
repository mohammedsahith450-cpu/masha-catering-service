import React, { useState } from 'react';
import { MessageCircle, Info } from 'lucide-react';
import { SPECIALITIES, getWhatsAppLink } from '../data/cateringData';
import './Menu.css';

export default function Menu({ onSelectDishForQuote }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Biryani', 'Traditional Dishes', 'Desserts', 'Accompaniments'];

  const filteredItems = activeCategory === 'All'
    ? SPECIALITIES
    : SPECIALITIES.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="section-padding menu-section">
      <div className="container">
        
        {/* Section Title */}
        <div className="section-title-wrap">
          <span className="section-subtitle">Delicacies We Serve</span>
          <h2 className="section-title">Our Specialities</h2>
          <p className="section-description">
            Traditional food prepared with rich spices and authentic recipes for bulk and event orders.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="menu-category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`menu-tab-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Food Cards Grid */}
        <div className="menu-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="menu-card">
              
              <div className="menu-card-image-wrap">
                <img
                  src={item.image || item.fallbackUrl}
                  alt={`${item.name} - Masha Catering Service`}
                  className="menu-card-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = item.fallbackUrl;
                  }}
                  loading="lazy"
                />
                
                {/* Price Badge Placeholder as requested */}
                <div className="menu-badge-wrap">
                  <span className="badge badge-gold">{item.badge}</span>
                </div>
              </div>

              <div className="menu-card-content">
                <h3 className="menu-card-title">{item.name}</h3>
                <p className="menu-card-desc">{item.description}</p>

                <div className="menu-card-footer">
                  <span className="bulk-note">
                    <Info size={14} />
                    <span>Bulk Order Ready</span>
                  </span>

                  <button
                    className="btn btn-whatsapp btn-sm"
                    onClick={() => onSelectDishForQuote(item.name)}
                    id={`enquire-${item.id}`}
                  >
                    <MessageCircle size={16} />
                    <span>Enquire Now</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
