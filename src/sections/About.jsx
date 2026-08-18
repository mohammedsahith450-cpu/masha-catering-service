import React from 'react';
import { BUSINESS_INFO } from '../data/cateringData';
import { Utensils, Heart, CheckCircle2 } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section-padding about-section">
      <div className="container">
        
        <div className="about-grid">
          
          {/* Left Column: Image Frame */}
          <div className="about-image-wrap">
            <img
              src={BUSINESS_INFO.heroImage}
              alt="Masha Catering Service Traditional Food Preparation"
              className="about-img"
              loading="lazy"
            />
            <div className="about-experience-badge">
              <Utensils size={24} />
              <span>Bulk Food Specialist</span>
            </div>
          </div>

          {/* Right Column: Factual Text */}
          <div className="about-content">
            <span className="section-subtitle">Who We Are</span>
            <h2 className="section-title">About {BUSINESS_INFO.name}</h2>

            <p className="about-text">
              {BUSINESS_INFO.name} provides traditional food and bulk catering for weddings, functions, ceremonies, and celebrations.
            </p>

            <p className="about-text-secondary">
              We specialize in preparing authentic Chicken Biryani, Mutton Biryani, Nei Soru (Ghee Rice), Brinjal Thalcha, Bread Halwa, and traditional accompaniments in large quantities with uncompromising taste, quality ingredients, and traditional preparation standards.
            </p>

            {/* Factual Commitment List */}
            <div className="about-commitments">
              <div className="commitment-item">
                <CheckCircle2 size={20} className="commitment-icon" />
                <div>
                  <h4 className="commitment-title">Authentic Spice Blends</h4>
                  <p className="commitment-desc">Prepared using authentic traditional recipes for signature aroma and taste.</p>
                </div>
              </div>

              <div className="commitment-item">
                <CheckCircle2 size={20} className="commitment-icon" />
                <div>
                  <h4 className="commitment-title">High-Capacity Bulk Kitchen</h4>
                  <p className="commitment-desc">Equipped to fulfill large order volumes for marriage feasts and ceremonies.</p>
                </div>
              </div>
            </div>

            {/* Replacement Notice for Client */}
            <div className="placeholder-notice about-notice">
              <span>📷 Client Note: Photo can be replaced with actual kitchen or team photo in <code>src/data/cateringData.js</code>.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
