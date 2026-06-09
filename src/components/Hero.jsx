import { useState } from 'react'
import Typewriter from 'typewriter-effect'
import './Hero.css'

const TELEGRAM = 'https://t.me/+251912345678'

const description = `Your curated wardrobe is waiting. Discover a sophisticated collection of jackets, trousers, shirts and footwear — sourced from the finest materials and designed for the modern man. Whether you're after tailored precision, premium denim, or minimalist footwear, every piece is crafted to elevate your standard. Visit us in the heart of Axum and experience style like never before.`

export default function Hero() {
  const [imgLoaded, setImgLoaded] = useState(false)

  return (
    <section id="home" className="hero">

      <div className="hero__deco" aria-hidden="true">
        <div className="hero__deco-circle hero__deco-circle--1" />
        <div className="hero__deco-circle hero__deco-circle--2" />
        <div className="hero__deco-circle hero__deco-circle--3" />
        <div className="hero__deco-line" />
        <div className="hero__deco-dot hero__deco-dot--1" />
        <div className="hero__deco-dot hero__deco-dot--2" />
        <div className="hero__deco-dot hero__deco-dot--3" />
      </div>

      <div className="container hero__content">

        {/* Left */}
        <div className="hero__left">
          <p className="section-label">New Collection 2026 — Axum, Ethiopia</p>

          <h3 className="hero__title">
            <Typewriter
              options={{
                strings: [
                  'Elevate Your Daily Uniform.',
                  'Dress Sharp. Live Intentional.',
                  'Where Precision Meets Style.',
                ],
                autoStart: true,
                loop: true,
                delay: 60,
                deleteSpeed: 35,
                pauseFor: 2200,
              }}
            />
          </h3>

          <p className="hero__subtitle">{description}</p>

          <div className="hero__actions">
            <a href="#products" className="btn-primary">Shop Now</a>
            <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="btn-outline">Telegram Us</a>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">500+</span>
              <span className="hero__stat-label">Styles Available</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-number">1,200+</span>
              <span className="hero__stat-label">Happy Clients</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-number">8+</span>
              <span className="hero__stat-label">Years in Business</span>
            </div>
          </div>
        </div>

        {/* Right — hero image */}
        <div className="hero__right">
          <div className={`hero__img-wrap ${imgLoaded ? 'hero__img-wrap--loaded' : ''}`}>
            <img
              src="src/assets/logo.png"
              alt="Well-dressed man — Central City Fashion"
              onLoad={() => setImgLoaded(true)}
            />
            {/* <div className="hero__img-badge">
              <span className="hero__img-badge-year">2026</span>
              <span className="hero__img-badge-text">New Collection</span>
            </div> */}
            <div className="hero__img-tag">
              <span>📍</span> Axum, Tigray
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
