import './Gallery.css'

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80', alt: 'Men blazer style' },
  { id: 2, src: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&q=80', alt: 'Casual men outfit' },
  { id: 3, src: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600&q=80', alt: 'Men formal wear' },
  { id: 4, src: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80', alt: 'Street style men' },
  { id: 5, src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80', alt: 'Men accessories' },
  { id: 6, src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80', alt: 'Men portrait style' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="gallery__header">
          <p className="section-label">Style Lookbook</p>
          <h2 className="section-title">The Central City Look</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Real style, real men. Follow us on Instagram @centralcityfashion for daily inspiration.
          </p>
        </div>

        <div className="gallery__grid">
          {galleryImages.map((img) => (
            <div key={img.id} className="gallery__item">
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery__item-overlay">
                <span className="gallery__item-icon">📷</span>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery__footer">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
