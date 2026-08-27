import { useState } from 'react'
import MenuCard from '../components/MenuCard.jsx'
import './Menu.css'

const menuItems = [
  {
    name: 'Chicken Biryani',
    desc: 'Aromatic basmati rice cooked with tender chicken and traditional spices.',
    emoji: '🍗',
    tag: 'Signature',
  },
  {
    name: 'Mutton Biryani',
    desc: 'Slow-cooked mutton with fragrant basmati rice and whole spices.',
    emoji: '🥩',
    tag: 'Signature',
  },
  {
    name: 'Nei Soru',
    desc: 'Traditional ghee rice made with pure ghee and aromatic spices.',
    emoji: '🍚',
    tag: 'Traditional',
  },
  {
    name: 'Thalcha',
    desc: 'Traditional side dish made to accompany biryani and rice.',
    emoji: '🥘',
    tag: 'Side Dish',
  },
  {
    name: 'Onion',
    desc: 'Classic onion accompaniment served fresh with biryani.',
    emoji: '🧅',
    tag: 'Accompaniment',
  },
  {
    name: 'Bread Halwa',
    desc: 'Sweet traditional halwa made from bread — a classic Tamil dessert.',
    emoji: '🍮',
    tag: 'Dessert',
  },
  {
    name: 'Pullav',
    desc: 'Delicately spiced vegetable pullav made with fragrant basmati rice.',
    emoji: '🌿',
    tag: 'Rice',
  },
]

const tags = ['All', 'Signature', 'Traditional', 'Side Dish', 'Accompaniment', 'Dessert', 'Rice']

export default function Menu() {
  const [activeTag, setActiveTag] = useState('All')

  const filtered = activeTag === 'All'
    ? menuItems
    : menuItems.filter(item => item.tag === activeTag)

  return (
    <section id="menu" className="menu scroll-target">
      <div className="container">
        <div className="section-header">
          <span className="section-label">What We Serve</span>
          <h2 className="section-title">Our Menu</h2>
          <div className="divider">
            <span className="divider-dot" />
          </div>
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            Authentic traditional food prepared with care for every occasion.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="menu__filters" role="group" aria-label="Menu category filter">
          {tags.map(tag => (
            <button
              key={tag}
              className={`menu__filter-btn${activeTag === tag ? ' menu__filter-btn--active' : ''}`}
              onClick={() => setActiveTag(tag)}
              aria-pressed={activeTag === tag}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="menu__grid">
          {filtered.map((item, i) => (
            <MenuCard
              key={item.name}
              index={i}
              name={item.name}
              desc={item.desc}
              emoji={item.emoji}
              tag={item.tag}
            />
          ))}
        </div>

        {/* Enquiry banner */}
        <div className="menu__enquiry">
          <div className="menu__enquiry-content">
            <span className="menu__enquiry-emoji" aria-hidden="true">💬</span>
            <div>
              <p className="menu__enquiry-title">Want to know more about our menu?</p>
              <p className="menu__enquiry-sub">Contact us on WhatsApp to discuss your event menu and customisation.</p>
            </div>
          </div>
          <a
            href="https://wa.me/919790247852?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20menu%20and%20pricing."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
