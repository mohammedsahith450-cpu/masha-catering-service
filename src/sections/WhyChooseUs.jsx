import React from 'react';
import { Flame, Users, CalendarCheck, Award } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/cateringData';
import './WhyChooseUs.css';

const iconMap = {
  Flame: Flame,
  Users: Users,
  CalendarCheck: CalendarCheck,
  Award: Award
};

export default function WhyChooseUs() {
  return (
    <section className="section-padding why-choose-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrap">
          <span className="section-subtitle">Our Strengths</span>
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-description">
            Dedicated to traditional food preparation, high-capacity bulk orders, and event excellence.
          </p>
        </div>

        {/* 4 Factual Cards */}
        <div className="why-grid">
          {WHY_CHOOSE_US.map((item) => {
            const IconComponent = iconMap[item.iconName] || Flame;
            return (
              <div key={item.id} className="why-card">
                <div className="why-icon-badge">
                  <IconComponent size={26} />
                </div>
                <h3 className="why-card-title">{item.title}</h3>
                <p className="why-card-desc">{item.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
