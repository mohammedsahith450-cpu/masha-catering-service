import { useState } from 'react'
import Lightbox from '../components/Lightbox.jsx'
import GalleryCard from '../components/Gallery.jsx'
import './GallerySection.css'

/**
 * Gallery images — drop your real photos into public/images/
 * and update this list with the correct filenames.
 *
 * Format: { src: '/images/filename.jpg', alt: 'Description', caption: 'Caption' }
 *
 * If no images are found, the gallery shows a professional placeholder state.
 */

const galleryImages = [
  { src: '/images/gallery-1.jpg', alt: 'Masha Catering food preparation', caption: 'Traditional cooking' },
  { src: '/images/gallery-2.jpg', alt: 'Biryani being served', caption: 'Fresh biryani' },
  { src: '/images/gallery-3.jpg', alt: 'Wedding catering setup', caption: 'Wedding catering' },
  { src: '/images/gallery-4.jpg', alt: 'Catering for events', caption: 'Event catering' },
  { src: '/images/gallery-5.jpg', alt: 'Masha Catering team', caption: 'Our team' },
  { src: '/images/gallery-6.jpg', alt: 'Traditional food spread', caption: 'Food spread' },
]

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const openLightbox  = (i)  => setLightboxIndex(i)
  const closeLightbox = ()   => setLightboxIndex(null)
  const prevImage     = ()   => setLightboxIndex(i => Math.max(0, i - 1))
  const nextImage     = ()   => setLightboxIndex(i => Math.min(galleryImages.length - 1, i + 1))

  return (
    <section id="gallery" className="gallery-section scroll-target">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Work</span>
          <h2 className="section-title">Gallery</h2>
          <div className="divider">
            <span className="divider-dot" />
          </div>
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            A glimpse into our catering events and traditional food preparations.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image, i) => (
            <GalleryCard
              key={i}
              image={image}
              index={i}
              onClick={openLightbox}
            />
          ))}
        </div>

        <p className="gallery-note">
          Click any image to view full size. More photos will be added soon.
        </p>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          image={galleryImages[lightboxIndex]}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
          hasPrev={lightboxIndex > 0}
          hasNext={lightboxIndex < galleryImages.length - 1}
        />
      )}
    </section>
  )
}
