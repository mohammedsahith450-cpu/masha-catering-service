import React from 'react';
import { X, MessageCircle, Utensils } from 'lucide-react';
import { getWhatsAppLink } from '../data/cateringData';

export default function EnquiryModal({ dishName, onClose }) {
  if (!dishName) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>

        <div className="modal-header" style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '50%',
            backgroundColor: '#FEF3C7', color: 'var(--primary-gold)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Utensils size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)' }}>Bulk Enquiry</h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Speciality Dish: <strong>{dishName}</strong></span>
          </div>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
          You are enquiring about bulk order catering for <strong>{dishName}</strong>. Connect directly on WhatsApp with your guest count and event date for an immediate response.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <a
            href={getWhatsAppLink(dishName)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-full"
          >
            <MessageCircle size={20} />
            <span>Enquire on WhatsApp</span>
          </a>

          <button className="btn btn-secondary btn-full" onClick={onClose}>
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
