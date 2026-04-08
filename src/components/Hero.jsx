import Typewriter from 'typewriter-effect'
import './Hero.css'

const WHATSAPP = 'https://wa.me/251912345678?text=Hello%2C%20I%27m%20interested%20in%20your%20collection'

const description = `Your curated wardrobe is waiting. Discover a sophisticated collection of jackets, trousers, shirts and footwear — sourced from the finest materials and designed for the modern man. Whether you're after tailored precision, premium denim, or minimalist footwear, every piece is crafted to elevate your standard. Visit us in the heart of Axum and experience style like never before.`

export default function Hero() {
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
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-outline">WhatsApp Us</a>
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



      </div>
    </section>
  )
}
