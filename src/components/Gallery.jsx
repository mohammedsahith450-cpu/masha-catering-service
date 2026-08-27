import { useState } from 'react'

export default function GalleryCard({ image, index, onClick }) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <button
      className={`gallery-card${loaded ? ' gallery-card--loaded' : ''}`}
      onClick={() => !error && onClick(index)}
      aria-label={`View ${image.alt}`}
      type="button"
    >
      {!error ? (
        <>
          {!loaded && <div className="gallery-card__skeleton" aria-hidden="true" />}
          <img
            src={image.src}
            alt={image.alt}
            className="gallery-card__img"
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            loading="lazy"
          />
          <div className="gallery-card__overlay" aria-hidden="true">
            <span className="gallery-card__caption">{image.caption}</span>
            <div className="gallery-card__zoom">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                <line x1="11" y1="8" x2="11" y2="14"/>
                <line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
            </div>
          </div>
        </>
      ) : (
        <div className="gallery-card__placeholder" aria-label="Image not yet available">
          <span className="gallery-card__placeholder-icon" aria-hidden="true">📷</span>
          <span className="gallery-card__placeholder-text">Photo Coming Soon</span>
        </div>
      )}
    </button>
  )
}
