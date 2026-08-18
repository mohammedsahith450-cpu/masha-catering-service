import React from 'react';
import { Utensils, MessageCircle, Phone, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';
import './Footer.css';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Services', href: '#services' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        
        <div className="footer-grid">
          
          {/* Column 1: Brand Info */}
          <div className="footer-brand-col">
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <Utensils size={20} />
              </div>
              <span className="footer-logo-name">{BUSINESS_INFO.name}</span>
            </div>

            <p className="footer-desc">
              Traditional catering for weddings, functions, celebrations and bulk orders. Authentic biryani and traditional feasts prepared with passion.
            </p>

            <div className="footer-placeholder-alert">
              <span>📌 Reference Website for Client Review</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links-list">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Menu Highlights */}
          <div className="footer-menu-col">
            <h4 className="footer-col-title">Specialities</h4>
            <ul className="footer-menu-list">
              <li>Chicken Biryani</li>
              <li>Mutton Biryani</li>
              <li>Nei Soru (Ghee Rice)</li>
              <li>Thalcha</li>
              <li>Bread Halwa</li>
              <li>Onion Pacchadi</li>
            </ul>
          </div>

          {/* Column 4: Contact Placeholders */}
          <div className="footer-contact-col">
            <h4 className="footer-col-title">Contact</h4>
            
            <div className="footer-contact-item">
              <Phone size={18} className="footer-icon" />
              <span>{BUSINESS_INFO.phonePlaceholder}</span>
            </div>

            <div className="footer-contact-item">
              <MessageCircle size={18} className="footer-icon" />
              <span>{BUSINESS_INFO.whatsappPlaceholder}</span>
            </div>

            <div className="footer-contact-item">
              <MapPin size={18} className="footer-icon" />
              <span>{BUSINESS_INFO.locationPlaceholder}</span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom">
          <p>© 2026 {BUSINESS_INFO.name}. All rights reserved.</p>
          <p className="footer-note">Designed as a high-conversion client reference website.</p>
        </div>

      </div>
    </footer>
  );
}
