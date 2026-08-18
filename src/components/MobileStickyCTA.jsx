import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../data/cateringData';
import './MobileStickyCTA.css';

export default function MobileStickyCTA() {
  return (
    <div className="mobile-sticky-bar">
      <a
        href={getWhatsAppLink("", "Hi Masha Catering Service, I would like to inquire about bulk order catering for an upcoming event.")}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-sticky-btn"
        id="mobile-sticky-whatsapp"
      >
        <MessageCircle size={22} />
        <span>WhatsApp for Bulk Order</span>
      </a>
    </div>
  );
}
