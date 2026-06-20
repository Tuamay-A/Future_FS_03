import useScrollReveal from '../useScrollReveal'
import './About.css'

export default function About() {
  const imgRef     = useScrollReveal()
  const contentRef = useScrollReveal()
  return (
    <section id="about" className="about">
      <div className="container about__inner">
        <div ref={imgRef} className="about__image-wrap reveal-left">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
            alt="Central City Fashion store interior"
            loading="lazy"
          />
          <div className="about__badge">
            <span className="about__badge-number">8+</span>
            <span className="about__badge-text">Years of Excellence</span>
          </div>
        </div>

        <div ref={contentRef} className="about__content reveal-right">
          <p className="section-label">Our Story</p>
          <h2 className="section-title">Born in Axum. Built for the Modern Man.</h2>
          <div className="gold-divider" />
          <p className="about__text">
            Central City Fashion was founded in the heart of Axum, Tigray, with one conviction — every Ethiopian man deserves to dress with confidence and purpose. We set out to bring premium menswear to our city, blending global style with local pride.
          </p>
          <p className="about__text">
            From sharp jackets to refined trousers, quality shirts to premium footwear — every piece in our collection is carefully selected to meet the standard of the modern gentleman. We believe style is not a luxury, it's a right.
          </p>

          <div className="about__values">
            <div className="about__value">
              <span className="about__value-icon">🏆</span>
              <div>
                <h4>Premium Quality</h4>
                <p>Only the finest fabrics and craftsmanship make it to our floor.</p>
              </div>
            </div>
            <div className="about__value">
              <span className="about__value-icon">🤝</span>
              <div>
                <h4>Personal Service</h4>
                <p>We treat every client like a VIP — because you are.</p>
              </div>
            </div>
            <div className="about__value">
              <span className="about__value-icon">🇪🇹</span>
              <div>
                <h4>Proudly Ethiopian</h4>
                <p>Rooted in Axum, serving the community we call home.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
