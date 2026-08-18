import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/cateringData';
import { Maximize2, X } from 'lucide-react';
import './Gallery.css';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ['All', 'Biryani', 'Traditional Dishes', 'Buffet', 'Events'];

  const filteredGallery = activeFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="section-padding gallery-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrap">
          <span className="section-subtitle">Visual Showcase</span>
          <h2 className="section-title">Food & Catering Gallery</h2>
          <p className="section-description">
            A glimpse into our food preparation, biryani presentation, and event catering setups.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="gallery-filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery-filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="gallery-item-card"
              onClick={() => setSelectedImage(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="gallery-img"
                loading="lazy"
              />
              <div className="gallery-overlay">
                <div className="gallery-overlay-content">
                  <span className="gallery-cat-badge">{item.category}</span>
                  <h4 className="gallery-item-title">{item.title}</h4>
                  <p className="gallery-item-caption">{item.caption}</p>
                  <span className="gallery-zoom-icon">
                    <Maximize2 size={18} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Replacement Notice */}
        <div className="placeholder-notice gallery-notice">
          <span>📷 Note for Client: Real photograph assets of your catering events and dishes can easily be added into <code>GALLERY_ITEMS</code> inside <code>src/data/cateringData.js</code>.</span>
        </div>

      </div>

      {/* Lightbox Image Preview Modal */}
      {selectedImage && (
        <div className="modal-backdrop" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close-btn"
              onClick={() => setSelectedImage(null)}
              aria-label="Close Lightbox"
            >
              <X size={28} />
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="lightbox-img"
            />
            <div className="lightbox-caption-box">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.caption}</p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
