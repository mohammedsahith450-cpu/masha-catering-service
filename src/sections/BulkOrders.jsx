import React from 'react';
import { CheckCircle, MessageCircle, Calendar, Users, Utensils } from 'lucide-react';
import { getWhatsAppLink } from '../data/cateringData';
import './BulkOrders.css';

export default function BulkOrders() {
  const highlights = [
    { title: "Bulk Orders", desc: "Capacity to cater small to large gatherings with perfection." },
    { title: "Weddings & Functions", desc: "Specialized traditional feast service for marriage occasions." },
    { title: "Traditional Menu", desc: "Aromatic Biryani, Nei Soru, Thalcha, and authentic desserts." },
    { title: "Event Catering", desc: "Hygienic, timely delivery and warm professional presentation." }
  ];

  return (
    <section id="bulk-orders" className="section-padding bulk-orders-section">
      <div className="container">
        
        <div className="bulk-card">
          <div className="bulk-content">
            
            <div className="bulk-badge">
              <Utensils size={16} />
              <span>Specialized Catering Service</span>
            </div>

            <h2 className="bulk-headline">Planning a Function?</h2>

            <p className="bulk-text">
              Place a bulk order for your next wedding, ceremony, celebration or event. We ensure authentic flavour, hot serving, and seamless execution.
            </p>

            {/* Checkmarks Grid */}
            <div className="bulk-checks-grid">
              {highlights.map((item, idx) => (
                <div key={idx} className="bulk-check-item">
                  <div className="check-icon-wrap">
                    <CheckCircle size={22} />
                  </div>
                  <div className="check-text">
                    <h4 className="check-title">✓ {item.title}</h4>
                    <p className="check-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="bulk-action">
              <a
                href={getWhatsAppLink("", "Hi Masha Catering Service, I am planning a function and would like to get a quote for bulk order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
                id="bulk-whatsapp-cta"
              >
                <MessageCircle size={22} />
                <span>Get a Quote on WhatsApp</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
