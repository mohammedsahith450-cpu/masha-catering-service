import ServiceCard from '../components/ServiceCard.jsx'
import './Services.css'

const services = [
  {
    emoji: '💍',
    title: 'Wedding Catering',
    subtitle: 'Marriage Functions',
    desc: 'Traditional catering for marriage and wedding functions. We serve authentic biryani and traditional food to make your special day memorable.',
  },
  {
    emoji: '🎉',
    title: 'Event Catering',
    subtitle: 'All Special Events',
    desc: 'Catering for birthdays, family functions and special events. We bring traditional flavours to every celebration, big or small.',
  },
  {
    emoji: '📦',
    title: 'Bulk Orders',
    subtitle: 'Large Quantity',
    desc: 'Large quantity food orders for gatherings and functions. We handle large-scale orders with the same care and quality.',
  },
]

export default function Services() {
  return (
    <section id="services" className="services scroll-target">
      <div className="container">
        <div className="section-header">
          <span className="section-label">What We Offer</span>
          <h2 className="section-title">Our Catering Services</h2>
          <div className="divider">
            <span className="divider-dot" />
          </div>
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            From intimate family gatherings to large wedding functions, we cater to all occasions with traditional taste.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, i) => (
            <ServiceCard
              key={i}
              emoji={service.emoji}
              title={service.title}
              subtitle={service.subtitle}
              desc={service.desc}
            />
          ))}
        </div>

        {/* Bottom note */}
        <div className="services__note">
          <p>
            Also available for <strong>Birthday Parties</strong>, <strong>Corporate Gatherings</strong> and other <strong>Special Functions</strong>.
            Contact us to discuss your event requirements.
          </p>
        </div>
      </div>
    </section>
  )
}
