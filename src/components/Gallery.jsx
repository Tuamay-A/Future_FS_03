import { useState, useEffect, useCallback } from 'react'
import useScrollReveal from '../useScrollReveal'
import './Gallery.css'

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&q=90', alt: 'Men blazer style' },
  { id: 2, src: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1200&q=90', alt: 'Casual men outfit' },
  { id: 3, src: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1200&q=90', alt: 'Men formal wear' },
  { id: 4, src: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1200&q=90', alt: 'Street style men' },
  { id: 5, src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1200&q=90', alt: 'Men accessories' },
  { id: 6, src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200&q=90', alt: 'Men portrait style' },
]

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  const img = images[index]

  // keyboard navigation
  useEffect(() => {
    const handle = (e) => {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowLeft')  onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [onClose, onPrev, onNext])

  // lock scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label="Image lightbox">
      {/* Prev */}
      <button
        className="lightbox__arrow lightbox__arrow--prev"
        onClick={(e) => { e.stopPropagation(); onPrev() }}
        aria-label="Previous image"
      >‹</button>

      {/* Image */}
      <div className="lightbox__img-wrap" onClick={(e) => e.stopPropagation()}>
        <img src={img.src} alt={img.alt} />
        <p className="lightbox__caption">{img.alt} — {index + 1} / {images.length}</p>
      </div>

      {/* Next */}
      <button
        className="lightbox__arrow lightbox__arrow--next"
        onClick={(e) => { e.stopPropagation(); onNext() }}
        aria-label="Next image"
      >›</button>

      {/* Close */}
      <button className="lightbox__close" onClick={onClose} aria-label="Close lightbox">✕</button>
    </div>
  )
}

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const headerRef = useScrollReveal()
  const gridRef   = useScrollReveal()

  const open  = (i) => setLightboxIndex(i)
  const close = useCallback(() => setLightboxIndex(null), [])
  const prev  = useCallback(() => setLightboxIndex(i => (i - 1 + galleryImages.length) % galleryImages.length), [])
  const next  = useCallback(() => setLightboxIndex(i => (i + 1) % galleryImages.length), [])

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div ref={headerRef} className="gallery__header reveal">
          <p className="section-label">Style Lookbook</p>
          <h2 className="section-title">The Central City Look</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Real style, real men. Follow us on TikTok @centralcityfashion for daily inspiration.
          </p>
        </div>

        <div ref={gridRef} className="gallery__grid reveal">
          {galleryImages.map((img, i) => (
            <div
              key={img.id}
              className="gallery__item"
              onClick={() => open(i)}
              role="button"
              tabIndex={0}
              aria-label={`Open ${img.alt}`}
              onKeyDown={(e) => e.key === 'Enter' && open(i)}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery__item-overlay">
                <span className="gallery__item-icon">🔍</span>
                <span className="gallery__item-label">View Full</span>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery__footer">
          <a
            href="https://tiktok.com/@centralcityfashion"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Follow on TikTok
          </a>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          index={lightboxIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </section>
  )
}
