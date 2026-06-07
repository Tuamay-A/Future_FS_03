import { useState, useEffect } from 'react'
import useScrollReveal from '../useScrollReveal'
import { categories } from './FeaturedProducts'
import './CategoryPage.css'

const TELEGRAM_NUMBER = '251912345678'
const telegramLink = () => `https://t.me/+${TELEGRAM_NUMBER}`

export default function CategoryPage({ categoryId, onBack, onSizeGuide }) {
  const [loaded, setLoaded] = useState(false)
  const headerRef = useScrollReveal()
  const gridRef = useScrollReveal()

  const category = categories.find((c) => c.id === categoryId)

  useEffect(() => {
    // Quick fade-in effect on mount
    setLoaded(true)
  }, [])

  if (!category) return null

  return (
    <div className={`category-page ${loaded ? 'category-page--loaded' : ''}`}>
      <div className="container">
        
        {/* Navigation & Header */}
        <div ref={headerRef} className="category-page__header reveal">
          <button 
            className="category-page__back-btn" 
            onClick={onBack}
            aria-label="Back to Home"
          >
            ← Back to Home
          </button>

          <p className="section-label">Category</p>
          <h2 className="section-title">{category.label} Collection</h2>
          <div className="gold-divider" />
         
          
          <div className="category-page__actions">
            <button
              className="category-page__size-guide-btn"
              onClick={() => onSizeGuide(category.id)}
            >
              📏 Size Guide
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div ref={gridRef} className="category-page__grid reveal">
          {category.items.map((item) => (
            <div key={item.id} className="category-page-card">
              <div className="category-page-card__img-wrap">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>
              <div className="category-page-card__info">
                <h4 className="category-page-card__name">{item.name}</h4>
                <span className="category-page-card__price">{item.price}</span>
              </div>
              <div className="category-page-card__footer">
                <a
                  href={telegramLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="category-page-card__telegram-btn"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.96-.64-.34-1 .22-1.58.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.11.03-1.84 1.17-5.18 3.42-.49.33-.93.49-1.32.48-.43-.01-1.26-.24-1.87-.44-.75-.24-.96-.48-.96-.48s.54-1.38 1.48-1.84c3.48-1.68 5.81-2.68 6.98-3.17 3.32-1.39 4.02-1.63 4.47-1.63.1 0 .32.02.43.1.09.06.14.16.15.26 0 .04.01.12.01.29z"/>
                  </svg>
                  Order on Telegram
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
